import { useCallback, useEffect, useState } from 'react'

export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin)
    const samePath = url.pathname === window.location.pathname

    if (!samePath) {
      window.history.pushState({}, '', url.pathname + url.hash)
      // nudge every useRoute caller that the path just changed
      window.dispatchEvent(new PopStateEvent('popstate'))
    }

    if (url.hash) {
      const id = url.hash.slice(1)
      const behavior = samePath ? 'smooth' : 'auto'
      const scroll = () => {
        // #top means the actual top of the page. scrollIntoView respects
        // scroll-padding-top (the nav height), so it would stop a nav short of
        // the top - go straight to 0 instead.
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior })
          return
        }
        document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
      }
      if (samePath) scroll()
      else requestAnimationFrame(() => requestAnimationFrame(scroll))
    } else {
      // a bare path (like the vk brand -> "/") goes home and to the top,
      // smoothly when we're already here, instantly when landing from elsewhere
      window.scrollTo({ top: 0, behavior: samePath ? 'smooth' : 'auto' })
    }
  }, [])

  return { path, navigate }
}

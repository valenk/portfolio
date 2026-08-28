import { useEffect } from 'react'

// run `onFrame` after scroll and resize, throttled to a single animation frame
// so the hero parallax and the space scene both read scroll the same cheap way.
// fires once on mount to set the initial state, and does nothing at all when
// `enabled` is false (the caller uses that for reduced motion).
export function useRafScroll(onFrame: () => void, enabled = true) {
  useEffect(() => {
    if (!enabled) return

    let raf = 0
    let queued = false
    const run = () => {
      queued = false
      onFrame()
    }
    const request = () => {
      if (queued) return
      queued = true
      raf = requestAnimationFrame(run)
    }

    onFrame() // initial positions before the first scroll
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [onFrame, enabled])
}

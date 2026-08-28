import { useEffect, useState } from 'react'
import { useRoute } from '../hooks/useRoute'
import { cn } from '../lib/cn'
import { Link } from './Link'
import './Nav.css'

type NavItem = { to: string; match: string; label: string }

const NAV: NavItem[] = [
  { to: '/',         match: '/',         label: 'Home' },
  { to: '/projects', match: '/projects', label: 'Projects' },
  { to: '/homelab',  match: '/homelab',  label: 'HomeLab' },
  { to: '/wall',     match: '/wall',     label: 'Wall' },
]

export function Nav() {
  const { path } = useRoute()
  const onHome = path === '/' || path === ''

  // transparent over the hero, blurred bar once you've scrolled past it; inner
  // pages start with content at the top, so they're solid straight away.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const solid = !onHome || scrolled

  const isActive = (match: string) => {
    if (match === '/') return onHome
    if (match === '/homelab') return path.startsWith('/homelab') || path.startsWith('/notes')
    return path.startsWith(match)
  }

  return (
    <nav className={cn('nav', solid && 'nav--scrolled')} aria-label="Primary">
      <div className="nav-inner">
        <Link to="/" className="nav-brand" aria-label="Home">V</Link>
        <ul className="nav-list">
          {NAV.map(item => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={cn('nav-link', isActive(item.match) && 'nav-link--active')}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

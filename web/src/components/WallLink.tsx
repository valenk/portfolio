import { cn } from '../lib/cn'
import { Link } from './Link'
import './WallLink.css'

// a small "leave your mark" link over to the wall. lives up in the hero and
// again at the foot of the home page. underlines on hover like the other links.
export function WallLink({ className }: { className?: string }) {
  return (
    <Link className={cn('wall-link', className)} to="/wall">
      <PencilIcon />
      <span className="wall-link-label">Leave your mark</span>
    </Link>
  )
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" className="wall-link-icon" aria-hidden="true">
      <path
        d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

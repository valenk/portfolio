import { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/cn'
import './CursorReader.css'

type Kind = 'read' | 'light' | null

// same white chip everywhere; only the label changes with what's under it.
const LABELS: Record<Exclude<Kind, null>, string> = {
  read: 'view more',
  light: 'open homelab',
}

// a chip that trails the cursor over anything tagged data-cursor="read"/"light",
// standing in for the old read-more buttons. fine pointers only.
export function CursorReader() {
  const ref = useRef<HTMLDivElement>(null)
  const [kind, setKind] = useState<Kind>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = ref.current
    if (!el) return

    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
    }
    const over = (e: MouseEvent) => {
      const hit = (e.target as HTMLElement)?.closest('[data-cursor]') as HTMLElement | null
      setKind((hit?.dataset.cursor as Kind) ?? null)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={cn('cursor-read', kind && 'cursor-read--on')}
      aria-hidden="true"
    >
      {kind ? LABELS[kind] : ''}
    </div>
  )
}

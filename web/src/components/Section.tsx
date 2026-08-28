import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/cn'
import './Section.css'

type Props = {
  id: string
  title: string
  children: ReactNode
  /** big rounded display heading (Work / Projects / Studies / Stack) */
  display?: boolean
  /** display headings center by default; the Stack one sits left like the figma */
  align?: 'center' | 'left'
  /** extra class on the <section>, e.g. the Studies space backdrop */
  className?: string
}

export function Section({ id, title, children, display, align = 'center', className }: Props) {
  const { ref, shown } = useReveal<HTMLElement>()
  return (
    <section
      id={id}
      ref={ref}
      className={cn('section', shown && 'section--shown', className)}
    >
      {display ? (
        <h2 className={cn('section-display-title', align === 'left' && 'section-display-title--left')}>
          {title}
        </h2>
      ) : (
        <h2 className="section-title">{title}</h2>
      )}
      <div className="section-body">{children}</div>
    </section>
  )
}

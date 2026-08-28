import { useCallback, useRef } from 'react'
import { useRafScroll } from '../hooks/useRafScroll'
import './SpaceScene.css'

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

// a layer behind the sections with two scroll-driven actors: a plane that drifts
// down the right through Work, and a man that falls through Studies. positions are
// in the body's own coords so they track the content.
export function SpaceScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLImageElement>(null)
  const manRef = useRef<HTMLImageElement>(null)

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onFrame = useCallback(() => {
    const scene = sceneRef.current
    const plane = planeRef.current
    const man = manRef.current
    const work = document.getElementById('work')
    const projects = document.getElementById('projects')
    const studies = document.getElementById('studies')
    if (!scene || !work || !studies) return

    const y = window.scrollY
    const vh = window.innerHeight
    const vw = window.innerWidth
    const top = (el: HTMLElement) => el.getBoundingClientRect().top + y
    const sceneTop = top(scene)
    const toLocal = (vpY: number) => y + vpY - sceneTop

    const workY = top(work)
    const studiesY = top(studies)
    const studiesH = studies.offsetHeight

    // a distant jet + contrail crossing behind Work: stays high in the frame with
    // a small, slow drift, faded in and out gradually over a long scroll span so
    // it never just pops into view, and is gone before the Projects grid whose
    // opaque cards would otherwise swallow it
    if (plane && projects) {
      const projectsY = top(projects)
      const a = workY - vh * 0.15
      const gone = projectsY - vh * 0.05
      const e = ease(clamp((y - a) / Math.max(1, gone - a)))
      const px = lerp(vw * 0.62, vw * 0.48, e)
      const pyView = lerp(vh * 0.08, vh * 0.3, e)
      plane.style.transform = `translate3d(${px}px, ${toLocal(pyView)}px, 0)`
      const fade = Math.min(clamp((y - a) / (vh * 0.45)), clamp((gone - y) / (vh * 0.45)))
      plane.style.opacity = String(fade * 0.85)
    }

    // the man drops through Studies and is gone before the footer
    if (man) {
      const mStart = studiesY - vh * 0.8
      const mEnd = studiesY + studiesH * 0.85
      const pm = clamp((y - mStart) / Math.max(1, mEnd - mStart))
      const mh = man.offsetHeight || 220
      const myView = lerp(-mh, vh + mh * 0.4, pm)
      const fade = clamp(pm / 0.1) * clamp((1 - pm) / 0.18)
      man.style.transform = `translate3d(${vw * 0.7}px, ${toLocal(myView)}px, 0)`
      man.style.opacity = String(fade)
    }
  }, [])

  useRafScroll(onFrame, !reduce)

  return (
    <>
      {/* the plane rides behind the sections, out of the way of the copy */}
      <div className="scene" ref={sceneRef} aria-hidden="true">
        <img ref={planeRef} className="scene-plane" src="/scene/plane.webp" alt="" />
      </div>
      {/* the falling man gets his own layer above the sections, so he actually
         passes in front of the content as he drops through Studies */}
      <div className="scene-fg" aria-hidden="true">
        <img ref={manRef} className="scene-man" src="/scene/man.webp" alt="" />
      </div>
    </>
  )
}

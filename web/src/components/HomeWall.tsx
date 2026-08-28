import { useEffect, useState } from 'react'
import type { Note } from '@shared'
import { fetchNotes } from '../lib/notesApi'
import { NoteCard } from './NoteCard'
import { Link } from './Link'
import './HomeWall.css'

const PREVIEW = 5

// a taste of the guestbook at the foot of the home page: the latest few notes,
// static (no dragging here), and a button through to the real wall.
export function HomeWall() {
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    let alive = true
    fetchNotes()
      .then(list => { if (alive) setNotes(list.slice(0, PREVIEW)) })
      .catch(() => { /* wall's asleep — the button still gets you there */ })
    return () => { alive = false }
  }, [])

  return (
    <section className="home-wall">
      <h2 className="section-display-title">The Wall</h2>
      <p className="home-wall-lede">
        A guestbook you actually draw on.{' '}
        {notes.length ? 'a few of the latest scribbles:' : 'be the first to leave a mark.'}
      </p>

      {notes.length > 0 && (
        <div className="home-wall-strip">
          {notes.map(n => <NoteCard key={n.id} note={n} />)}
        </div>
      )}

      <div className="home-wall-actions">
        <Link to="/wall" className="wall-cta">Leave your mark →</Link>
      </div>
    </section>
  )
}

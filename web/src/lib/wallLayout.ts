// works out where each post-it lands on the board. it's a loose grid with a lot
// of jitter, seeded off a per-load salt so the pile looks different every visit
// but doesn't jump around while you're on the page. columns and rows are a bit
// tighter than a card on purpose, so notes overlap like a real pile, and the
// board just keeps growing downward as more come in.

export const CARD_W = 190
export const CARD_H = 200

const COL_W = 132 // < CARD_W, so neighbours overlap sideways
const ROW_H = 132 // < CARD_H, so rows overlap top to bottom
const PAD = 8

export type Pos = { x: number; y: number }

// tiny deterministic rng seeded from a string
function seeded(id: string): () => number {
  let s = 2166136261
  for (let i = 0; i < id.length; i++) {
    s ^= id.charCodeAt(i)
    s = Math.imul(s, 16777619)
  }
  s >>>= 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

// salt reshuffles the whole pile. pass a fresh one per page load to move
// everything around, or a fixed one to keep it still (e.g. across a resize).
export function scatter(ids: string[], boardWidth: number, salt: number): Record<string, Pos> {
  const usable = Math.max(0, boardWidth - CARD_W)
  const cols = Math.max(1, Math.floor(usable / COL_W) + 1)
  const order = shuffle(ids, salt)
  const out: Record<string, Pos> = {}

  order.forEach((id, i) => {
    const rnd = seeded(`${id}:${salt}`)
    const col = i % cols
    const row = Math.floor(i / cols)
    const jx = (rnd() - 0.5) * COL_W * 0.9
    const jy = (rnd() - 0.5) * ROW_H * 0.5
    const x = Math.min(usable, Math.max(0, col * COL_W + jx))
    const y = Math.max(PAD, PAD + row * ROW_H + jy)
    out[id] = { x, y }
  })

  return out
}

// seeded fisher-yates, so which note lands in which slot changes with the salt
// but is steady while the salt stays the same
function shuffle(ids: string[], salt: number): string[] {
  const rnd = seeded(`order:${salt}`)
  const a = ids.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function boardHeight(positions: Record<string, Pos>): number {
  let max = 0
  for (const id in positions) max = Math.max(max, positions[id].y + CARD_H)
  return max + PAD
}

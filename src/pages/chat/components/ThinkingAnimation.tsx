import React, { useEffect, useRef } from 'react'

// ── Grid ──────────────────────────────────────────────────────────────────────
const ROWS = 3
const COLS = 6
const CELL = 5
const GAP  = 1

const GRID_W = COLS * CELL + (COLS - 1) * GAP   // 35 px
const GRID_H = ROWS * CELL + (ROWS - 1) * GAP   // 17 px

const O_ROW = 1   // centre row — origin of Manhattan distance

const mdist = (r: number, c: number) =>
  Math.abs(r - O_ROW) + Math.abs(c)              // distance from (1, 0)

// All 18 cells with their distance baked in (computed once at module level)
const CELLS = (() => {
  const arr: Array<{ key: string; row: number; col: number; d: number }> = []
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      arr.push({ key: `${r}-${c}`, row: r, col: c, d: mdist(r, c) })
  return arr
})()

// ── Grow animation timings ────────────────────────────────────────────────────
const STAGGER_MS   = 110   // extra delay per Manhattan-distance unit
const CELL_ANIM_MS = 130   // scale+opacity animation duration per cell
const MAX_DIST     = mdist(0, COLS - 1)                           // = 6
const GROW_DURATION = MAX_DIST * STAGGER_MS + CELL_ANIM_MS + 50  // ≈ 840 ms

// ── Endless wave ──────────────────────────────────────────────────────────────
const WAVE_HALF   = 8
const WAVE_SPAN   = (COLS - 1) + WAVE_HALF * 2   // = 21
const WAVE_PERIOD = 1700                           // ms per sweep

const DEFAULT_COLOR  = '#FFFFFF0F'
const ACTIVE_SHADOW  = 'inset 0 0 0 1px rgba(255,255,255,0.20)'

// ── Colour palette ────────────────────────────────────────────────────────────
// Each value MUST be a complete string literal so Tailwind v4's content scanner
// can see it and emit the corresponding --color-XXX CSS variable.
// Template literals like `var(--color-${name}-300)` are invisible to the
// scanner — that's why dynamic colors appeared gray.
type Shades = readonly [string, string, string, string]  // 300, 500, 700, 900

const PALETTE: Record<string, Shades> = {
  purple: ['var(--color-purple-300)', 'var(--color-purple-500)', 'var(--color-purple-700)', 'var(--color-purple-900)'],
  blue:   ['var(--color-blue-300)',   'var(--color-blue-500)',   'var(--color-blue-700)',   'var(--color-blue-900)'  ],
  cyan:   ['var(--color-cyan-300)',   'var(--color-cyan-500)',   'var(--color-cyan-700)',   'var(--color-cyan-900)'  ],
  amber:  ['var(--color-amber-300)',  'var(--color-amber-500)',  'var(--color-amber-700)',  'var(--color-amber-900)' ],
  yellow: ['var(--color-yellow-300)', 'var(--color-yellow-500)', 'var(--color-yellow-700)', 'var(--color-yellow-900)'],
  indigo: ['var(--color-indigo-300)', 'var(--color-indigo-500)', 'var(--color-indigo-700)', 'var(--color-indigo-900)'],
  violet: ['var(--color-violet-300)', 'var(--color-violet-500)', 'var(--color-violet-700)', 'var(--color-violet-900)'],
  green:  ['var(--color-green-300)',  'var(--color-green-500)',  'var(--color-green-700)',  'var(--color-green-900)' ],
  red:    ['var(--color-red-300)',    'var(--color-red-500)',    'var(--color-red-700)',    'var(--color-red-900)'   ],
  pink:   ['var(--color-pink-300)',   'var(--color-pink-500)',   'var(--color-pink-700)',   'var(--color-pink-900)'  ],
}

function waveColor(row: number, col: number, waveCenter: number, shades: Shades): string {
  const dist = Math.abs(col - waveCenter) + Math.abs(row - O_ROW)
  if (dist < 0.6) return shades[0]   // 300 — peak
  if (dist < 2.0) return shades[1]   // 500
  if (dist < 4.0) return shades[2]   // 700
  if (dist < 6.5) return shades[3]   // 900
  return DEFAULT_COLOR
}

type Props = {
  baseColor: string
}

// ── Component ─────────────────────────────────────────────────────────────────
export const ThinkingAnimation: React.FC<Props> = ({ baseColor }) => {
  const domMap     = useRef<Map<string, HTMLDivElement>>(new Map())
  // Ref so the RAF loop always reads the latest prop without restarting
  const shadesRef  = useRef<Shades>(PALETTE[baseColor] ?? PALETTE.purple)

  // Keep shadesRef in sync when the model (and thus baseColor) changes
  useEffect(() => {
    shadesRef.current = PALETTE[baseColor] ?? PALETTE.purple
  }, [baseColor])

  useEffect(() => {
    // ── 1. Grow: stagger cells in by Manhattan distance ring ─────────────────
    //    Web Animations API — no React state, no framer-motion.
    //    Each cell animates scale(0)→scale(1) + opacity 0→1, delayed by
    //    its distance from the origin so rings appear one at a time.
    domMap.current.forEach((el, key) => {
      const dash = key.indexOf('-')
      const row  = Number(key.slice(0, dash))
      const col  = Number(key.slice(dash + 1))

      el.animate(
        [
          { transform: 'scale(0)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        {
          duration:  CELL_ANIM_MS,
          delay:     mdist(row, col) * STAGGER_MS,
          fill:      'forwards',   // hold final state (visible) after anim ends
          easing:    'ease-out',
        }
      )
    })

    // ── 2. Wave: RAF loop starts immediately but keeps waveCenter off-screen
    //    during the grow window, then sweeps endlessly once cells are visible.
    //    Colors are written directly to el.style — zero React re-renders.
    let raf: number
    let t0: number | null = null

    const tick = (ts: number) => {
      if (t0 === null) t0 = ts
      const elapsed = ts - t0

      const waveCenter =
        elapsed < GROW_DURATION
          ? -20   // off-screen while cells are appearing
          : -WAVE_HALF +
            ((elapsed - GROW_DURATION) % WAVE_PERIOD) / WAVE_PERIOD * WAVE_SPAN

      domMap.current.forEach((el, key) => {
        const dash  = key.indexOf('-')
        const row   = Number(key.slice(0, dash))
        const col   = Number(key.slice(dash + 1))
        const color = waveColor(row, col, waveCenter, shadesRef.current)
        el.style.backgroundColor = color
        if (color !== DEFAULT_COLOR) {
          el.style.boxShadow = ACTIVE_SHADOW
        } else el.style.boxShadow = ''
      })

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div style={{ position: 'relative', width: GRID_W, height: GRID_H }}>
      {CELLS.map(({ key, row, col }) => (
        <div
          key={key}
          ref={(el) => {
            if (el) domMap.current.set(key, el)
            else    domMap.current.delete(key)
          }}
          style={{
            position:        'absolute',
            left:            col * (CELL + GAP),
            top:             row * (CELL + GAP),
            width:           CELL,
            height:          CELL,
            borderRadius:    1,
            backgroundColor: DEFAULT_COLOR,
            opacity:         0,              // Web Animations API will reveal it
            transform:       'scale(0)',     // …starting from here
          }}
        />
      ))}
    </div>
  )
}

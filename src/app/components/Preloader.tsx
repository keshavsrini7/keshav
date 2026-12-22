import { AnimatePresence, animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'
import { NeuralField } from './NeuralField'

// Opening sequence: a counted 0–100% load with short status lines, drawn over
// a live node field. Skipped entirely when the user prefers reduced motion.
const STAGES: Array<[number, string]> = [
  [0, 'Waking the models…'],
  [11, 'Loading SLMs, LLMs and agentic stacks…'],
  [23, 'Hint: contributed to Anthropic’s Opus & Sonnet models →'],
  [36, 'Indexing dense vectors and offline threat intel…'],
  [49, 'Compiling nine case studies…'],
  [62, 'Calibrating detectors to 0.97 confidence…'],
  [74, 'Spinning up tool-calling agents…'],
  [86, 'Deploying to air-gapped infrastructure…'],
  [94, 'Almost there. The good part starts now →'],
]

const COUNT_MS = 4500
const HOLD_MS = 700

export function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!show) {
      onDone()
      return
    }
    document.body.style.overflow = 'hidden'
    const controls = animate(0, 100, {
      duration: COUNT_MS / 1000,
      ease: [0.3, 0, 0.2, 1],
      onUpdate: (v) => setCount(Math.min(100, Math.round(v))),
    })
    const timer = window.setTimeout(() => {
      setCount(100)
      setShow(false)
      onDone()
    }, COUNT_MS + HOLD_MS)
    return () => {
      controls.stop()
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [show, onDone])

  const status = [...STAGES].reverse().find(([at]) => count >= at)?.[1] ?? STAGES[0][1]

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] overflow-hidden bg-bg text-fg"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
          <NeuralField className="opacity-70" density={1.15} />
          <div className="pointer-events-none absolute left-1/2 top-[-25%] size-[75vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.20),transparent)] blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-bg to-transparent" aria-hidden />

          <div className="relative flex h-full flex-col p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>
                {site.name} <span className="text-accent">/</span> {site.role}
              </span>
              <span className="flex items-center gap-2">
                <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                Loading
              </span>
            </div>

            <div className="grid flex-1 place-items-center py-10">
              <AnimatePresence mode="wait">
                <motion.p
                  key={status}
                  initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display col-start-1 row-start-1 mx-auto max-w-4xl text-balance text-center text-[clamp(30px,5.2vw,68px)] leading-[1.02]"
                >
                  {status}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-end justify-between gap-6">
              <div className="pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                <p>Portfolio</p>
                <p className="mt-1.5 text-muted">Generative AI · NLP &amp; Computer Vision · Agentic AI</p>
                <p className="mt-1.5 hidden text-faint sm:block">Chennai, India</p>
              </div>
              <p className="font-display tabular-nums leading-[0.8] text-[clamp(92px,22vw,300px)]">
                {String(count).padStart(3, '0')}
                <span className="text-accent text-[0.32em] align-top">%</span>
              </p>
            </div>

            <div className="relative mt-6 h-[2px] w-full overflow-hidden bg-line">
              <div
                className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_18px_rgb(56_189_248/0.9)]"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

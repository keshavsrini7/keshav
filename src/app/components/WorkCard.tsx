import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { useRef, type CSSProperties, type PointerEvent } from 'react'

import type { Project } from '../../data/site'
import { cx } from '../lib/cx'
import { ProjectCover } from './ProjectCover'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const coverRef = useRef<HTMLDivElement>(null)

  // Cursor-following spotlight inside the cover. Cheap: writes two CSS vars.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = coverRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ '--accent': project.accent } as CSSProperties}
      className={cx(project.size === 'large' ? 'md:col-span-2' : 'md:col-span-1')}
    >
      <Link to={`/work/${project.slug}`} className="group block">
        <div
          ref={coverRef}
          onPointerMove={onMove}
          className="relative aspect-[16/10] overflow-hidden rounded-image border border-line bg-surface transition-all duration-500 group-hover:border-[var(--accent)] group-hover:shadow-[0_0_80px_-22px_var(--accent)]"
        >
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:-rotate-[0.4deg]">
            <ProjectCover slug={project.slug} accent={project.accent} title={project.title} />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: 'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 40%, transparent), transparent 70%)' }}
          />
          <span
            className="font-mono absolute right-4 top-4 flex items-center gap-1.5 rounded-[6px] border border-line-strong bg-bg/80 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-fg opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-[-4px]"
            style={{ borderColor: project.accent }}
          >
            Case study
            <ArrowUpRight className="size-3.5" style={{ color: project.accent }} />
          </span>
          <div className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="font-display inline-block max-w-[92%] rounded-control border bg-bg/85 px-3.5 py-2 text-[15px] leading-tight text-fg backdrop-blur sm:text-[18px]" style={{ borderColor: project.accent }}>
              {project.hook}
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-[26px] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-[30px]">{project.title}</h3>
            <p className="font-mono mt-1.5 text-[11px] uppercase tracking-[0.12em] text-faint transition-colors duration-300 group-hover:text-[var(--accent)]">
              {project.hook}
            </p>
          </div>
          <p className="shrink-0 text-right font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: project.accent }}>
            {project.category}
            <span className="mt-1 block text-faint">
              {String(index + 1).padStart(2, '0')} · {project.context}
            </span>
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

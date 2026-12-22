import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { Lines, Reveal } from '../components/motion'
import { ProjectCover } from '../components/ProjectCover'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="relative mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-70 [mask-image:linear-gradient(to_bottom,#000,transparent)]" aria-hidden />
      <Link to="/#work" className="font-mono inline-flex h-9 items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent">
        <ArrowLeft className="size-4" />
        All work
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono mb-4 text-[12px] uppercase tracking-[0.18em]" style={{ color: project.accent }}>
            {project.category} / {project.context}
          </p>
          <Lines as="h1" className="font-display text-[clamp(52px,9vw,140px)]" lines={[project.title]} />
        </div>
        <Reveal delay={0.2} className="max-w-md lg:pb-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: project.accent }}>
            // {project.hook}
          </p>
          <p className="mt-3 text-pretty text-[17px] leading-relaxed text-muted">{project.summary}</p>
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease }}
        className="group mt-12 aspect-[16/10] overflow-hidden rounded-image border border-line bg-surface transition-shadow duration-500 hover:shadow-[0_0_90px_-30px_var(--accent)]" style={{ '--accent': project.accent } as CSSProperties}
      >
        <ProjectCover slug={project.slug} accent={project.accent} title={project.title} />
      </motion.div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-[14px] lg:grid-cols-1">
            {[
              ['Context', project.context],
              ['Focus', project.category],
              ['Role', project.role.join(', ')],
              ['Stack', project.stack.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{label}</dt>
                <dd className="mt-1.5 text-fg">{value}</dd>
              </div>
            ))}
            {project.link && (
              <div className="border-t border-line pt-3">
                <a href={project.link} className="link-draw inline-flex items-center gap-1 font-medium text-accent">
                  Visit the site
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}
          </dl>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="font-mono rounded-[6px] border border-line bg-surface px-2.5 py-1 text-[12px] text-muted">
                {item}
              </span>
            ))}
          </div>
        </Reveal>
        <div className="max-w-2xl">
          {project.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={`text-pretty leading-relaxed text-fg/90 ${i === 0 ? 'font-display text-[26px] leading-[1.2] sm:text-[34px]' : 'mt-6 text-[17px] text-muted'}`}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-28 block border-t border-line pt-10">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-faint">Next project</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(40px,7.5vw,112px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">{next.title}</h2>
          <span className="hidden aspect-[16/10] w-[280px] shrink-0 overflow-hidden rounded-image border border-line bg-surface sm:block">
            <ProjectCover slug={next.slug} accent={next.accent} title={next.title} />
          </span>
        </div>
      </Link>
    </article>
  )
}

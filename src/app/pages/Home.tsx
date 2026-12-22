import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Download, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import { highlight, projects, results, services, site, skills } from '../../data/site'
import { Lines, Magnetic, Reveal } from '../components/motion'
import { NeuralField } from '../components/NeuralField'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const
const ROLES = ['SLMs & LLMs', 'AI agents', 'NLP & vision models', 'full-stack AI', 'MLOps pipelines']

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden border-b border-line">
        <HeroBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-24 sm:px-8 sm:pb-12">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05, ease }}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              {site.available ? 'Open to consulting, advisory & mentorship' : 'Not taking new work right now'}
            </span>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease }} className="font-mono mt-6 text-[12px] uppercase tracking-[0.18em] text-accent">
            // {site.role} — NLP & Computer Vision · Agentic AI
          </motion.p>
          <h1 className="mt-5 font-display text-[clamp(58px,12vw,190px)]">
            {site.name.split(' ').map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span className="block" initial={{ y: '112%' }} animate={{ y: 0 }} transition={{ duration: 1.05, delay: 0.18 + i * 0.11, ease }}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <RoleRotator />

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.55, ease }} className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <p className="max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]">{site.intro}</p>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Magnetic>
                <a href="#work" className="inline-flex h-11 items-center gap-2 rounded-control bg-accent px-5 text-[14px] font-medium text-bg transition-all hover:bg-[#7dd3fc] hover:shadow-[0_0_34px_-8px_rgb(56_189_248/0.8)]">
                  See the work
                  <ArrowDown className="size-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <Link to="/about" className="inline-flex h-11 items-center gap-2 rounded-control border border-line-strong bg-bg/40 px-5 text-[14px] font-medium text-fg backdrop-blur transition-colors hover:border-accent hover:text-accent">
                  About me
                  <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a href={`${import.meta.env.BASE_URL}${site.resume}`} download={site.resume} className="inline-flex h-11 items-center gap-2 rounded-control border border-line-strong bg-bg/40 px-5 text-[14px] font-medium text-fg backdrop-blur transition-colors hover:border-accent hover:text-accent">
                  Résumé
                  <Download className="size-4" />
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.85, delay: 0.75, ease }} className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-control border border-line bg-line font-mono text-[12px] lg:grid-cols-4">
            {[
              ['experience', '3+ years in AI/ML', false],
              ['focus', 'LLMs · Agents · NLP & CV', false],
              ['contributed to', 'Anthropic’s Opus & Sonnet models', true],
              ['stack', 'Full-stack · MLOps · DevOps', false],
            ].map(([key, value, hot]) => (
              <div key={key as string} className={cx('flex flex-col gap-1 bg-surface px-4 py-3', hot && 'bg-[radial-gradient(240px_120px_at_0%_0%,rgb(56_189_248/0.16),transparent)]')}>
                <dt className={cx('text-[11px] uppercase tracking-[0.14em]', hot ? 'text-accent' : 'text-faint')}>{key}</dt>
                <dd className={hot ? 'text-fg' : 'text-fg'}>{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* Stack marquee */}
      <div className="overflow-hidden border-b border-line bg-surface/40 py-4" aria-hidden>
        <ul className="font-mono flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-[12px] uppercase tracking-[0.2em] text-muted">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-8">
              {item}
              <span className="text-accent">/</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Highlight */}
      <section className="relative border-b border-line bg-[radial-gradient(1100px_320px_at_15%_0%,rgb(56_189_248/0.10),transparent)]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-9 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
          <p className="font-mono shrink-0 text-[11px] uppercase tracking-[0.18em] text-accent">// {highlight.kicker}</p>
          <p className="font-display flex-1 text-balance text-[26px] sm:text-[36px]">{highlight.title}</p>
          <p className="font-mono max-w-xs text-[12px] leading-relaxed text-faint">{highlight.detail}</p>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// 01 — selected work</p>
            <Lines as="h2" className="mt-4 font-display text-[44px] sm:text-[64px]" lines={['Selected work']} />
          </div>
          <Reveal className="hidden font-mono text-[12px] text-faint sm:block">{projects.length} projects across LLMs, agents, NLP, vision and full-stack</Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* Profile */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <ProfileCard />
          </Reveal>
          <div className="flex flex-col justify-center">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// 02 — profile</p>
            <Lines
              as="h2"
              className="mt-4 font-display text-balance text-[40px] sm:text-[56px] lg:text-[64px]"
              lines={['Language, vision,', 'agents, and the', 'systems that ship']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I am a Senior AI/ML Engineer with 3+ years across generative AI, agentic systems, NLP, computer vision and full-stack engineering. At Athrv Cloud I lead AI/ML development for systems that run in secure, offline environments — from an LLM cybersecurity engine to DRDO-related imaging work.
              </p>
              <p className="mt-4">
                I build and train SLMs and LLMs end to end — corpus curation, fine-tuning with LoRA and QLoRA, evaluation, and container-orchestrated deployment — and have contributed to Anthropic’s Opus and Sonnet models through training and evaluation work at Turing. Beyond the models, I build the front end, APIs and MLOps pipeline around them, and advise founders from funding and pre-sales through to the shipped product.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// 03 — capabilities</p>
            <Lines as="h2" className="mt-4 font-display text-[40px] sm:text-[56px]" lines={['What I do']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              From foundation-model training and agentic workflows to full-stack platforms, MLOps pipelines and startup advisory.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// 04 — stack</p>
            <Lines as="h2" className="mt-4 font-display text-[40px] sm:text-[56px]" lines={['Tech stack']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Tools and methods across generative AI, agents, NLP and computer vision, full-stack engineering, DevOps and MLOps.
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="grid gap-5 sm:grid-cols-2">
              {skills.map((group, i) => (
                <div key={group.title} className="group relative overflow-hidden rounded-card border border-line bg-surface p-6 transition-colors duration-500 hover:border-accent/50">
                  <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                  <div className="relative flex items-baseline gap-3">
                    <span className="font-mono text-[12px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-[18px] font-medium tracking-tight">{group.title}</h3>
                  </div>
                  <ul className="relative mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="font-mono rounded-[6px] border border-line bg-surface-2 px-2.5 py-1 text-[12px] text-muted transition-colors hover:border-accent/40 hover:text-fg">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <Results />
      </section>
    </>
  )
}

function RoleRotator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2400)
    return () => window.clearInterval(id)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.45, ease }}
      className="mt-5 flex flex-wrap items-center gap-x-3 font-display text-[clamp(22px,3.2vw,40px)] leading-tight text-muted"
    >
      <span>I build</span>
      <span className="relative inline-flex h-[1.15em] min-w-[9ch] items-center overflow-hidden sm:min-w-[19ch]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={ROLES[index]}
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-105%', opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="block whitespace-nowrap text-accent"
          >
            {ROLES[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.div>
  )
}

// Node field, blueprint grid and two soft light fields behind the hero. The
// field fades toward the bottom so the type stays the focus.
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent_100%)]">
      <div className="grid-bg absolute inset-0" />
      <NeuralField className="opacity-70" interactive density={0.9} />
      <div className="absolute -top-[30%] right-[-10%] size-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.24),transparent)] blur-2xl" />
      <div className="absolute left-[-15%] top-[10%] size-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(129_140_248/0.20),transparent)] blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  )
}

function ProfileCard() {
  const rows: Array<[string, string, string?]> = [
    ['role', 'Senior AI/ML Engineer'],
    ['company', 'Athrv Cloud · Chennai'],
    ['focus', 'LLM · Agents · NLP & CV'],
    ['contributed', 'Anthropic’s Opus & Sonnet models'],
    ['stack', 'React · FastAPI · Docker · K8s'],
    ['status', 'Open to consulting, advisory and mentorship', 'text-signal'],
  ]
  return (
    <div className="max-w-[480px] overflow-hidden rounded-card border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(56_189_248/0.25)]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
        <span>profile.json</span>
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-accent" />
        </span>
      </div>
      <dl className="divide-y divide-line">
        {rows.map(([key, value, tone]) => (
          <div key={key} className="grid grid-cols-[104px_1fr] gap-4 px-5 py-3.5 font-mono text-[13px]">
            <dt className="text-faint">{key}</dt>
            <dd className={tone ?? 'text-fg'}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-line bg-surface-2/60 px-5 py-3 font-mono text-[12px] text-muted">
        <span className="text-accent">$</span> curate → train → evaluate → deploy → observe
      </div>
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-6 py-6 text-left">
              <span className={cx('font-mono w-10 shrink-0 text-[12px] transition-colors', isOpen ? 'text-accent' : 'text-faint')}>{String(i + 1).padStart(2, '0')}</span>
              <span className={cx('font-display flex-1 text-[26px] transition-all duration-500 sm:text-[36px]', isOpen ? 'translate-x-1 text-fg' : 'text-fg/55 group-hover:translate-x-1 group-hover:text-fg')}>{s.title}</span>
              <span className={cx('grid size-9 shrink-0 place-items-center rounded-control border border-line-strong transition-colors duration-300', isOpen && 'border-accent bg-accent text-bg')}>
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-xl pb-7 pl-16 text-pretty text-[16px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function Results() {
  const [index, setIndex] = useState(0)
  const r = results[index]
  return (
    <div>
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// 05 — impact</p>
      <div className="relative mt-6 overflow-hidden rounded-card border border-line bg-surface px-6 py-12 sm:px-14 sm:py-16">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
              <p className="font-display text-balance text-[36px] leading-[1.02] sm:text-[60px]">
                <span className="text-accent">{r.value}</span> <span className="text-fg">{r.label}</span>
              </p>
              <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-muted">{r.detail}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-10 flex items-center gap-2">
            {results.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Result ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cx('h-1.5 rounded-full transition-all duration-500', i === index ? 'w-10 bg-accent' : 'w-4 bg-line-strong hover:bg-muted')}
              />
            ))}
            <Magnetic className="ml-auto">
              <button type="button" onClick={() => setIndex((index + 1) % results.length)} className="grid size-11 place-items-center rounded-control border border-line-strong transition-colors hover:border-accent hover:text-accent" aria-label="Next">
                <ArrowUpRight className="size-4 rotate-45" />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </div>
  )
}

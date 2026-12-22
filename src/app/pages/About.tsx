import { ArrowUpRight } from 'lucide-react'

import { education, experience, highlight, projects, site } from '../../data/site'
import { Lines, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="relative mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-70 [mask-image:linear-gradient(to_bottom,#000,transparent)]" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] -z-10 size-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.12),transparent)] blur-2xl" aria-hidden />
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// about</p>
      <Lines as="h1" className="mt-4 font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['AI engineer for', 'language, vision', 'and agents']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <div className="rounded-card border border-line bg-surface p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">quick facts</p>
            <dl className="mt-4 divide-y divide-line">
              {[
                ['role', 'Senior AI/ML Engineer'],
                ['company', 'Athrv Cloud · Chennai'],
                ['focus', 'LLM · Agents · NLP & CV'],
                ['contributed', 'Anthropic’s Opus & Sonnet models'],
                ['stack', 'Full-stack · MLOps · DevOps'],
                ['education', 'AI (Georgian College) · Mechatronics (Fleming College)'],
                ['status', 'Open to consulting, advisory and mentorship'],
              ].map(([key, value]) => (
                <div key={key} className="grid grid-cols-[104px_1fr] gap-4 py-3 font-mono text-[13px]">
                  <dt className="text-faint">{key}</dt>
                  <dd className="text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-5 rounded-card border border-accent/30 bg-[radial-gradient(420px_220px_at_0%_0%,rgb(56_189_248/0.16),transparent)] p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{highlight.kicker}</p>
            <p className="font-display mt-2 text-[24px] leading-tight">{highlight.title}</p>
            <p className="mt-2 font-mono text-[12px] leading-relaxed text-muted">{highlight.detail}</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-[0.14em]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel={s.href.startsWith('http') ? 'noreferrer' : undefined} className="link-draw inline-flex items-center gap-1 text-muted hover:text-accent">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed text-fg sm:text-[22px]">
            <p>
              I build and train AI systems that read, see, reason and act: language models that run in secure, offline environments, NLP and vision pipelines that turn raw data into decisions, and agentic systems that carry work to completion.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I am a Senior AI/ML Engineer at Athrv Cloud in {site.location}. I lead AI/ML and LLM system development and give technical direction to a team of three engineers. My work spans the full model lifecycle: corpus curation and deduplication, pretraining-aware dataset design, supervised fine-tuning, parameter-efficient adaptation with LoRA and QLoRA, rubric-driven evaluation, and container-orchestrated deployment in air-gapped and on-premises environments.
            </p>
            <p>
              I build production AI across language and vision: the AYAVAT cybersecurity engine with locally hosted open-weight models and FAISS dense retrieval; an embedded C/C++ unit-test workflow in offline CI/CD; and DRDO-related imaging work covering object detection, OCR, digital zooming and panorama stitching. I also design agentic systems — planner–executor graphs with tool calling, retrieval grounding, structured outputs and guardrails — and the full stack around them: React and TypeScript front ends, FastAPI services, PostgreSQL, Redis and Kubernetes.
            </p>
            <p>
              At Turing, I contributed to Anthropic’s Opus and Sonnet models through training and evaluation work on large language models for reasoning and code generation. That experience shaped how I build: a model is only useful when its outputs are measured, reliable and ready for real users.
            </p>
            <p>
              Beyond engineering, I work with founders across the whole company lifecycle — not only AI. That includes investor narrative and positioning for funding, pre-sales engineering and proposal architecture, product scoping and roadmaps, pricing, client interaction and the path from prototype to a shipped product.
            </p>
            <p>
              I hold a postgraduate degree in Artificial Intelligence from Georgian College and a postgraduate certificate in Mechatronics from Fleming College. I am open to selective consulting on SLM and LLM development, RAG, agentic AI, MLOps and DevOps, and to advisory and technical mentorship for early-stage teams.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.18em] text-faint">experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="group grid gap-1.5 py-5 transition-colors sm:grid-cols-[160px_1fr]">
                  <span className="font-mono text-[12px] text-accent">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium transition-colors group-hover:text-accent">{e.title}</span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.18} className="mt-16">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.18em] text-faint">education</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {education.map((e) => (
                <li key={e.title} className="grid gap-1.5 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="font-mono text-[12px] text-accent">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="mt-1 block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 grid gap-5 sm:grid-cols-3">
            {[
              ['3+', 'years in AI/ML'],
              [String(projects.length), 'projects shown here'],
              ['3', 'engineers I lead'],
            ].map(([value, label]) => (
              <div key={label} className="group rounded-card border border-line bg-surface p-5 transition-colors duration-500 hover:border-accent/50">
                <p className="font-display text-[48px] leading-none text-accent transition-transform duration-500 group-hover:-translate-y-1 sm:text-[60px]">{value}</p>
                <p className="mt-3 text-[14px] text-muted">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </article>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

// Optional direct-delivery endpoint (for example a Formspree form URL). Set
// VITE_CONTACT_ENDPOINT at build time to post JSON there. Without it, the form
// opens the visitor's email app with the message prefilled, so it works on a
// static host such as GitHub Pages.
const DIRECT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

export function Footer() {
  const time = useLocalTime()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'draft' | 'error'>('idle')
  const [error, setError] = useState('')

  const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`)
  const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
  const draftHref = `mailto:${site.email}?subject=${subject}&body=${body}`

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!DIRECT_ENDPOINT) {
      window.location.href = draftHref
      setState('draft')
      return
    }
    setState('sending')
    try {
      const response = await fetch(DIRECT_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      })
      const data = await response.json().catch(() => ({})) as { error?: string }
      if (!response.ok) throw new Error(data.error ?? 'Could not send the message. Try again, or email me directly.')
      setState('done')
    } catch (error) {
      setState('error')
      setError(error instanceof Error ? error.message : 'Could not send the message. Try again, or email me directly.')
    }
  }

  const field = 'h-12 w-full rounded-control border border-line-strong bg-surface px-4 text-[15px] placeholder:text-faint transition-colors focus:border-accent focus:outline-none'

  return (
    <footer id="contact" className="relative mt-32 border-t border-line sm:mt-44">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_top,#000,transparent_85%)]" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">// contact</p>
            <Lines as="h2" className="mt-4 font-display text-[clamp(44px,7.5vw,112px)]" lines={['Let’s build', <>something <span className="text-accent">reliable</span></>]} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex h-12 items-center gap-2 rounded-control bg-accent px-6 text-[15px] font-medium text-bg transition-colors hover:bg-[#7dd3fc]">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="font-mono text-[12px] text-muted">
                {site.available ? site.availability : 'Not taking new work at the moment'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {state === 'done' ? (
              <div className="flex h-full min-h-[320px] flex-col justify-center rounded-card border border-line bg-surface p-8">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">message sent</p>
                <p className="font-display mt-3 text-[36px]">Thank you</p>
                <p className="mt-2 text-[15px] text-muted">Your message is on its way. I will reply to the email address you left.</p>
              </div>
            ) : state === 'draft' ? (
              <div className="flex h-full min-h-[320px] flex-col justify-center rounded-card border border-line bg-surface p-8">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-signal">email draft ready</p>
                <p className="font-display mt-3 text-[36px]">One last step</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  Your email app should open with the message filled in. Press send there to reach me. If nothing opened, use the button below.
                </p>
                <a href={draftHref} className="mt-5 inline-flex h-11 w-fit items-center gap-2 rounded-control bg-accent px-5 text-[14px] font-medium text-bg transition-colors hover:bg-[#7dd3fc]">
                  Open the draft
                  <ArrowUpRight className="size-4" />
                </a>
                <button type="button" onClick={() => setState('idle')} className="font-mono mt-4 w-fit text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent">
                  Edit the message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6">
                <p className="font-mono text-[12px] text-faint">
                  {DIRECT_ENDPOINT ? 'Messages go straight to my inbox.' : 'Your message opens in your email app. Nothing is stored on this site.'}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" placeholder="Email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <textarea
                  required
                  placeholder="A few words about your project or role"
                  className={`${field} h-auto min-h-[140px] resize-none py-4`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" disabled={state === 'sending'} className="h-12 rounded-control border border-accent bg-accent text-[15px] font-medium text-bg transition-colors hover:bg-[#7dd3fc] disabled:opacity-50">
                  {state === 'sending' ? 'Sending…' : DIRECT_ENDPOINT ? 'Send message' : 'Open email draft'}
                </button>
                {state === 'error' && <p className="text-[13px] text-warn">{error}</p>}
              </form>
            )}
          </Reveal>
        </div>

        <div className="mt-24 grid gap-6 border-t border-line pt-8 font-mono text-[12px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel={s.href.startsWith('http') ? 'noreferrer' : undefined} className="link-draw text-muted transition-colors hover:text-accent">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">
            {site.location}, {time} IST
          </p>
          <p className="text-faint sm:text-right">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}

import { Download } from 'lucide-react'
import { motion, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const time = useLocalTime()
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => cx('font-mono link-draw text-[12px] uppercase tracking-[0.14em] transition-colors', isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-accent')}
    >
      {label}
    </NavLink>
  )

  return (
    <header className={cx('fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', hidden && '-translate-y-full')}>
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="text-[15px] font-medium tracking-tight">
          {site.name}
          <span className="text-accent">_</span>
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6">
          {link('/#work', 'Work')}
          {link('/about', 'About')}
          <a href={`${import.meta.env.BASE_URL}${site.resume}`} download={site.resume} className="font-mono link-draw inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent">
            Résumé
            <Download className="size-3.5" />
          </a>
          <a href={`mailto:${site.email}`} className="font-mono link-draw text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent">
            Contact
          </a>
          <span className="hidden font-mono text-[12px] text-faint sm:inline">
            {site.location} {time}
          </span>
        </nav>
      </div>
      <motion.span
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-accent via-accent to-[#818cf8]"
      />
    </header>
  )
}

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { profile } from '../data.js'

const links = ['Work', 'About', 'Services', 'Contact']

export default function Header() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const [open, setOpen] = useState(false)
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      bar.current.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  const toggle = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    const box = e.currentTarget.getBoundingClientRect()
    root.style.setProperty('--x', `${box.x + box.width / 2}px`)
    root.style.setProperty('--y', `${box.y + box.height / 2}px`)
    const apply = () => {
      root.dataset.theme = next
      setTheme(next)
      try { localStorage.setItem('theme', next) } catch {}
    }
    document.startViewTransition ? document.startViewTransition(() => flushSync(apply)) : apply()
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b border-line backdrop-blur-xl ${open ? 'bg-bg' : 'bg-bg/75'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="h-display text-xl">{profile.name}</a>
        <div className="flex items-center gap-2 md:gap-8">
          <ul className="hidden gap-7 text-sm font-medium md:flex">
            {links.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="text-muted transition-colors hover:text-ink">{l}</a></li>
            ))}
          </ul>
          <button onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="relative h-9 w-16 cursor-pointer rounded-full border border-line bg-panel">
            <span className={`absolute left-1 top-1 grid h-[26px] w-[26px] place-items-center rounded-full bg-accent text-sm text-accent-ink transition-transform duration-500 ${theme === 'light' ? 'translate-x-7' : ''}`}>
              {theme === 'dark' ? '☾' : '☀'}
            </span>
          </button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="grid h-10 w-10 cursor-pointer place-items-center md:hidden">
            <span className="relative block h-3 w-6">
              <i className={`absolute left-0 h-0.5 w-6 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <i className={`absolute left-0 h-0.5 w-6 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>
      <div className={`grid transition-all duration-500 md:hidden ${open ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden px-5">
          {links.map((l) => (
            <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="h-display block py-3 text-3xl">{l}</a></li>
          ))}
        </ul>
      </div>
      <div ref={bar} className="absolute -bottom-px left-0 h-0.5 bg-accent" />
    </header>
  )
}

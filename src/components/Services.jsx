import { useState } from 'react'
import { services, process } from '../data.js'
import { Reveal } from './ui.jsx'

export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="h-display text-5xl md:text-7xl">What I do</h2>
      <div className="mt-10">
        {services.map((s, i) => (
          <Reveal key={s.title} className="border-t border-line last:border-b">
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left">
              <span className={`h-display text-3xl transition-colors md:text-5xl ${open === i ? 'text-accent' : ''}`}>{s.title}</span>
              <span className={`text-4xl transition-transform duration-500 ${open === i ? 'rotate-45 text-accent' : ''}`}>+</span>
            </button>
            <div className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <p className="max-w-xl text-lg text-muted">{s.text}</p>
                <ul className="flex flex-wrap gap-2 pb-7 pt-4">
                  {s.items.map((x) => <li key={x} className="rounded-full border border-line bg-panel px-4 py-1.5 text-sm">{x}</li>)}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <h2 className="h-display mt-24 text-4xl md:text-6xl">How we work</h2>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 120}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-teal font-bold text-bg">{i + 1}</span>
                <span className="h-0.5 flex-1 bg-line" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

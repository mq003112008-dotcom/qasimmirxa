import { about, profile } from '../data.js'
import { Reveal } from './ui.jsx'

export default function About() {
  const row = [...about.tools, ...about.tools]
  return (
    <section id="about" className="py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
        <Reveal><h2 className="h-display text-4xl md:text-6xl">{about.heading}</h2></Reveal>
        <Reveal delay={150} className="space-y-5 text-lg leading-relaxed text-muted">
          {about.text.map((p) => <p key={p}>{p}</p>)}
          <p className="font-semibold text-ink">{profile.location}. <span className="text-teal">{profile.availability}.</span></p>
        </Reveal>
      </div>
      <div className="mt-16 -rotate-2 overflow-hidden bg-accent py-4 text-accent-ink" aria-label={`Tools: ${about.tools.join(', ')}`}>
        <div className="marquee flex w-max" aria-hidden="true">
          {[...row, ...row].map((t, i) => <span key={i} className="h-display mr-10 whitespace-nowrap text-2xl md:text-4xl">{t} ✦</span>)}
        </div>
      </div>
    </section>
  )
}

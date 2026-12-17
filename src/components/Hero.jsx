import { useEffect, useState } from 'react'
import { clips, profile } from '../data.js'
import { Art } from './ui.jsx'

const DURATION = 12 // seconds

export default function Hero() {
  const [t, setT] = useState(0.02)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!playing) return
    let frame, last = performance.now()
    const tick = (now) => {
      const step = (now - last) / 1000 / DURATION
      last = now
      setT((v) => (v + step) % 1)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const active = Math.min(clips.length - 1, Math.floor(t * clips.length))
  const secs = t * DURATION
  const code = `00:${String(Math.floor(secs)).padStart(2, '0')}:${String(Math.floor((secs % 1) * 24)).padStart(2, '0')}`

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 md:pt-36">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/20 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 top-60 h-80 w-80 rounded-full bg-teal/15 blur-[110px]" />

      <div className="relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="h-display text-[clamp(4.2rem,17vw,9.5rem)]">
            <span className="rise">{profile.firstName}</span>
            <span className="rise text-accent" style={{ animationDelay: '.12s' }}>{profile.lastName}</span>
          </h1>
          <p className="rise mt-6 text-2xl font-semibold" style={{ animationDelay: '.28s' }}>{profile.role}</p>
          <p className="rise mt-3 max-w-md text-lg leading-relaxed text-muted" style={{ animationDelay: '.38s' }}>{profile.intro}</p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: '.48s' }}>
            <a href="#work" className="rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-ink transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30">See my work</a>
            <a href="#contact" className="rounded-full border border-line px-7 py-3.5 font-semibold transition hover:bg-panel">Hire me</a>
            {profile.resume && <a href={profile.resume} download className="px-3 py-3 underline underline-offset-4">Download resume</a>}
          </div>
        </div>

        {/* Preview monitor */}
        <div className="relative mx-auto w-full max-w-[340px]">
          <div className="float absolute -right-3 -top-6 z-10 h-16 w-16 rounded-2xl bg-teal sm:-right-8" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-panel shadow-2xl shadow-black/30">
            {clips.map((c, i) => (
              <div key={c.label} className={`absolute inset-0 transition-all duration-700 ${i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}>
                <Art colors={c.colors} variant={i} className="h-full w-full" />
                <p className="h-display absolute bottom-6 left-6 text-6xl text-white drop-shadow-lg">{c.word}</p>
              </div>
            ))}
            {profile.photo && <img src={profile.photo} alt={profile.name} className="absolute inset-0 h-full w-full object-cover" />}
            <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-sm tabular-nums text-white backdrop-blur">{code}</span>
          </div>
        </div>
      </div>

      {/* Draggable editing timeline */}
      <div className="relative mt-14 rounded-3xl border border-line bg-panel/70 p-3 backdrop-blur sm:p-4">
        <div className="mb-3 flex items-center gap-3 text-sm">
          <button onClick={() => setPlaying(!playing)} className="cursor-pointer rounded-full bg-ink px-4 py-1.5 font-semibold text-bg">{playing ? 'Pause' : 'Play'}</button>
          <span className="text-muted">Drag the timeline to scrub</span>
        </div>
        <div className="relative">
          <div className="grid grid-cols-4 gap-1">
            {clips.map((c, i) => (
              <div key={c.label} className={`flex h-20 flex-col justify-between overflow-hidden rounded-xl p-2 transition-opacity ${i === active ? '' : 'opacity-45'}`} style={{ background: `linear-gradient(120deg, ${c.colors[0]}, ${c.colors[1]})` }}>
                <span className="text-xs font-semibold leading-tight text-white sm:text-sm">
                  <span className="sm:hidden">{c.word}</span>
                  <span className="hidden sm:inline">{c.label}</span>
                </span>
                <span className="flex h-6 items-end gap-[2px]">
                  {Array.from({ length: 28 }, (_, k) => (
                    <i key={k} className="flex-1 rounded-full bg-white/65" style={{ height: `${25 + Math.abs(Math.sin(k * (i + 2) * 0.7)) * 75}%` }} />
                  ))}
                </span>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute -bottom-1 -top-2 w-0.5 bg-ink" style={{ left: `${t * 100}%` }}>
            <span className="absolute -left-[5px] -top-1 h-3 w-3 rotate-45 bg-ink" />
          </div>
          <input type="range" min="0" max="0.999" step="0.001" value={t} aria-label="Timeline position"
            onChange={(e) => { setPlaying(false); setT(Number(e.target.value)) }}
            className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
        </div>
      </div>
    </section>
  )
}

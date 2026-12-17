import { useEffect, useRef, useState } from 'react'
import { projects } from '../data.js'
import { Art, Reveal, waLink } from './ui.jsx'

const shapes = { tall: 'aspect-[3/4]', wide: 'aspect-[4/3]', square: 'aspect-square' }

function Cover({ p, i, className }) {
  return p.image
    ? <img src={p.image} alt={p.title} loading="lazy" className={`object-cover ${className}`} />
    : <Art colors={p.colors} variant={i} className={className} />
}

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [current, setCurrent] = useState(null)
  const dialog = useRef(null)
  const list = projects.map((p, i) => ({ ...p, i })).filter((p) => filter === 'All' || p.type === filter)

  useEffect(() => { if (current) dialog.current.showModal() }, [current])
  const close = () => dialog.current.close()

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-display text-5xl md:text-7xl">Selected work</h2>
        <div className="flex gap-1 rounded-full border border-line bg-panel p-1">
          {['All', 'Video', 'Design'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${filter === f ? 'bg-accent text-accent-ink' : 'text-muted hover:text-ink'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {list.map((p, n) => (
          <Reveal key={p.title} delay={(n % 3) * 100} className="mb-5 break-inside-avoid">
            <button onClick={() => setCurrent(p)} className="group block w-full cursor-pointer text-left">
              <div className={`relative overflow-hidden rounded-3xl ${shapes[p.shape]}`}>
                <Cover p={p} i={p.i} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  {p.type === 'Video' ? '▶ Watch' : 'View'}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
              <p className="text-muted">{p.tag}</p>
            </button>
          </Reveal>
        ))}
      </div>

      {current && (
        <dialog ref={dialog} onClose={() => setCurrent(null)} onClick={(e) => e.target === e.currentTarget && close()}
          className="m-auto max-h-[90dvh] w-[min(92vw,760px)] overflow-y-auto rounded-3xl border border-line bg-panel p-0 text-ink">
          <div className="relative aspect-video bg-black">
            {current.video
              ? current.video.includes('youtube')
                ? <iframe src={current.video} title={current.title} allow="autoplay; fullscreen" className="h-full w-full" />
                : <video src={current.video} poster={current.image || undefined} controls autoPlay playsInline className="h-full w-full" />
              : current.image
                ? <img src={current.image} alt={current.title} className="h-full w-full object-contain" />
                : <Art colors={current.colors} variant={current.i} className="h-full w-full" />}
          </div>
          <div className="p-6">
            <h3 className="h-display text-3xl">{current.title}</h3>
            <p className="mt-2 text-muted">{current.about}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={waLink(`Hi Qasim, I want something like "${current.title}".`)} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-5 py-2.5 font-semibold text-accent-ink">Ask for similar work</a>
              <button onClick={close} className="cursor-pointer rounded-full border border-line px-5 py-2.5 font-semibold">Close</button>
            </div>
          </div>
        </dialog>
      )}
    </section>
  )
}

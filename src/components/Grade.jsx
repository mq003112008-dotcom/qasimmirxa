import { useState } from 'react'
import { grade } from '../data.js'
import { Art, Reveal } from './ui.jsx'

const Layer = ({ src, flat }) =>
  src
    ? <img src={src} alt={flat ? 'Before grading' : 'After grading'} className="absolute inset-0 h-full w-full object-cover" />
    : <Art colors={['#ff9a5a', '#3b2a8c']} className={`absolute inset-0 h-full w-full ${flat ? 'brightness-110 contrast-50 saturate-[.2]' : 'saturate-125'}`} />

export default function Grade() {
  const [pos, setPos] = useState(50)
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <h2 className="h-display text-5xl md:text-7xl">Feel the difference</h2>
        <p className="mt-4 max-w-lg text-lg text-muted">Slide to compare raw footage with the finished colour grade.</p>
        <div className="relative mt-8 aspect-[4/5] select-none overflow-hidden rounded-3xl sm:aspect-video">
          <Layer src={grade.after} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Layer src={grade.before} flat />
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-sm text-white">Before</span>
          <span className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-sm text-white">After</span>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-bold text-black shadow-xl">↔</span>
          </div>
          <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare before and after"
            className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
        </div>
      </Reveal>
    </section>
  )
}

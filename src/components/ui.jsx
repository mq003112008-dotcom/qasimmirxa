import { useEffect, useRef, useState } from 'react'
import { contact } from '../data.js'

export const waLink = (text = contact.whatsappMessage) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

// Jab tak apni image nahi daalte, ye artwork dikhta hai
export function Art({ colors, variant = 0, className = '' }) {
  const [a, b] = colors
  return (
    <div className={`overflow-hidden ${className}`} style={{ background: `linear-gradient(140deg, ${a}, ${b})` }} aria-hidden="true">
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {variant % 3 === 0 && (
          <>
            <circle cx="130" cy="78" r="46" fill="#fff" opacity=".85" />
            <path d="M0 150 55 95l40 42 35-28 70 61v30H0Z" fill={b} />
            <path d="M0 175 70 135l55 38 40-22 35 24v25H0Z" fill="#110d2b" opacity=".75" />
          </>
        )}
        {variant % 3 === 1 && (
          <g fill="none" stroke="#fff" strokeWidth="9">
            {[18, 36, 54, 72, 90].map((r, i) => <circle key={r} cx={100 + i * 5} cy={100 - i * 4} r={r} opacity={0.9 - i * 0.16} />)}
          </g>
        )}
        {variant % 3 === 2 && (
          <>
            <rect x="42" y="42" width="78" height="78" rx="39" fill="#fff" opacity=".9" />
            <rect x="82" y="82" width="76" height="76" rx="10" fill="#110d2b" opacity=".7" />
            <path d="m106 103 32 17-32 17Z" fill="#fff" />
          </>
        )}
      </svg>
    </div>
  )
}

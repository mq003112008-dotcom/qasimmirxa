import { waLink } from './ui.jsx'

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 20.5 4.8 16A8.8 8.8 0 1 1 8 19.2Z" />
    <path d="M8.6 7.8c.3-.4.9-.4 1.1.1l.8 1.9-.8 1c.8 1.7 2 2.9 3.7 3.6l.9-1 1.9.9c.1 1.2-.9 2.2-2.2 2.1-3.4-.4-6.200-3.300-6.400-6.400 0-1 .400-1.700 1-2.200Z" fill="currentColor" stroke="none" />
  </svg>
)

// Floating button
export default function WhatsApp() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="pulse-ring fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-[#062b14] shadow-xl transition hover:scale-110">
      <WhatsAppIcon />
    </a>
  )
}

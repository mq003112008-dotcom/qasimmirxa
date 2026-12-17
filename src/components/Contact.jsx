import { contact, profile, socials } from '../data.js'
import { Reveal, waLink } from './ui.jsx'
import { WhatsAppIcon } from './WhatsApp.jsx'

const field = 'w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-ink placeholder:text-muted'

export default function Contact() {
  // Form seedha WhatsApp kholta hai, kisi backend ki zarurat nahi
  const send = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    window.open(waLink(`Hi Qasim, I am ${d.get('name')}. I need: ${d.get('service')}.\n${d.get('message')}`), '_blank', 'noopener')
  }
  const rows = [
    ['Email', contact.email, `mailto:${contact.email}`],
    ['Phone', contact.phone, `tel:${contact.phone.replace(/\s/g, '')}`],
  ]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-8 pt-20">
      <Reveal className="rounded-[2rem] border border-line bg-panel p-6 md:p-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h-display text-5xl md:text-7xl">Let's make something</h2>
            <p className="mt-4 text-lg text-muted">Tell me about your project. I usually reply within a day.</p>
            <dl className="mt-8 space-y-4">
              {rows.map(([k, v, href]) => (
                <div key={k}>
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd><a href={href} className="break-all text-xl font-semibold hover:text-accent">{v}</a></dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" className="block rounded-full border border-line px-4 py-2 transition hover:-translate-y-0.5 hover:border-accent">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <form onSubmit={send} className="space-y-3">
            <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
            <select name="service" aria-label="Service" className={field}>
              <option>Video editing</option><option>Graphic design</option><option>Motion graphics</option><option>Brand identity</option>
            </select>
            <textarea name="message" required rows="5" placeholder="About your project" aria-label="About your project" className={field} />
            <button className="w-full cursor-pointer rounded-full bg-accent py-4 font-semibold text-accent-ink transition hover:brightness-110">Send on WhatsApp</button>
          </form>
        </div>
      </Reveal>

      <div className="py-16 text-center">
        <p className="h-display text-3xl md:text-5xl">Prefer a quick chat?</p>
        <a href={waLink()} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#25d366] px-8 py-4 text-lg font-semibold text-[#062b14] transition hover:scale-105">
          <WhatsAppIcon /> Chat on WhatsApp
        </a>
      </div>
      <footer className="border-t border-line pb-20 pt-6 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}. <a href="#top" className="underline underline-offset-4">Back to top</a>
      </footer>
    </section>
  )
}

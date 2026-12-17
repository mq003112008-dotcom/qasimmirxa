
import { Reveal } from './ui.jsx'

export default function Education() {
  const education = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      course: 'Computer Applications',
      school: 'P A Inamdar University, Pune',
      year: '2026 – Present',
      current: true,
      note: 'Currently pursuing my BCA degree and building my foundation in technology, programming, and computer science.',
    },
    {
      degree: 'Higher Secondary (12th)',
      course: 'Science – PCB',
      school: 'S R K Inter College, Badshahpur, Amroha',
      year: '2025 – 2026',
      current: false,
      note: 'Completed higher secondary education with 64% marks.',
    },
    {
      degree: 'Secondary Education (10th)',
      course: 'General Education',
      school: 'S R K Inter College, Badshahpur, Amroha',
      year: '2023 – 2024',
      current: false,
      note: 'Completed secondary education with 67% marks.',
    },
  ]

  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="h-display text-5xl md:text-7xl">
        Education
      </h2>

      <ol className="mt-10 border-l-2 border-line">
        {education.map((e, i) => (
          <li
            key={e.degree}
            className="relative pb-6 pl-6 last:pb-0 md:pl-10"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[9px] top-8 h-4 w-4 rounded-full border-2 ${
                e.current
                  ? 'border-accent bg-accent'
                  : 'border-muted bg-bg'
              }`}
            />

            <Reveal delay={i * 120}>
              <article className="rounded-3xl border border-line bg-panel p-6 transition-colors hover:border-accent md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold text-muted">{e.year}</p>

                  <span
                    className={`rounded-full px-4 py-1 text-sm font-semibold ${
                      e.current
                        ? 'bg-accent text-accent-ink'
                        : 'border border-line text-teal'
                    }`}
                  >
                    {e.current ? 'Pursuing' : 'Completed'}
                  </span>
                </div>

                <h3 className="h-display mt-3 text-3xl md:text-4xl">
                  {e.degree}
                </h3>

                <p className="mt-3 text-lg font-semibold">{e.course}</p>
                <p className="text-muted">{e.school}</p>

                {e.note && (
                  <p className="mt-3 max-w-xl text-muted">{e.note}</p>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

import { GraduationCap } from 'lucide-react'
import { education } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Education" title="Academic background" index="02" />

      <div className="grid gap-6 md:grid-cols-2">
        {education.map((ed, i) => (
          <Reveal key={i} delay={i * 0.1} className="card p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{ed.school}</h3>
                  <p className="text-sm text-ink-900/60 dark:text-paper-100/60">{ed.degree}</p>
                </div>
              </div>
              <span className="font-mono text-xs text-muted-light dark:text-muted-dark whitespace-nowrap">
                {ed.period}
              </span>
            </div>

            {ed.gpa && (
              <p className="mt-4 font-mono text-sm text-accent">GPA: {ed.gpa}</p>
            )}

            {ed.coursework?.length > 0 && (
              <div className="mt-4">
                <p className="eyebrow mb-2">Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {ed.coursework.map((c, j) => (
                    <span
                      key={j}
                      className="rounded-full border border-ink-900/10 dark:border-white/10 px-3 py-1 text-xs text-ink-900/70 dark:text-paper-100/70"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {ed.achievements?.length > 0 && (
              <ul className="mt-4 space-y-1">
                {ed.achievements.map((a, j) => (
                  <li key={j} className="text-sm text-ink-900/70 dark:text-paper-100/70">
                    · {a}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

import { Award } from 'lucide-react'
import { achievements } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Achievements" title="Awards & recognition" index="07" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={i} delay={i * 0.08} className="card p-6 hover:-translate-y-1 transition-transform">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal/10 text-signal mb-4">
              <Award size={16} />
            </div>
            <h3 className="font-display font-semibold">{a.title}</h3>
            <p className="mt-1 text-sm text-ink-900/60 dark:text-paper-100/60">{a.org}</p>
            <p className="mt-3 font-mono text-xs text-muted-light dark:text-muted-dark">{a.year}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

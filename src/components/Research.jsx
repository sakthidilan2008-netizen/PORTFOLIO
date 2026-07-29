import { FileText } from 'lucide-react'
import { research } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Research() {
  return (
    <section id="research" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Research" title="Research focus" index="06" />

      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">Interests</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {research.interests.map((r) => (
              <span
                key={r}
                className="rounded-full border border-ink-900/10 dark:border-white/10 px-3 py-1 text-xs text-ink-900/70 dark:text-paper-100/70"
              >
                {r}
              </span>
            ))}
          </div>

          <p className="eyebrow mb-3">Publications</p>
          <div className="space-y-3">
            {research.publications.map((p, i) => (
              <div key={i} className="card p-4 flex items-start gap-3">
                <FileText size={16} className="mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-medium">{p.title}</p>
                  <p className="text-xs text-ink-900/50 dark:text-paper-100/50">{p.venue}</p>
                  {p.link && (
                    <a href={p.link} className="text-xs text-accent hover:underline">
                      Read paper →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="card p-6">
            <p className="eyebrow mb-2">Ongoing work</p>
            <p className="text-sm text-ink-900/70 dark:text-paper-100/70">{research.ongoing}</p>
          </div>
          <div className="card p-6">
            <p className="eyebrow mb-2">Future goals</p>
            <p className="text-sm text-ink-900/70 dark:text-paper-100/70">{research.goals}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

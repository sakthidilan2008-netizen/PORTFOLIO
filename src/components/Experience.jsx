import { experience } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Experience" title="Where I've worked" index="05" />

      <div className="relative border-l border-ink-900/10 dark:border-white/10 pl-8 space-y-10">
        {experience.map((e, i) => (
          <Reveal key={i} delay={i * 0.1} className="relative">
            <span className="absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper-50 dark:bg-ink-950" />
            <div className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold">
                  {e.role} <span className="text-ink-900/40 dark:text-paper-100/40">· {e.org}</span>
                </h3>
                <span className="font-mono text-xs text-muted-light dark:text-muted-dark">{e.period}</span>
              </div>
              <span className="mt-2 inline-block rounded-full bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-accent">
                {e.type}
              </span>
              <p className="mt-3 text-sm text-ink-900/70 dark:text-paper-100/70">{e.summary}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

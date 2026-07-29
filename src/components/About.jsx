import { about } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About" title="Who I am" index="01" />

      <div className="grid gap-14 md:grid-cols-5">
        <Reveal delay={0.1} className="md:col-span-3 space-y-6">
          <p className="text-lg leading-relaxed text-ink-900/80 dark:text-paper-100/80">
            {about.story}
          </p>
          <div className="card p-6">
            <p className="eyebrow mb-2">Mission</p>
            <p className="text-ink-900/80 dark:text-paper-100/80">{about.mission}</p>
          </div>
          <div>
            <p className="eyebrow mb-3">Fun facts</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {about.funFacts.map((f, i) => (
                <li
                  key={i}
                  className="text-sm text-ink-900/70 dark:text-paper-100/70 border-l-2 border-accent/40 pl-3"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-2">
          <p className="eyebrow mb-6">Timeline</p>
          <ol className="relative border-l border-ink-900/10 dark:border-white/10 space-y-8 pl-6">
            {about.timeline.map((item, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-accent" />
                <p className="font-mono text-xs text-accent">{item.year}</p>
                <p className="mt-1 text-sm text-ink-900/80 dark:text-paper-100/80">
                  {item.label}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

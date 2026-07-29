import { useState } from 'react'
import { ExternalLink, Github, ImageOff } from 'lucide-react'
import { projects, projectCategories } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        index="04"
        description="A few things I've built. Replace with your own projects in src/data.js."
      />

      <div className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-wide transition-colors ${
              filter === c
                ? 'bg-accent text-white'
                : 'border border-ink-900/15 dark:border-white/15 text-ink-900/60 dark:text-paper-100/60 hover:border-accent hover:text-accent'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.title + i} delay={(i % 2) * 0.1} className="card p-6 flex flex-col">
            <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-ink-900/5 dark:bg-white/5 text-muted-light dark:text-muted-dark">
              {p.image ? (
                <img src={p.image} alt={p.title} className="h-full w-full rounded-xl object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-xs font-mono">
                  <ImageOff size={20} />
                  Add project image
                </div>
              )}
            </div>

            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <span className="font-mono text-[10px] uppercase tracking-wide text-accent shrink-0 mt-1">
                {p.category}
              </span>
            </div>

            <p className="mt-2 text-sm text-ink-900/70 dark:text-paper-100/70">{p.description}</p>

            {p.features?.length > 0 && (
              <ul className="mt-3 space-y-1">
                {p.features.map((f, j) => (
                  <li key={j} className="text-xs text-ink-900/60 dark:text-paper-100/60">
                    · {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-ink-900/5 dark:bg-white/5 px-2 py-1 font-mono text-[10px] text-ink-900/70 dark:text-paper-100/70"
                >
                  {t}
                </span>
              ))}
            </div>

            {(p.challenges || p.impact) && (
              <div className="mt-4 space-y-1 text-xs text-ink-900/60 dark:text-paper-100/60">
                {p.challenges && (
                  <p>
                    <span className="text-accent font-mono">Challenge — </span>
                    {p.challenges}
                  </p>
                )}
                {p.impact && (
                  <p>
                    <span className="text-signal font-mono">Impact — </span>
                    {p.impact}
                  </p>
                )}
              </div>
            )}

            <div className="mt-5 flex gap-4 pt-4 border-t border-ink-900/10 dark:border-white/10">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-ink-900/70 dark:text-paper-100/70 hover:text-accent"
                >
                  <Github size={14} /> Code
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-ink-900/70 dark:text-paper-100/70 hover:text-accent"
                >
                  <ExternalLink size={14} /> Live demo
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

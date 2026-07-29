import { motion } from 'framer-motion'
import { skills } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Bar({ name, level, delay }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-ink-900/80 dark:text-paper-100/80">{name}</span>
        <span className="font-mono text-xs text-muted-light dark:text-muted-dark">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-ink-900/10 dark:bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-signal"
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Skills" title="Technical toolkit" index="03" />

      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([category, items], ci) => (
          <Reveal key={category} delay={ci * 0.05}>
            <p className="eyebrow mb-4">{category}</p>
            <div className="space-y-4">
              {items.map((s, i) => (
                <Bar key={s.name} name={s.name} level={s.level} delay={i * 0.1} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

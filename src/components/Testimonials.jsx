import { Quote } from 'lucide-react'
import { testimonials } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Testimonials() {
  if (!testimonials?.length) return null
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Testimonials" title="What people say" index="08" />

      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.1} className="card p-7">
            <Quote size={20} className="text-accent mb-4" />
            <p className="text-ink-900/80 dark:text-paper-100/80 leading-relaxed">"{t.quote}"</p>
            <div className="mt-5">
              <p className="font-medium text-sm">{t.name}</p>
              <p className="text-xs text-ink-900/50 dark:text-paper-100/50">{t.role}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

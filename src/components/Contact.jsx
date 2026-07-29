import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // No backend is wired up yet. Easiest options:
    // 1) Formspree: swap this handler for a POST to https://formspree.io/f/yourFormId
    // 2) EmailJS: use their SDK here
    // 3) mailto fallback below
    window.location.href = `mailto:${profile.email}?subject=Portfolio contact from ${form.name}&body=${form.message}`
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk"
        index="11"
        description="This form currently opens your email client. Wire it to Formspree or EmailJS for real submissions — see README."
      />

      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2 space-y-4">
          <a href={`mailto:${profile.email}`} className="card flex items-center gap-3 p-4 hover:border-accent/40">
            <Mail size={16} className="text-accent" />
            <span className="text-sm">{profile.email}</span>
          </a>
          <a href={`tel:${profile.phone}`} className="card flex items-center gap-3 p-4 hover:border-accent/40">
            <Phone size={16} className="text-accent" />
            <span className="text-sm">{profile.phone}</span>
          </a>
          <div className="card flex items-center gap-3 p-4">
            <MapPin size={16} className="text-accent" />
            <span className="text-sm">{profile.location}</span>
          </div>
          <div className="flex gap-3 pt-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 dark:border-white/10 hover:border-accent hover:text-accent"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 dark:border-white/10 hover:border-accent hover:text-accent"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <form onSubmit={handleSubmit} className="card p-7 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase text-muted-light dark:text-muted-dark">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-ink-900/10 dark:border-white/10 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase text-muted-light dark:text-muted-dark">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-ink-900/10 dark:border-white/10 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block font-mono text-xs uppercase text-muted-light dark:text-muted-dark">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-ink-900/10 dark:border-white/10 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-dim transition-colors"
            >
              <Send size={15} /> Send message
            </button>
            {sent && (
              <p className="text-xs text-signal font-mono">Opening your email client…</p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

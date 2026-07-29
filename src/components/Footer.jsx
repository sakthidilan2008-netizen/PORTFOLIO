import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { nav, profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-ink-900/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col gap-8">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-display text-lg font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-ink-900/50 dark:text-paper-100/50">{profile.headline}</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs uppercase tracking-wide text-ink-900/60 dark:text-paper-100/60 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex gap-3">
            <a href={`mailto:${profile.email}`} className="text-ink-900/50 dark:text-paper-100/50 hover:text-accent">
              <Mail size={16} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-ink-900/50 dark:text-paper-100/50 hover:text-accent">
              <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-ink-900/50 dark:text-paper-100/50 hover:text-accent">
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink-900/10 dark:border-white/10 pt-6">
          <p className="text-xs text-ink-900/40 dark:text-paper-100/40">
            © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 dark:border-white/10 hover:border-accent hover:text-accent"
          >
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}

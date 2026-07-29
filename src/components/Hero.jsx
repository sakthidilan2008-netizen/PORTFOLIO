import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '../data.js'

const ROLES = ['[Software Engineer]', '[Researcher]', '[Builder]']

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* signature background: research-figure grid + floating node markers */}
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <motion.div
        className="absolute right-[8%] top-[22%] h-2 w-2 rounded-full bg-signal hidden sm:block"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-[12%] bottom-[28%] h-3 w-3 rounded-full bg-accent/60 hidden sm:block"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-20 w-full grid gap-12 md:grid-cols-[1fr_auto] items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-6"
          >
            {profile.location} · Available for opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 font-mono text-lg sm:text-xl text-accent h-8"
          >
            {typed}
            <span className="animate-blink">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-ink-900/70 dark:text-paper-100/70"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-dim transition-colors"
            >
              View Projects
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 rounded-full border border-ink-900/15 dark:border-white/15 px-6 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
            >
              <Download size={15} /> Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-3 py-3 text-sm font-medium text-ink-900/70 dark:text-paper-100/70 hover:text-accent transition-colors"
            >
              <Mail size={15} /> Get in touch
            </a>
          </motion.div>
        </div>

        {profile.avatar && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto md:mx-0 shrink-0"
          >
            {/* corner-bracket frame, echoes the grid/figure motif rather than a generic circle */}
            <div className="absolute -inset-3 pointer-events-none">
              <span className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-accent" />
              <span className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-accent" />
              <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-accent" />
              <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-accent" />
            </div>
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-48 w-48 sm:h-56 sm:w-56 rounded-2xl object-cover grayscale-[15%] contrast-[1.05]"
            />
          </motion.div>
        )}
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ink-900/40 dark:text-paper-100/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  )
}

import { Download, FileText } from 'lucide-react'
import { profile } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Resume" title="Full resume" index="10" />

      <Reveal className="card flex flex-col items-center justify-center gap-4 p-16 text-center">
        <FileText size={32} className="text-accent" />
        <p className="text-sm text-ink-900/60 dark:text-paper-100/60 max-w-md">
          Drop your resume PDF into <code className="font-mono text-accent">/public/resume.pdf</code> —
          it will be downloadable from here and from the hero button automatically.
        </p>
        <a
          href={profile.resumeUrl}
          download
          className="mt-2 flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-dim transition-colors"
        >
          <Download size={15} /> Download Resume
        </a>
      </Reveal>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { blogPosts } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Blog() {
  if (!blogPosts?.length) return null
  return (
    <section id="blog" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Writing"
        title="Blog"
        index="09"
        description="Optional section — add markdown files under /content and wire up a loader (see README) to render real posts."
      />

      <div className="space-y-4">
        {blogPosts.map((post, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <a
              href={post.slug}
              className="card flex items-center justify-between gap-4 p-6 hover:border-accent/40 transition-colors group"
            >
              <div>
                <p className="font-mono text-xs text-muted-light dark:text-muted-dark mb-1">{post.date}</p>
                <h3 className="font-display font-semibold text-lg">{post.title}</h3>
                <p className="mt-1 text-sm text-ink-900/60 dark:text-paper-100/60">{post.excerpt}</p>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-ink-900/30 dark:text-paper-100/30 group-hover:text-accent transition-colors"
              />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

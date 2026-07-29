import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, index, description }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="eyebrow mb-3">
        {index} — {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="mt-4 text-ink-900/60 dark:text-paper-100/60">{description}</p>
      )}
    </Reveal>
  )
}

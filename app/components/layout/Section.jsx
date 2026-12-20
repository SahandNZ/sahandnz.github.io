import { sectionsById } from '../../data/navigation'

export default function Section({ id, children }) {
  const { title, headingId, next } = sectionsById[id]
  return (
    <section id={id} aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {next && (
        <a className="research-link" href={'#' + next}>
          {sectionsById[next].title + ' ↓'}
        </a>
      )}
      {children}
    </section>
  )
}

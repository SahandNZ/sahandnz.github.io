export default function SectionNavigation({ links, active }) {
  return (
    <div role="navigation" className="section-dots" aria-label="Page sections">
      {links.map(({ id, label }) => (
        <a
          key={id}
          href={'#' + id}
          aria-label={label}
          aria-current={active === id ? 'location' : undefined}
        >
          <span aria-hidden="true">{label}</span>
        </a>
      ))}
    </div>
  )
}

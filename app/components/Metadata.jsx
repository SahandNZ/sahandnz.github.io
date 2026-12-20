import BrandIcon from './BrandIcon'

export function IconText({ icon, size, children }) {
  return (
    <>
      <BrandIcon name={icon} size={size} />
      {children}
    </>
  )
}

export function MetadataList({ items, className }) {
  return (
    <dl className={className}>
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function DateRange({ range }) {
  // The existing employment display uses month and year even when a day is recorded.
  const display = range.replace(/\b\d{1,2} (?=[A-Z][a-z]{2} \d{4})/g, '')
  return <div className="date">{display}</div>
}

import InterfaceIcon from './InterfaceIcon'

export function ExternalLink({
  href,
  children,
  label,
  className,
  arrow = true,
}) {
  if (!href) return null
  return (
    <a
      className={className}
      aria-label={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {arrow && <InterfaceIcon name="external" />}
    </a>
  )
}

export function LabeledLinks({ links, context }) {
  return links.map(({ url, label }) => (
    <ExternalLink key={url} href={url} label={label + ' · ' + context}>
      {label}
    </ExternalLink>
  ))
}

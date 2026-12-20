import BrandIcon from './BrandIcon'
import InterfaceIcon from './InterfaceIcon'
import { socialProfiles } from '../data/social'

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

export function Social({ compact = false }) {
  return socialProfiles.map(({ name, href }) => (
    <ExternalLink
      key={name}
      href={href}
      arrow={false}
      label={compact ? name : undefined}
    >
      <BrandIcon name={name} size={20} />
      {!compact && name}
    </ExternalLink>
  ))
}

export function Footer() {
  return (
    <footer>
      <Social />
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}

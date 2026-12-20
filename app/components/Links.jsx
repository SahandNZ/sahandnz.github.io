import BrandIcon from './BrandIcon'
import { linkedin, github, huggingFace } from '../data/social'
export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M5 19 19 5M5 5H19V19" />
    </svg>
  )
}
export function External({ href, children, label }) {
  return (
    <a aria-label={label} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Arrow />
    </a>
  )
}

const profiles = [
  ['LinkedIn', linkedin],
  ['GitHub', github],
  ['Hugging Face', huggingFace],
]
export function Social({ compact = false }) {
  return profiles.map(([name, href]) => (
    <a
      key={name}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={compact ? name : undefined}
    >
      <BrandIcon name={name} size={20} />
      {!compact && name}
    </a>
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

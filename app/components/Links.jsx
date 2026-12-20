import { linkedin, github, huggingFace, base } from '../data'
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

export function Social() {
  return (
    <>
      <External href={linkedin}>LinkedIn</External>
      <External href={github}>GitHub</External>
      <External href={huggingFace}>
        <span
          className="hf"
          aria-hidden="true"
          style={{ maskImage: 'url(' + base + '/huggingface.svg)' }}
        />
        Hugging Face
      </External>
    </>
  )
}
export function Footer() {
  return (
    <footer>
      <Social />
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}

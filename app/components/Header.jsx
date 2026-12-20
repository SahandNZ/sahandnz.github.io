'use client'
import { branding } from '../assets'
import InterfaceIcon from './InterfaceIcon'
import useActiveSection from '../hooks/useActiveSection'
import { headerSections, sectionsById } from '../data/navigation'

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const current =
      root.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    root.dataset.theme = current === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {}
  }
  return (
    <button aria-label="Toggle light and dark theme" onClick={toggle}>
      <InterfaceIcon name="theme" />
    </button>
  )
}
export default function Header({ cv, children }) {
  const { active, links } = useActiveSection()
  const topSection = sectionsById[active]?.parent ?? active
  return (
    <header>
      <div className="bar">
        <a className="logo" href="#top" aria-label="Sahand Nazarzadeh, home">
          <img src={branding('favicon.svg')} width="44" height="44" alt="" />
          Sahand Nazarzadeh
        </a>
        <nav aria-label="Main">
          {headerSections.map(({ id, navigationLabel }) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={topSection === id ? 'location' : undefined}
            >
              {navigationLabel}
            </a>
          ))}
        </nav>
        <div className="header-profiles">{children}</div>
        <ThemeToggle />
        <a className="cv" href={cv} download aria-label="Download CV">
          Download CV <InterfaceIcon name="download" />
        </a>
      </div>
      <div
        role="navigation"
        className="section-dots"
        aria-label="Page sections"
      >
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
    </header>
  )
}

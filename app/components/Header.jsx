'use client'
import { branding } from '../assets'
import InterfaceIcon from './InterfaceIcon'
import ThemeToggle from './ThemeToggle'
import { shortName } from '../data/profile'
import useActiveSection from '../hooks/useActiveSection'
import { headerSections, sectionsById } from '../data/navigation'

export default function Header({ cv, children }) {
  const { active, links } = useActiveSection()
  const topSection = sectionsById[active]?.parent ?? active
  return (
    <header>
      <div className="bar">
        <a className="logo" href="#top" aria-label={shortName + ', home'}>
          <img src={branding('favicon.svg')} width="44" height="44" alt="" />
          {shortName}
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

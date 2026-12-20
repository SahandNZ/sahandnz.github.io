'use client'
import { branding } from '../../assets'
import InterfaceIcon from '../ui/InterfaceIcon'
import ThemeToggle from './ThemeToggle'
import SectionNavigation from './SectionNavigation'
import { shortName } from '../../data/profile'
import useActiveSection from '../../hooks/useActiveSection'
import { headerSections, sectionsById } from '../../data/navigation'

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
      <SectionNavigation links={links} active={active} />
    </header>
  )
}

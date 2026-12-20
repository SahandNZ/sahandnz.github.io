import { skills } from '../../data/skills'
import BrandIcon from '../ui/BrandIcon'
import TechnologyList from '../shared/TechnologyList'
import Section from '../layout/Section'

export function Skills() {
  return (
    <Section id="skills">
      {skills.map(({ label, items }) => (
        <article key={label}>
          <h3>
            <BrandIcon name={label} size={20} />
            {label}
          </h3>
          <TechnologyList items={items} className="skill-list" />
        </article>
      ))}
    </Section>
  )
}

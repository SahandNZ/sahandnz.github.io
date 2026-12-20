import { skills } from '../data/skills'
import BrandIcon from './BrandIcon'
import TechnologyList from './TechnologyList'
import Section from './Section'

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

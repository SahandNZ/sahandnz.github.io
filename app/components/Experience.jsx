import { jobs } from '../data/experience'
import BrandIcon from './BrandIcon'
import TechnologyList from './TechnologyList'
import { DateRange } from './Metadata'
import { ExternalLink } from './Links'
import Section from './Section'

export function Experience() {
  return (
    <Section id="experience">
      {jobs.map((job) => (
        <ExperienceEntry key={job.id} job={job} />
      ))}
    </Section>
  )
}

function ExperienceEntry({ job }) {
  const {
    date,
    company,
    companyDescription,
    showLogo = true,
    website,
    title,
    location,
    employmentType,
    arrangement,
    achievements,
    stack,
  } = job
  return (
    <article>
      <div className="meta">
        <DateRange range={date} />
        <TechnologyList items={stack} />
      </div>
      <div>
        <div className="company-header">
          <h3>
            {showLogo && <BrandIcon name={company} size={26} />}
            {website ? (
              <ExternalLink href={website}>{company}</ExternalLink>
            ) : (
              company
            )}
          </h3>
          <p className="company-description">{companyDescription}</p>
        </div>
        <b>{title}</b>
        <p className="employment-context">
          {[employmentType, arrangement, location].filter(Boolean).join(' · ')}
        </p>
        <AchievementList items={achievements} />
      </div>
    </article>
  )
}

function AchievementList({ items }) {
  return (
    <ul className="achievements">
      {items.map((achievement) => (
        <li
          key={
            typeof achievement === 'string'
              ? achievement
              : achievement.map(({ text }) => text).join('')
          }
        >
          {typeof achievement === 'string'
            ? achievement
            : achievement.map(({ text, emphasis }, index) =>
                emphasis ? <strong key={index}>{text}</strong> : text,
              )}
        </li>
      ))}
    </ul>
  )
}

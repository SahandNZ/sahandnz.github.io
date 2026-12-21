import { jobs } from '../../data/experience'
import BrandIcon from '../ui/BrandIcon'
import TechnologyList from '../shared/TechnologyList'
import { DateRange } from '../ui/Metadata'
import { ExternalLink } from '../ui/Links'
import Section from '../layout/Section'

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
    linkedin,
    title,
    location,
    employmentType,
    arrangement,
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
            {linkedin && (
              <ExternalLink
                href={linkedin}
                label={`${company} on LinkedIn`}
                arrow={false}
                className="company-profile-link"
              >
                <BrandIcon name="LinkedIn Monochrome" size={20} />
              </ExternalLink>
            )}
          </h3>
          <p className="company-description">{companyDescription}</p>
        </div>
        <b>{title}</b>
        <p className="employment-context">
          {[employmentType, arrangement, location].filter(Boolean).join(' · ')}
        </p>
        <ExperienceContent job={job} />
      </div>
    </article>
  )
}

function ExperienceContent({ job: { summary, achievements, achievementGroups } }) {
  return (
    <>
      {summary && <p className="employment-summary">{summary}</p>}
      {achievements && <AchievementList items={achievements} />}
      {achievementGroups?.map((group) => (
        <ExperienceSubsection key={group.title} section={group} />
      ))}
    </>
  )
}

function ExperienceSubsection({ section: { title, items } }) {
  return (
    <div className="achievement-group">
      <h4>{title}</h4>
      <AchievementList items={items} />
    </div>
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

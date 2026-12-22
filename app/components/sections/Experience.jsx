import { jobs, positionPeriod } from '../../data/experience'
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
    positions,
  } = job
  const tenure =
    positions && positionPeriod(positions.at(-1).start, positions[0].end)
  return (
    <article>
      <div className="meta">
        {tenure ? (
          <div className="date company-tenure">
            {tenure.range} · <span>{tenure.duration}</span>
          </div>
        ) : (
          <>
            <DateRange range={date} />
            <TechnologyList items={stack} />
          </>
        )}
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
        {!positions && <b>{title}</b>}
        <p className="employment-context">
          {[employmentType, arrangement, location].filter(Boolean).join(' · ')}
        </p>
        {positions ? (
          <ol className="position-list" aria-label={company + ' positions'}>
            {positions.map((position) => (
              <Position key={position.start} position={position} />
            ))}
          </ol>
        ) : (
          <ExperienceContent job={job} />
        )}
      </div>
    </article>
  )
}

function Position({ position }) {
  const { range, duration } = positionPeriod(position.start, position.end)
  return (
    <li className="position">
      <h4>{position.title}</h4>
      <p className="employment-context">
        {range} · {duration}
      </p>
      <ExperienceContent job={position} heading="h5" />
      <TechnologyList
        items={position.stack}
        className="position-stack"
        label={position.title + ' technologies'}
      />
    </li>
  )
}

function ExperienceContent({
  job: { introduction, sections },
  heading = 'h4',
}) {
  return (
    <>
      <p className="employment-summary">{introduction}</p>
      {sections.map((group) => (
        <ExperienceSubsection
          key={group.title}
          section={group}
          heading={heading}
        />
      ))}
    </>
  )
}

function ExperienceSubsection({
  section: { title, bullets },
  heading: Heading,
}) {
  return (
    <div className="achievement-group">
      <Heading>{title}</Heading>
      <AchievementList items={bullets} />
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

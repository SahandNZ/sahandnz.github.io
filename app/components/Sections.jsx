import { images, portrait } from '../assets'
import BrandIcon from './BrandIcon'
import TechnologyList from './TechnologyList'
import { jobs } from '../data/experience'
import { stats, name, role, location, intro } from '../data/profile'
import { skills } from '../data/skills'
import { independent, eosensing } from '../data/projects'
import { linkedin, github } from '../data/social'
import { Social, ExternalLink } from './Links'
import InterfaceIcon from './InterfaceIcon'

export function Hero() {
  return (
    <section id="intro" aria-labelledby="name">
      <div className="hero">
        <div>
          <small>Open to work</small>
          <h1 id="name">
            Sahand <br />
            Nazarzadeh Dinar
          </h1>
          <h2>{role}</h2>
          <p>{intro}</p>
          <div className="social">
            <Social />
          </div>
          <aside>
            {location} · {github.slice(8)} · {linkedin.slice(12)}
          </aside>
        </div>
        <figure>
          <img
            src={portrait}
            srcSet={`${images}profile/headshot-320.webp 320w, ${portrait} 1254w`}
            sizes="(max-width: 740px) 130px, (max-width: 1244px) 30vw, 370px"
            width="1254"
            height="1254"
            fetchPriority="high"
            alt={name}
          />
          <figcaption>{location}</figcaption>
        </figure>
      </div>
      <dl className="stats">
        {stats.map(({ value, unit, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {value}
              <span>{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function employmentPeriod(range) {
  return range.replace(/\b\d{1,2} (?=[A-Z][a-z]{2} \d{4})/g, '')
}

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {jobs.map(
        ({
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
        }) => (
          <article key={company}>
            <div className="meta">
              <div className="date">{employmentPeriod(date)}</div>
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
                {[employmentType, arrangement, location]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              <ul className="achievements">
                {achievements.map((achievement) => (
                  <li key={achievement}>
                    {achievement
                      .split('**')
                      .map((part, index) =>
                        index % 2 ? <strong key={index}>{part}</strong> : part,
                      )}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ),
      )}
    </section>
  )
}

function ProjectCard({ name, domain, slug, description, technical }) {
  const image = images + 'projects/' + slug
  return (
    <ExternalLink className="card" href={'https://' + domain} arrow={false}>
      <img
        loading="lazy"
        decoding="async"
        width="1280"
        height="800"
        src={image + '.jpg'}
        srcSet={`${image}.webp 800w, ${image}.jpg 1280w`}
        sizes="(max-width: 740px) 90vw, (max-width: 1244px) 44vw, 548px"
        alt={name + ' homepage'}
      />
      <div>
        <h4>
          <BrandIcon name={name} size={26} />
          {name}
          <InterfaceIcon name="external" />
        </h4>
        <p>{description}</p>
        {technical && (
          <div className="project-technical">
            {technical.context && (
              <p className="project-context">{technical.context}</p>
            )}
            <h5>My contributions</h5>
            <p>{technical.contribution}</p>
            <TechnologyList
              items={technical.tags}
              className="project-tags"
              label="Technologies"
              size={16}
            />
          </div>
        )}
      </div>
    </ExternalLink>
  )
}
function ProjectCollection({ title, items, period }) {
  return (
    <div className="collection">
      <div className="category">
        <h3>
          <BrandIcon name={title} size={23} />
          {title}
        </h3>
        {period && <div className="date">{employmentPeriod(period)}</div>}
      </div>
      <div className="cards">
        {items.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  )
}
export function Projects() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      <a className="research-link" href="#research">
        Software &amp; Research ↓
      </a>
      <ProjectCollection
        title="Independent &amp; Open Source"
        items={independent}
      />
      <ProjectCollection
        title="Eosensing"
        items={eosensing}
        period={jobs.find((job) => job.id === 'eosensing').date}
      />
    </section>
  )
}
export function Skills() {
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      <a className="research-link" href="#education">
        Education &amp; Credentials ↓
      </a>
      {skills.map(({ label, items }) => (
        <article key={label}>
          <h3>
            <BrandIcon name={label} size={20} />
            {label}
          </h3>
          <TechnologyList items={items} className="skill-list" />
        </article>
      ))}
    </section>
  )
}

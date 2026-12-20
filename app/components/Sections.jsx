import BrandIcon from './BrandIcon'
import {
  base,
  jobs,
  stats,
  skills,
  independent,
  eosensing,
  name,
  role,
  location,
  intro,
  linkedin,
  github,
} from '../data'
import { Social, External, Arrow } from './Links'

export function Hero() {
  return (
    <section id="intro" aria-labelledby="name">
      <div className="hero">
        <div>
          <small>Open to work</small>
          <h1 id="name">
            Sahand <br />
            Nazarzadeh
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
            src={base + '/headshot.webp'}
            srcSet={
              base + '/headshot-320.webp 320w, ' + base + '/headshot.webp 1254w'
            }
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
        {stats.map(([n, u, t]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>
              {n}
              <span>{u}</span>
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
      {jobs.map(([date, company, title, text, stack]) => (
        <article key={company}>
          <div className="meta">
            <div className="date">{employmentPeriod(date)}</div>
            <ul>
              {stack.split(' · ').map((skill) => (
                <li key={skill}>
                  <BrandIcon name={skill} />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>
              <BrandIcon name={company} size={26} />
              {company === 'ChatYar' ? (
                <External href="https://chatyar.ir">{company}</External>
              ) : (
                company
              )}
            </h3>
            <b>{title}</b>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

function ProjectCard({ name, domain, description }) {
  return (
    <a
      className="card"
      href={'https://' + domain}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        loading="lazy"
        decoding="async"
        width="1280"
        height="800"
        src={base + '/shots/' + domain + '.jpg'}
        srcSet={
          base +
          '/shots/' +
          domain +
          '.webp 800w, ' +
          base +
          '/shots/' +
          domain +
          '.jpg 1280w'
        }
        sizes="(max-width: 740px) 90vw, (max-width: 1244px) 44vw, 548px"
        alt={name + ' homepage'}
      />
      <div>
        <h4>
          <BrandIcon name={name} size={26} />
          {name}
          <Arrow />
        </h4>
        <p>{description}</p>
      </div>
    </a>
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
        {items.map(([name, domain, description]) => (
          <ProjectCard key={domain} {...{ name, domain, description }} />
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
        Open Source &amp; Research ↓
      </a>
      <ProjectCollection
        title="Independent &amp; Open Source"
        items={independent}
      />
      <ProjectCollection
        title="Eosensing"
        items={eosensing}
        period={jobs[0][0]}
      />
    </section>
  )
}
export function Skills() {
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      {skills.map(([label, value]) => (
        <article key={label}>
          <h3>
            <BrandIcon name={label} size={20} />
            {label}
          </h3>
          {label === 'Education' ? (
            <div>{value}</div>
          ) : (
            <ul className="skill-list">
              {value.split(', ').map((skill) => (
                <li key={skill}>
                  <BrandIcon name={skill} />
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  )
}

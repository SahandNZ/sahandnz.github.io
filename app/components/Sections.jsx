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
    <>
      <section className="hero" aria-labelledby="name">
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
          <figcaption>
            {location} <span>63°26′ N &nbsp; 10°24′ E</span>
          </figcaption>
        </figure>
      </section>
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
    </>
  )
}

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {jobs.map(([date, company, title, text, stack]) => (
        <article key={company}>
          <div className="meta">
            <div className="date">{date}</div>
            <ul>
              {stack.split(' · ').map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>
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
        <h3>{title}</h3>
        {period && <div className="date">{period}</div>}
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
const skillIcons = {
  Backend: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  'Cloud & DevOps': 'M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8Z',
  'Platform & Infrastructure':
    'M9 2h6v6H9zM12 8v5M5 16v-3h14v3M2 16h6v6H2zM16 16h6v6h-6z',
  Databases:
    'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  'Object Storage': 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  Education: 'M1 9l11-6 11 6-11 6zM5 11v6q7 6 14 0v-6M23 9v8',
}
export function Skills() {
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      {skills.map(([label, value]) => (
        <article key={label}>
          <h3>
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            >
              <path d={skillIcons[label]} />
            </svg>
            {label}
          </h3>
          <div>{value}</div>
        </article>
      ))}
    </section>
  )
}

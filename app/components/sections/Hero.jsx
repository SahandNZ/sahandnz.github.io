import { portraitSmall, portrait } from '../../assets'
import {
  stats,
  name,
  givenName,
  familyName,
  role,
  location,
  intro,
} from '../../data/profile'
import { linkedin, github } from '../../data/social'
import SocialLinks from '../shared/SocialLinks'

export function Hero() {
  return (
    <section id="intro" aria-labelledby="name">
      <div className="hero">
        <div>
          <small>Open to work</small>
          <h1 id="name">
            {givenName + ' '}
            <br />
            {familyName}
          </h1>
          <h2>{role}</h2>
          <p>{intro}</p>
          <div className="social">
            <SocialLinks />
          </div>
          <aside>
            {location} · {github.slice(8)} · {linkedin.slice(12)}
          </aside>
        </div>
        <figure>
          <img
            src={portrait}
            srcSet={`${portraitSmall} 320w, ${portrait} 1254w`}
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

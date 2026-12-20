import BrandIcon from './BrandIcon'
import { research } from '../data'
import { External } from './Links'

export function ResearchCard({ entry }) {
  const { title, category, platform, url, description, tags, details } = entry
  const action = entry.cta ?? `View on ${platform}`
  return (
    <article className="research-card">
      <div>
        <div className="kind">
          <BrandIcon name={category} size={18} />
          {category}
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        {tags?.length > 0 && (
          <ul aria-label="Topics">
            {tags.map((tag) => (
              <li key={tag}>
                <BrandIcon name={tag} size={16} />
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        {details?.length > 0 && (
          <dl>
            {details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {entry.upstream && (
          <p className="upstream">
            Forked from{' '}
            <External href={entry.upstream}>
              {entry.upstream.split('/').slice(-2).join('/')}
            </External>
          </p>
        )}
        <External href={url} label={action + ' — ' + title}>
          <BrandIcon name={platform} size={20} />
          {action}
        </External>
      </div>
    </article>
  )
}
export function Research() {
  return (
    <section id="research" aria-labelledby="research-title">
      <h2 id="research-title">Open Source &amp; Research</h2>
      <p>
        Public datasets, research experiments, and open-source contributions.
      </p>
      <div className="research-grid">
        {research.map((entry) => (
          <ResearchCard key={entry.url} entry={entry} />
        ))}
      </div>
    </section>
  )
}

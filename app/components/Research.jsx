import BrandIcon from './BrandIcon'
import { research } from '../data'
import { External } from './Links'

export function ResearchCard({ entry }) {
  const { title, category, platform, url, description, tags, details } = entry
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
        <External href={url} label={'View on ' + platform + ' — ' + title}>
          <BrandIcon name={platform} size={20} />
          View on {platform}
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

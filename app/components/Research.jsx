import { research } from '../data'
import { External } from './Links'

const icons = {
  Dataset:
    'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  Model: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  Research: 'M8 3h8M10 3v7l-6 10h16l-6-10V3M8 14h8',
  Code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
}

export function ResearchCard({ entry }) {
  const { title, category, platform, url, description, tags, details } = entry
  return (
    <article className="research-card">
      <div>
        <div className="kind">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={icons[category] ?? icons.Code} />
          </svg>
          {category}
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        {tags?.length > 0 && (
          <ul aria-label="Topics">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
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

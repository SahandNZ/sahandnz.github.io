import BrandIcon from './BrandIcon'
import TechnologyList from './TechnologyList'
import { research } from '../data/research'
import { ExternalLink, LabeledLinks } from './Links'

export function ResearchCard({ entry }) {
  const {
    title,
    category,
    platform,
    publisher,
    url,
    description,
    tags,
    details,
  } = entry
  const action = entry.cta ?? 'View Dataset'
  return (
    <article
      className={
        entry.layoutVariant === 'wide'
          ? 'research-card research-card-wide'
          : 'research-card'
      }
    >
      <div className="kind">
        <BrandIcon name={platform} size={18} />
        <span>
          {platform} · {category}
        </span>
        {entry.startYear && (
          <time className="research-year" dateTime={String(entry.startYear)}>
            {entry.startYear}
          </time>
        )}
      </div>
      <div className="research-content">
        <div className="research-heading">
          <h3>{title}</h3>
          {publisher && <p className="research-publisher">{publisher}</p>}
        </div>
        <p className="research-description">{description}</p>
        {entry.contribution && (
          <p className="research-description">
            <strong>Research contributions:</strong> {entry.contribution}
          </p>
        )}
        {tags?.length > 0 && (
          <TechnologyList
            items={tags}
            className="research-tags"
            label="Topics"
            size={16}
          />
        )}
      </div>
      {(details?.length > 0 || entry.upstream) && (
        <div className="research-metadata">
          {details?.length > 0 && (
            <dl>
              {details.map(({ label, value }) => (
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
              <ExternalLink href={entry.upstream} arrow={false}>
                {entry.upstreamName}
              </ExternalLink>
            </p>
          )}
        </div>
      )}
      <div className="research-action">
        <ExternalLink href={url} label={action + ' · ' + title}>
          {action}
        </ExternalLink>
        {entry.links && <LabeledLinks links={entry.links} context={title} />}
      </div>
    </article>
  )
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title">
      <h2 id="research-title">Software &amp; Research</h2>
      <p>Python packages, public datasets, and research software.</p>
      <div className="research-grid">
        {research.map((entry) => (
          <ResearchCard key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  )
}

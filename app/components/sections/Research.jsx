import Section from '../layout/Section'
import BrandIcon from '../ui/BrandIcon'
import TechnologyList from '../shared/TechnologyList'
import Card from '../ui/Card'
import { MetadataList } from '../ui/Metadata'
import { research } from '../../data/research'
import { ExternalLink, LabeledLinks } from '../ui/Links'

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
    <Card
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
        <ResearchMetadata details={details} entry={entry} />
      )}
      <div className="research-action">
        <ExternalLink href={url} label={action + ' · ' + title}>
          {action}
        </ExternalLink>
        {entry.links && <LabeledLinks links={entry.links} context={title} />}
      </div>
    </Card>
  )
}

export function Research() {
  return (
    <Section id="research">
      <p>Python packages, public datasets, and research software.</p>
      <div className="research-grid">
        {research.map((entry) => (
          <ResearchCard key={entry.id} entry={entry} />
        ))}
      </div>
    </Section>
  )
}

function ResearchMetadata({ details, entry }) {
  return (
    <div className="research-metadata">
      {details?.length > 0 && <MetadataList items={details} />}
      {entry.upstream && (
        <p className="upstream">
          Forked from{' '}
          <ExternalLink href={entry.upstream} arrow={false}>
            {entry.upstreamName}
          </ExternalLink>
        </p>
      )}
    </div>
  )
}

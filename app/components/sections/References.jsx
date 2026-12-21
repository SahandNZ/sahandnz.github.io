import Section from '../layout/Section'
import { references } from '../../data/references'
import BrandIcon from '../ui/BrandIcon'
import Card from '../ui/Card'
import { IconText } from '../ui/Metadata'
import { ExternalLink } from '../ui/Links'

const referenceLinkTypes = [
  { key: 'linkedin', label: 'LinkedIn', icon: 'LinkedIn Monochrome' },
  { key: 'profile', label: 'Profile', icon: 'Website' },
  { key: 'scholar', label: 'Google Scholar', icon: 'Education' },
]

export function References() {
  return (
    <Section id="references">
      <div className="references-grid">
        {references.map((reference) => (
          <ReferenceCard key={reference.id} reference={reference} />
        ))}
      </div>
      <p className="reference-contact">
        Contact details available upon request.
      </p>
    </Section>
  )
}

function ReferenceCard({ reference }) {
  return (
    <Card className="reference-card">
      <div className="reference-header">
        <h3>{reference.name}</h3>
        <p className="reference-relationship">
          {reference.relationship} · {reference.company}
        </p>
      </div>
      <div className="reference-details">
        <ReferenceDetail icon="Professional Role">
          {reference.professionalRole}
        </ReferenceDetail>
        {reference.academic?.kind === 'affiliation' && (
          <ReferenceDetail icon="University">
            {reference.academic.title}
          </ReferenceDetail>
        )}
        <ReferenceDetail icon="Location">{reference.location}</ReferenceDetail>
      </div>
      <ReferenceFooter name={reference.name} links={reference.links} />
    </Card>
  )
}

function ReferenceDetail({ icon, children }) {
  if (!children) return null
  return (
    <div className="reference-row">
      <IconText icon={icon} size={16}>
        <div>{children}</div>
      </IconText>
    </div>
  )
}

function ReferenceFooter({ name, links = {} }) {
  const availableLinks = referenceLinkTypes.filter(({ key }) => links[key])
  if (availableLinks.length === 0) return null
  return (
    <div className="reference-links">
      {availableLinks.map((type) => (
        <ReferenceLink
          key={type.key}
          name={name}
          type={type}
          href={links[type.key]}
        />
      ))}
    </div>
  )
}

function ReferenceLink({ name, type, href }) {
  const label =
    type.key === 'profile' ? 'Academic profile' : `${type.label} profile`
  return (
    <ExternalLink href={href} arrow={false} label={`${label} of ${name}`}>
      <BrandIcon name={type.icon} size={16} />
      {type.label}
    </ExternalLink>
  )
}

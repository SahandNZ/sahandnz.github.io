import { references } from '../data'
import BrandIcon from './BrandIcon'
import { External } from './Links'

export function References() {
  return (
    <section id="references">
      <h2>References</h2>
      <div className="references-grid">
        {references.map((reference) => (
          <ReferenceCard key={reference.name} reference={reference} />
        ))}
      </div>
    </section>
  )
}

function ReferenceCard({ reference }) {
  return (
    <article className="reference-card">
      <div className="reference-details">
        <h3>{reference.name}</h3>
        <p className="reference-relationship">{reference.relationship}</p>
        <p className="reference-row">
          <BrandIcon name="Organization" />
          {reference.position}
          {reference.organization !== reference.company &&
            ` · ${reference.organization}`}
        </p>
        {reference.relationshipRole && (
          <p className="reference-row">
            <BrandIcon name="Organization" />
            {reference.relationshipRole}
          </p>
        )}
        {reference.academicPosition && (
          <>
            <p className="reference-row">
              <BrandIcon name="University" />
              {reference.academicPosition} · {reference.university}
            </p>
            <p className="reference-department">{reference.department}</p>
          </>
        )}
        {reference.location && (
          <p className="reference-row">
            <BrandIcon name="Location" />
            {reference.location}
          </p>
        )}
        {reference.companyDescription && (
          <p className="reference-context">{reference.companyDescription}</p>
        )}
        {reference.relationshipContext && (
          <p className="reference-context">{reference.relationshipContext}</p>
        )}
      </div>
      <div className="reference-footer">
        <p className="reference-contact reference-row">
          <BrandIcon name="Email" />
          Contact details available upon request.
        </p>
        <div className="reference-links">
          {reference.companyWebsite ? (
            <External
              href={reference.companyWebsite}
              label={`${reference.company} · ${reference.name}`}
            >
              <BrandIcon name="Organization" size={16} />
              {reference.company}
            </External>
          ) : (
            <span className="reference-company">
              <BrandIcon name="Organization" size={16} />
              {reference.company}
            </span>
          )}
          {reference.profile && (
            <External
              href={reference.profile}
              label={`Official profile · ${reference.name}`}
            >
              <BrandIcon name="University" size={16} />
              Official profile
            </External>
          )}
          {reference.website && (
            <External
              href={reference.website}
              label={`Personal website · ${reference.name}`}
            >
              <BrandIcon name="Website" size={16} />
              Personal website
            </External>
          )}
          {[
            ['LinkedIn', reference.linkedin, 'LinkedIn Monochrome'],
            ['Academic website', reference.academicWebsite, 'Website'],
            ['ResearchGate', reference.researchGate, 'ResearchGate'],
            ['ORCID', reference.orcid, 'ORCID'],
          ]
            .filter(([, href]) => href)
            .map(([label, href, icon]) => (
              <External
                key={label}
                href={href}
                label={`${label} · ${reference.name}`}
              >
                <BrandIcon name={icon} size={16} />
                {label}
              </External>
            ))}
        </div>
      </div>
    </article>
  )
}

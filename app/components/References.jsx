import { references } from '../data'
import BrandIcon from './BrandIcon'
import { External } from './Links'

export function References() {
  return (
    <section id="references">
      <h2>References</h2>
      <div className="references-grid">
        {references.map((reference) => (
          <article className="reference-card" key={reference.name}>
            <div className="reference-details">
              <h3>{reference.name}</h3>
              <p className="reference-relationship">{reference.relationship}</p>
              <p className="reference-row">
                <BrandIcon name="Organization" />
                {reference.position}
                {reference.organization !== reference.company &&
                  ` · ${reference.organization}`}
              </p>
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
                <p className="reference-context">
                  {reference.companyDescription}
                </p>
              )}
              {reference.relationshipContext && (
                <p className="reference-context">
                  {reference.relationshipContext}
                </p>
              )}
            </div>
            <div className="reference-footer">
              <p className="reference-contact reference-row">
                <BrandIcon name="Email" />
                Contact details available upon request.
              </p>
              <div className="reference-links">
                <External
                  href={reference.companyWebsite}
                  label={`${reference.company} · ${reference.name}`}
                >
                  <BrandIcon name="Organization" size={16} />
                  {reference.company}
                </External>
                {reference.profile && (
                  <External
                    href={reference.profile}
                    label={`Official profile · ${reference.name}`}
                  >
                    Official profile
                  </External>
                )}
                {reference.website && (
                  <External
                    href={reference.website}
                    label={`Personal website · ${reference.name}`}
                  >
                    Personal website
                  </External>
                )}
                {reference.linkedin && (
                  <External
                    href={reference.linkedin}
                    label={`LinkedIn · ${reference.name}`}
                  >
                    <BrandIcon name="LinkedIn Monochrome" size={16} />
                    LinkedIn
                  </External>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

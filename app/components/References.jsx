import { references } from '../data'
import BrandIcon from './BrandIcon'
import { External } from './Links'

export function References() {
  return (
    <section id="references">
      <h2>References</h2>
      {references.map((reference) => (
        <article className="reference-card" key={reference.profile}>
          <div className="reference-details">
            <h3>{reference.name}</h3>
            <p className="reference-relationship">{reference.relationship}</p>
            <p className="reference-row">
              <BrandIcon name="Organization" />
              {reference.position} · {reference.organization}
            </p>
            <p className="reference-row">
              <BrandIcon name="University" />
              {reference.academicPosition} · {reference.university}
            </p>
            <p className="reference-department">{reference.department}</p>
            <p className="reference-row">
              <BrandIcon name="Location" />
              {reference.location}
            </p>
          </div>
          <div>
            <p className="reference-contact">
              Contact details available upon request.
            </p>
            <div className="reference-links">
              <External href={reference.companyWebsite} label={`EOSensing — ${reference.name}`}>
                EOSensing
              </External>
              <External
                href={reference.profile}
                label={`Official profile — ${reference.name}`}
              >
                Official profile
              </External>
              <External
                href={reference.website}
                label={`Personal website — ${reference.name}`}
              >
                Personal website
              </External>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

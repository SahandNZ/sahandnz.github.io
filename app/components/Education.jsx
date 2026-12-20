import { education, languages } from '../data/education'
import { courses } from '../data/certifications'
import BrandIcon from './BrandIcon'
import { External } from './Links'

export function Education() {
  return (
    <section id="education">
      <h2>Education &amp; Credentials</h2>
      <a className="research-link" href="#references">
        References ↓
      </a>
      <div className="education-grid">
        <div>
          <div className="education-group">
            <h3>
              <BrandIcon name="Education" size={20} /> Education
            </h3>
            <h4 className="education-identity">
              <BrandIcon name="University" size={19} />
              {education.institution}
            </h4>
            <p>{education.degree}</p>
            <p className="education-meta">
              {education.period} · {education.location}
            </p>
            <p>{education.activity}</p>
          </div>
          <div className="education-group">
            <h3>
              <BrandIcon name="Languages" size={20} />
              Languages
            </h3>
            <dl className="language-list">
              {languages.map(({ language, level }) => (
                <div key={language}>
                  <dt>{language}</dt>
                  <dd>{level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="education-group">
          <h3>
            <BrandIcon name="Courses & Certifications" size={20} />
            Courses &amp; Certifications
          </h3>
          {courses.map((course) => (
            <div className="course" key={course.title}>
              <h4>{course.title}</h4>
              <p className="education-identity">
                {course.providerIcons?.map((icon) => (
                  <BrandIcon key={icon} name={icon} size={17} />
                ))}
                {course.provider}
              </p>
              <p className="education-meta">
                {[course.scope, course.date].filter(Boolean).join(' · ')}
              </p>
              <div className="credential-links">
                {course.credentialUrl && (
                  <External
                    href={course.credentialUrl}
                    label={`View Certificate · ${course.title}`}
                  >
                    View Certificate
                  </External>
                )}
                {course.credentialLinks?.map(({ url, label }) => (
                  <External
                    key={url}
                    href={url}
                    label={`${label} · ${course.title}`}
                  >
                    {label}
                  </External>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

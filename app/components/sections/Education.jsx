import Section from '../layout/Section'
import { education, languages } from '../../data/education'
import { courses } from '../../data/certifications'
import BrandIcon from '../ui/BrandIcon'
import { IconText, MetadataList } from '../ui/Metadata'
import { ExternalLink, LabeledLinks } from '../ui/Links'

export function Education() {
  return (
    <Section id="education">
      <div className="education-grid">
        <div>
          <div className="education-group">
            <h3>
              <IconText icon="Education" size={20}>
                {' '}
                Education
              </IconText>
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
              <IconText icon="Languages" size={20}>
                Languages
              </IconText>
            </h3>
            <MetadataList className="language-list" items={languages} />
          </div>
        </div>
        <div className="education-group">
          <h3>
            <IconText icon="Courses & Certifications" size={20}>
              Courses &amp; Certifications
            </IconText>
          </h3>
          {courses.map((course) => (
            <CertificationEntry key={course.title} course={course} />
          ))}
        </div>
      </div>
    </Section>
  )
}

function CertificationEntry({ course }) {
  return (
    <div className="course">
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
          <ExternalLink
            href={course.credentialUrl}
            label={`View Certificate · ${course.title}`}
          >
            View Certificate
          </ExternalLink>
        )}
        {course.credentialLinks && (
          <LabeledLinks links={course.credentialLinks} context={course.title} />
        )}
      </div>
    </div>
  )
}

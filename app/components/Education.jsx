import { education, courses, languages } from '../data'
import BrandIcon from './BrandIcon'

export function Education() {
  return (
    <section id="education">
      <h2>Education &amp; Credentials</h2>
      <div className="education-grid">
        <div>
          <div className="education-group">
            <h3>
              <BrandIcon name="Education" size={20} /> Education
            </h3>
            <h4>{education.institution}</h4>
            <p>{education.degree}</p>
            <p className="education-meta">
              {education.period} · {education.location}
            </p>
            <p>{education.activity}</p>
          </div>
          <div className="education-group">
            <h3>Languages</h3>
            <dl className="language-list">
              {languages.map(([language, level]) => (
                <div key={language}>
                  <dt>{language}</dt>
                  <dd>{level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="education-group">
          <h3>Courses &amp; Certifications</h3>
          {courses.map((course) => (
            <div className="course" key={course.title}>
              <h4>{course.title}</h4>
              <p>{course.provider}</p>
              <p className="education-meta">
                {[course.scope, course.date].filter(Boolean).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

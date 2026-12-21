import { projectImage } from '../../assets'
import { jobs } from '../../data/experience'
import { projectCollections } from '../../data/projects'
import BrandIcon from '../ui/BrandIcon'
import TechnologyList from '../shared/TechnologyList'
import Card from '../ui/Card'
import { DateRange } from '../ui/Metadata'
import InterfaceIcon from '../ui/InterfaceIcon'
import Section from '../layout/Section'

function ProjectCard({ name, domain, slug, subtitle, description, technical }) {
  return (
    <Card className="card" href={'https://' + domain}>
      <ProjectMedia name={name} slug={slug} />
      <div>
        <h4>
          <BrandIcon name={name} size={26} />
          {name}
          <InterfaceIcon name="external" />
        </h4>
        {subtitle && (
          <p>
            <strong>{subtitle}</strong>
          </p>
        )}
        <p>{description}</p>
        {technical && <ProjectTechnicalDetails technical={technical} />}
      </div>
    </Card>
  )
}
function ProjectMedia({ name, slug }) {
  return (
    <img
      loading="lazy"
      decoding="async"
      width="1280"
      height="800"
      {...projectImage(slug)}
      sizes="(max-width: 740px) 90vw, (max-width: 1244px) 44vw, 548px"
      alt={name + ' homepage'}
    />
  )
}

function ProjectTechnicalDetails({ technical }) {
  return (
    <div className="project-technical">
      {technical.context && (
        <p className="project-context">{technical.context}</p>
      )}
      <h5>My contributions</h5>
      <p>{technical.contribution}</p>
      <TechnologyList
        items={technical.tags}
        className="project-tags"
        label="Technologies"
        size={16}
      />
    </div>
  )
}

function ProjectCollection({ title, items, period }) {
  return (
    <div className="collection">
      <div className="category">
        <h3>
          <BrandIcon name={title} size={23} />
          {title}
        </h3>
        {period && <DateRange range={period} />}
      </div>
      <div className="cards">
        {items.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  )
}
export function Projects() {
  return (
    <Section id="projects">
      {projectCollections.map(({ id, title, items, employmentId }) => (
        <ProjectCollection
          key={id}
          title={title}
          items={items}
          period={jobs.find((job) => job.id === employmentId)?.date}
        />
      ))}
    </Section>
  )
}

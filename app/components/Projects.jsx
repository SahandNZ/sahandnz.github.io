import { images } from '../assets'
import { jobs } from '../data/experience'
import { independent, eosensing } from '../data/projects'
import BrandIcon from './BrandIcon'
import TechnologyList from './TechnologyList'
import Card from './Card'
import { DateRange } from './Metadata'
import InterfaceIcon from './InterfaceIcon'
import Section from './Section'

function ProjectCard({ name, domain, slug, description, technical }) {
  const image = images + 'projects/' + slug
  return (
    <Card className="card" href={'https://' + domain}>
      <img
        loading="lazy"
        decoding="async"
        width="1280"
        height="800"
        src={image + '.jpg'}
        srcSet={`${image}.webp 800w, ${image}.jpg 1280w`}
        sizes="(max-width: 740px) 90vw, (max-width: 1244px) 44vw, 548px"
        alt={name + ' homepage'}
      />
      <div>
        <h4>
          <BrandIcon name={name} size={26} />
          {name}
          <InterfaceIcon name="external" />
        </h4>
        <p>{description}</p>
        {technical && (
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
        )}
      </div>
    </Card>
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
      <ProjectCollection
        title="Independent &amp; Open Source"
        items={independent}
      />
      <ProjectCollection
        title="Eosensing"
        items={eosensing}
        period={jobs.find((job) => job.id === 'eosensing').date}
      />
    </Section>
  )
}

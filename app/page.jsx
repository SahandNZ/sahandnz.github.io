import { portrait, resume } from './assets'
import { References } from './components/References'
import { Education } from './components/Education'
import { Research } from './components/Research'
import Header from './components/Header'
import { Footer, Social } from './components/Links'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { site, name, role } from './data/profile'
import { socialProfiles } from './data/social'
import { education } from './data/education'

export default function Home() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    url: site,
    image: new URL(portrait, site).href,
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.institution },
    knowsAbout: [
      'Backend engineering',
      'Platform engineering',
      'Kubernetes',
      'Infrastructure automation',
      'Distributed systems',
      'Applied AI',
      'Machine learning',
      'Retrieval-augmented generation',
      'AI agents',
      'Quantitative engineering',
      'Financial data systems',
    ],
    sameAs: socialProfiles.map(({ href }) => href),
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header cv={resume}>
        <Social compact />
      </Header>
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Education />
        <References />
      </main>
      <Footer />
    </>
  )
}

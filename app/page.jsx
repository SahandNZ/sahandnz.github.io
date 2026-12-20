import { portrait, resume } from './assets'
import { Education } from './components/Education'
import { Research } from './components/Research'
import Header from './components/Header'
import { Footer, Social } from './components/Links'
import { Hero, Experience, Projects, Skills } from './components/Sections'
import { site, name, role, linkedin, github, huggingFace } from './data'

export default function Home() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    url: site,
    image: new URL(portrait, site).href,
    sameAs: [linkedin, github, huggingFace],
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
      </main>
      <Footer />
    </>
  )
}

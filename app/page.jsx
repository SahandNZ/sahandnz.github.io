import { Research } from './components/Research'
import Header from './components/Header'
import { Footer, Social } from './components/Links'
import { Hero, Experience, Projects, Skills } from './components/Sections'
import { site, name, role, linkedin, github, huggingFace, base } from './data'

export default function Home() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    url: site,
    image: site + 'headshot.webp',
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
      <Header cv={base + '/Sahand-CV.pdf'}>
        <Social compact />
      </Header>
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Research />
        <Skills />
      </main>
      <Footer />
    </>
  )
}

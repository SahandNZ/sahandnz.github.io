import { resume } from './assets'
import { personJsonLd } from './lib/metadata'
import { References } from './components/References'
import { Education } from './components/Education'
import { Research } from './components/Research'
import Header from './components/Header'
import { Footer, Social } from './components/Links'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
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

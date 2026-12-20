import { resume } from './assets'
import { personJsonLd } from './lib/metadata'
import { References } from './components/sections/References'
import { Education } from './components/sections/Education'
import { Research } from './components/sections/Research'
import Header from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import SocialLinks from './components/shared/SocialLinks'
import { Hero } from './components/sections/Hero'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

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
        <SocialLinks compact />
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

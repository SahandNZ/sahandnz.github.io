import Header from './components/Header'
import { Footer } from './components/Links'
import { Hero, Experience, Projects, Skills } from './components/Sections'
import { base } from './data'

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header cv={base + '/Sahand-CV.pdf'} />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Footer />
    </>
  )
}

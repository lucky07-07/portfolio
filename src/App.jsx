import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects, { ProjectDialog } from './components/Projects'
import Achievements from './components/Achievements'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  const [project, setProject] = useState(null)

  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Navbar />
      <main className="wrap">
        <Hero />
        <Projects onSelect={setProject} />
        <Achievements onSelect={setProject} />
        <Skills />
        <About />
        <Contact />
      </main>
      {project && <ProjectDialog project={project} onClose={() => setProject(null)} />}
    </>
  )
}

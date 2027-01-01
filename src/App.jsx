import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import { useMemo } from 'react'
import { withHub, countKinds } from './data/projects.js'
import { useHub, useReveal } from './hooks.jsx'

export default function App() {
  useReveal()
  const games = useHub()
  const projects = useMemo(() => withHub(games), [games])
  const counts = useMemo(() => countKinds(games), [games])

  return (
    <>
      <a href="#projets" className="skip">
        Aller aux projets
      </a>
      <Header />
      <main>
        <Hero projects={projects} counts={counts} />
        <Projects projects={projects} />
        <About projects={projects} counts={counts} />
        <Contact />
      </main>
    </>
  )
}

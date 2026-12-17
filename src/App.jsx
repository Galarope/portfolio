import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import { useReveal } from './hooks.jsx'

export default function App() {
  useReveal()

  return (
    <>
      <a href="#projets" className="skip">
        Aller aux projets
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  )
}

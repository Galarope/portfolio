import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="hero__eyebrow">Bonjour, je suis</p>
        <h1 className="hero__title">
          {profile.name}
          <span className="hero__role">{profile.role}</span>
        </h1>
        <p className="hero__alias">
          alias <strong>{profile.alias}</strong>
        </p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <a href="#projets" className="btn btn--primary">
            Voir mes projets ({projects.length})
          </a>
          <a href="#contact" className="btn btn--ghost">
            Me contacter
          </a>
        </div>
      </div>
    </section>
  )
}

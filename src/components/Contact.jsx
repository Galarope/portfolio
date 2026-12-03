import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2 className="section__title">Contact</h2>
        <p className="section__subtitle">
          Un projet, une question ou une opportunité ? Écris-moi.
        </p>
        <div className="contact__actions">
          <a href={`mailto:${profile.email}`} className="btn btn--primary contact__mail">
            {profile.email}
          </a>
          {profile.kofi && (
            <a href={profile.kofi} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              ☕ Me soutenir sur Ko-fi
            </a>
          )}
        </div>
        <div className="contact__socials">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
        </div>
        <footer className="footer">
          © {new Date().getFullYear()} {profile.name} · {profile.alias}
        </footer>
      </div>
    </section>
  )
}

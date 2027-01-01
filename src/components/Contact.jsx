import { useState } from 'react'
import { profile } from '../data/profile.js'
import { useYear } from '../hooks.jsx'

export default function Contact() {
  const year = useYear()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const socials = [
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
    ['Ko-fi', profile.kofi],
  ].filter(([, url]) => url)

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <p className="kicker" data-reveal>
          <span>03</span> Contact
        </p>
        <h2 className="contact__title" data-reveal>
          Un projet, une idée,
          <br />
          une <em>partie</em>&nbsp;?
        </h2>

        <div className="contact__mail" data-reveal>
          <a href={`mailto:${profile.email}`} className="mail">
            {profile.email}
            <span aria-hidden="true">↗</span>
          </a>
          <button className="copy" onClick={copy} aria-live="polite">
            {copied ? 'Adresse copiée ✓' : 'Copier l’adresse'}
          </button>
        </div>

        <div className="contact__links" data-reveal>
          {socials.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        {profile.kofi && (
          <p className="contact__note" data-reveal>
            Les jeux sont gratuits. Si l’un d’eux vous a plu, un café sur Ko-fi aide à en faire
            d’autres.
          </p>
        )}

        <footer className="footer">
          <span>
            © {year} {profile.name} · {profile.alias}
          </span>
          <span>Conçu et développé avec React &amp; Vite</span>
          <a href="#top">Retour en haut ↑</a>
        </footer>
      </div>
    </section>
  )
}

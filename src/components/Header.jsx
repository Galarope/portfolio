import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import { useClock } from '../hooks.jsx'

const links = [
  { href: '#projets', label: 'Projets' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const time = useClock(profile.timeZone)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="wrap header__inner">
        <a href="#top" className="logo" aria-label={`${profile.alias}, retour en haut`}>
          <span className="logo__mark" aria-hidden="true" />
          {profile.alias}
        </a>

        <nav className="nav" aria-label="Navigation principale">
          {links.map((l, i) => (
            <a key={l.href} href={l.href}>
              <span className="nav__num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <p className="header__clock" aria-label={`Heure en France : ${time}`}>
          <span className="dot dot--live" aria-hidden="true" />
          France · {time}
        </p>
      </div>
    </header>
  )
}

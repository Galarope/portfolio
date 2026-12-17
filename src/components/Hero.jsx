import { useEffect, useRef } from 'react'
import { profile } from '../data/profile.js'
import { projects, KINDS } from '../data/projects.js'
import { emphasize } from '../hooks.jsx'

/**
 * Le nom en très grand : chaque lettre prend du poids quand le curseur s'approche
 * (police variable Fraunces, axes wght et SOFT).
 */
function LiveWord({ text }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !canHover || reduced) return

    const letters = [...el.querySelectorAll('.word__l')]
    const REST = 340
    const cur = letters.map(() => REST)
    let mx = -1e4
    let my = -1e4
    let raf = 0

    const tick = () => {
      raf = 0
      let moving = false
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect()
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2))
        const reach = Math.max(r.height * 1.6, 260)
        const target = REST + 560 * Math.max(0, 1 - d / reach) ** 1.4
        cur[i] += (target - cur[i]) * 0.16
        if (Math.abs(target - cur[i]) > 0.5) moving = true
        const w = cur[i]
        l.style.fontVariationSettings = `"wght" ${w.toFixed(1)}, "SOFT" ${(((w - REST) / 560) * 100).toFixed(1)}, "opsz" 144`
      })
      if (moving) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      kick()
    }
    const onLeave = () => {
      mx = my = -1e4
      kick()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', kick, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', kick)
    }
  }, [])

  return (
    <span ref={ref} className="word" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className="word__l" style={{ '--i': i }}>
          {ch}
        </span>
      ))}
      <span className="word__dot" style={{ '--i': text.length }} />
    </span>
  )
}

export default function Hero() {
  const live = projects.filter((p) => p.status === 'live').length
  const featured = projects.find((p) => p.featured) ?? projects[0]
  const counts = Object.entries(KINDS)
    .map(([k, v]) => [projects.filter((p) => p.kind === k).length, v])
    .filter(([n]) => n > 0)

  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div className="hero__meta" data-reveal>
          <span>Portfolio — {new Date().getFullYear()}</span>
          <span>{profile.role}</span>
          <span>
            {counts.map(([n, k]) => `${n} ${n > 1 ? k.plural : k.label}`.toLowerCase()).join(' · ')}
          </span>
        </div>

        <h1 className="hero__title" aria-label={`${profile.alias}, ${profile.name}`}>
          <LiveWord text={profile.alias} />
        </h1>

        <div className="hero__bottom">
          <div className="hero__intro" data-reveal>
            <p className="hero__name">
              <span className="hero__line" aria-hidden="true" />
              {profile.name}
            </p>
            <p className="hero__lead">{emphasize(profile.intro)}</p>
            <div className="hero__actions">
              <a href="#projets" className="btn btn--ink">
                Voir les {projects.length} projets
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className="btn btn--line">
                Me contacter
              </a>
            </div>
          </div>

          <aside className="hero__side" data-reveal aria-label="Projet à la une">
            <a
              className="now"
              href={featured.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--c': featured.color }}
            >
              <span className="now__label">
                <span className="now__star" aria-hidden="true">✦</span> À la une · {featured.genre}
              </span>
              <span className="now__media">
                <img src={featured.image} alt="" width="1224" height="765" />
              </span>
              <span className="now__title">
                {featured.title} <span aria-hidden="true">↗</span>
              </span>
              <span className="now__desc">{featured.description}</span>
            </a>
            <p className="hero__stat">
              <strong>{live}</strong> projets en ligne, jouables et visitables dès maintenant.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

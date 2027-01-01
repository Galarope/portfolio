import { useEffect, useMemo, useRef, useState } from 'react'
import { KINDS } from '../data/projects.js'
import { useMedia, useReveal } from '../hooks.jsx'
import { Latest, Scores, Shot, Status, kindLabel, pad, ext } from './ProjectBits.jsx'

const ALL = 'tout'

/** Capture flottante qui suit le curseur au survol de la liste. */
function Preview({ projects, active }) {
  const ref = useRef(null)
  const [used, setUsed] = useState(false) // rien à télécharger avant le premier survol
  if (active >= 0 && !used) setUsed(true)
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, on: false })

  useEffect(() => {
    const s = state.current
    const onMove = (e) => {
      s.tx = e.clientX
      s.ty = e.clientY
      if (!s.on) {
        s.x = s.tx
        s.y = s.ty
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    const s = state.current
    const el = ref.current
    if (active < 0) {
      s.on = false
      return
    }
    s.on = true
    const W = el.offsetWidth
    const H = el.offsetHeight
    const loop = () => {
      const dx = s.tx - s.x
      s.x += dx * 0.15
      s.y += (s.ty - s.y) * 0.15
      const rot = Math.max(-7, Math.min(7, dx * 0.05))
      // à droite du curseur, sans sortir de l'écran
      const left = Math.min(s.x + 36, window.innerWidth - W - 16)
      const top = Math.max(16, Math.min(s.y - H / 2, window.innerHeight - H - 16))
      el.style.transform = `translate3d(${left}px, ${top}px, 0) rotate(${rot}deg)`
      s.raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(s.raf)
  }, [active])

  return (
    <div ref={ref} className={`preview ${active >= 0 ? 'preview--on' : ''}`} aria-hidden="true">
      {used &&
        projects.map((p, i) => (
          <Shot key={p.title} src={p.image} sizes="400px" className={i === active ? 'is-active' : ''} />
        ))}
    </div>
  )
}

function Row({ p, n, onHover }) {
  return (
    <li
      className="row"
      style={{ '--c': p.color }}
      onPointerEnter={() => onHover(n)}
      onFocus={() => onHover(n)}
      data-reveal
    >
      <span className="row__num">
        {pad(n + 1)}
        {p.featured && (
          <span className="featured" title="Projet à la une">
            ✦<span className="sr-only"> À la une</span>
          </span>
        )}
      </span>
      <div className="row__main">
        <h3 className="row__title">
          <a href={p.link} {...ext} className="stretch">
            {p.title}
          </a>
        </h3>
        <p className="row__desc">{p.description}</p>
        {/* la capture flottante cacherait ces liens */}
        <Latest games={p.latest} onPointerEnter={() => onHover(-1)} onPointerLeave={() => onHover(n)} />
      </div>
      <p className="row__kind">
        {kindLabel(p)}
        <span>{p.genre}</span>
      </p>
      <p className="row__stack">{p.stack.join(', ')}</p>
      <div className="row__meta">
        <Status status={p.status} />
        <Scores scores={p.scores} />
      </div>
      <div className="row__actions">
        {p.repo && (
          <a href={p.repo} {...ext} className="chip" aria-label={`Code source de ${p.title}`}>
            Code
          </a>
        )}
        <span className="row__arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </li>
  )
}

function Card({ p, n }) {
  return (
    <li className={`card ${p.featured ? 'card--featured' : ''}`} style={{ '--c': p.color }} data-reveal>
      <div className="card__media">
        <Shot
          src={p.image}
          alt={`Capture d’écran de ${p.title}`}
          sizes={p.featured ? '(min-width: 1400px) 1320px, 94vw' : '(min-width: 1400px) 640px, (min-width: 721px) 46vw, 92vw'}
          loading="lazy"
        />
        <span className="card__badge">
          <Status status={p.status} />
        </span>
      </div>
      <div className="card__body">
        <p className="card__top">
          <span>
            {pad(n + 1)}
            {p.featured && <span className="featured"> ✦ À la une</span>}
          </span>
          <span>
            {kindLabel(p)} · {p.genre}
          </span>
        </p>
        <h3 className="card__title">
          <a href={p.link} {...ext} className="stretch">
            {p.title}
          </a>
          <span className="card__arrow" aria-hidden="true">
            ↗
          </span>
        </h3>
        <p className="card__desc">{p.description}</p>
        <Latest games={p.latest} />
        <div className="card__foot">
          {p.stack.length > 0 && (
            <ul className="tags">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <Scores scores={p.scores} detailed />
          {p.repo && (
            <a href={p.repo} {...ext} className="chip" aria-label={`Code source de ${p.title}`}>
              Code source
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

export default function Projects({ projects }) {
  const wide = useMedia('(hover: hover) and (pointer: fine) and (min-width: 960px)')
  const [filter, setFilter] = useState(ALL)
  const [view, setView] = useState(null) // null = automatique selon l'écran
  const [active, setActive] = useState(-1)
  const mode = view ?? (wide ? 'list' : 'grid')

  const filters = useMemo(
    () => [
      [ALL, 'Tout', projects.length],
      ...Object.entries(KINDS)
        .map(([k, v]) => [k, v.plural, projects.filter((p) => p.kind === k).length])
        .filter(([, , n]) => n > 0),
    ],
    [projects],
  )

  const visible = projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => filter === ALL || p.kind === filter)

  useReveal([filter, mode])

  return (
    <section id="projets" className="section projects">
      <div className="wrap">
        <div className="section__head" data-reveal>
          <p className="kicker">
            <span>01</span> Index
          </p>
          <h2 className="section__title">
            Projets<sup>{pad(projects.length)}</sup>
          </h2>
        </div>

        <div className="toolbar" data-reveal>
          <div className="filters" role="group" aria-label="Filtrer par type">
            {filters.map(([k, label, n]) => (
              <button
                key={k}
                className="filter"
                aria-pressed={filter === k}
                onClick={() => {
                  setFilter(k)
                  setActive(-1)
                }}
              >
                {label}
                <sup>{n}</sup>
              </button>
            ))}
          </div>
          <div className="views" role="group" aria-label="Affichage">
            {[
              ['list', 'Liste'],
              ['grid', 'Galerie'],
            ].map(([v, label]) => (
              <button
                key={v}
                aria-pressed={mode === v}
                onClick={() => {
                  setView(v)
                  setActive(-1)
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === 'list' ? (
          <>
            <ol
              className="rows"
              key={'l' + filter}
              onPointerLeave={() => setActive(-1)}
              onBlur={() => setActive(-1)}
            >
              {visible.map(({ p, i }) => (
                <Row key={p.title} p={p} n={i} onHover={setActive} />
              ))}
            </ol>
            {wide && <Preview projects={projects} active={active} />}
          </>
        ) : (
          <ol className={`cards ${view ? '' : 'cards--auto'}`} key={'g' + filter}>
            {visible.map(({ p, i }) => (
              <Card key={p.title} p={p} n={i} />
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

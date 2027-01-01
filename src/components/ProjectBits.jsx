import { KINDS } from '../data/projects.js'

const LABELS = ['Performance', 'Accessibilité', 'Bonnes pratiques', 'SEO']
const SHORT = ['Perf', 'A11y', 'BP', 'SEO']

/** Une capture, dans la taille qui convient à l'écran (voir scripts/images.js). */
export function Shot({ src, sizes, alt = '', ...props }) {
  const mini = (w) => `${src.replace('/images/', '/images/mini/').replace('.webp', `-${w}.webp`)} ${w}w`
  return (
    <img srcSet={`${mini(400)}, ${mini(800)}, ${src} 1224w`} sizes={sizes} src={src} alt={alt} width="1224" height="765" {...props} />
  )
}

/** Scores PageSpeed mobile sous forme de quatre petits anneaux. */
export function Scores({ scores, detailed = false }) {
  if (!scores) return null
  const text = 'PageSpeed mobile : ' + scores.map((s, i) => `${LABELS[i]} ${s}`).join(', ')
  return (
    <span className={`scores ${detailed ? 'scores--detailed' : ''}`} title={text}>
      <span className="sr-only">{text}</span>
      {!detailed && (
        <span className="scores__label" aria-hidden="true">
          PageSpeed
        </span>
      )}
      {scores.map((s, i) => (
        <span key={i} className="score" aria-hidden="true">
          <span className={`ring ${s >= 90 ? '' : 'ring--mid'}`} style={{ '--v': s }} />
          {detailed && (
            <span className="score__txt">
              {s}
              <small>{SHORT[i]}</small>
            </span>
          )}
        </span>
      ))}
    </span>
  )
}

export function Status({ status }) {
  return status === 'wip' ? (
    <span className="status status--wip">
      <span className="dot dot--wip" aria-hidden="true" /> En développement
    </span>
  ) : (
    <span className="status">
      <span className="dot dot--live" aria-hidden="true" /> En ligne
    </span>
  )
}

/** Les derniers jeux du hub, chacun avec son lien. */
export function Latest({ games, ...props }) {
  if (!games?.length) return null
  return (
    <p className="latest" {...props}>
      <span>Derniers ajouts</span>
      {games.map((g) => (
        <a key={g.link} href={g.link} {...ext}>
          {g.title}
        </a>
      ))}
    </p>
  )
}

export const kindLabel = (p) => KINDS[p.kind]?.label ?? p.kind

export const pad = (n) => String(n).padStart(2, '0')

export const ext = { target: '_blank', rel: 'noopener noreferrer' }

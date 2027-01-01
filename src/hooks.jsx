import { useEffect, useState } from 'react'
import { fetchHub, parseHub, parseScores } from './data/hub.js'
import savedHub from './data/hub.json'

const readHub = (data) => ({ games: parseHub(data) ?? [], scores: parseScores(data) })

/** Les jeux et les notes du hub : la copie faite au dernier build, puis la liste en ligne dès qu'elle arrive. */
export function useHub() {
  const [hub, setHub] = useState(() => readHub(savedHub))
  useEffect(() => {
    const stop = new AbortController()
    fetchHub(stop.signal)
      .then((data) => setHub(readHub({ ...savedHub, ...data })))
      .catch(() => {}) // hub injoignable : la copie reste affichée
    return () => stop.abort()
  }, [])
  return hub
}

/** Suit une media query (ex: '(hover: hover)'). */
export function useMedia(query, fallback = false) {
  const [match, setMatch] = useState(fallback) // la page écrite au build ne connaît pas l'écran
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

/** Ajoute la classe `is-in` aux éléments [data-reveal] quand ils entrent dans l'écran. */
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Heure locale formatée, rafraîchie chaque minute. */
export function useClock(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone }).format(
      new Date(),
    )
  const [time, setTime] = useState('--:--') // l'heure du build serait fausse
  useEffect(() => {
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])
  return time
}

/** L'année en cours. */
export function useYear() {
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return year
}

/** Transforme 'du *texte* mis en valeur' en fragments React avec <em>. */
export function emphasize(text) {
  return text.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

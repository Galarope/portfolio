// Le lien avec GalaGamesHub. DevHub y publie, dans /jeux.json, la liste des jeux et les notes PageSpeed des autres sites :
// le portfolio la relit tout seul, il n'y a rien à modifier ici quand un jeu est ajouté ou qu'une note change.
export const HUB_URL = 'https://galagameshub.galarope.workers.dev'

/** Lit les jeux de jeux.json, du plus récent au plus ancien. Renvoie null s'ils sont inutilisables. */
export function parseHub(data) {
  if (!Array.isArray(data?.jeux)) return null
  const games = data.jeux
    .filter(
      (j) =>
        typeof j?.adresse === 'string' &&
        /^[A-Za-z0-9-]+$/.test(j.adresse) &&
        typeof j.titre === 'string' &&
        j.titre.trim() &&
        !Number.isNaN(Date.parse(j.publie)),
    )
    .map((j) => ({ title: j.titre.trim(), link: `${HUB_URL}/${j.adresse}/`, date: Date.parse(j.publie) }))
    .sort((a, b) => b.date - a.date)
  return games.length > 0 ? games : null
}

/** Lit les notes de jeux.json : pour chaque site, [performance, accessibilité, bonnes pratiques, SEO]. */
export function parseScores(data) {
  const valid = (s) => Array.isArray(s) && s.length === 4 && s.every((n) => Number.isInteger(n) && n >= 0 && n <= 100)
  return Object.fromEntries(Object.entries(data?.notes ?? {}).filter(([url, s]) => URL.canParse(url) && valid(s)))
}

/** Demande la liste au hub. Échoue si le hub ne répond pas ou si sa réponse est inutilisable. */
export async function fetchHub(signal) {
  const res = await fetch(`${HUB_URL}/jeux.json`, { signal })
  if (!res.ok) throw new Error(`le hub répond ${res.status}`)
  const data = await res.json()
  if (!parseHub(data)) throw new Error('la liste du hub est vide ou illisible')
  return data
}

// Le lien avec GalaGamesHub. À chaque mise en ligne, DevHub publie la liste des jeux dans /jeux.json :
// le portfolio la relit tout seul, il n'y a rien à modifier ici quand un jeu est ajouté ou retiré.
export const HUB_URL = 'https://galagameshub.galarope.workers.dev'

/** Lit le contenu de jeux.json, du plus récent au plus ancien. Renvoie null s'il est inutilisable. */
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

/** Demande la liste au hub. Échoue si le hub ne répond pas ou si sa réponse est inutilisable. */
export async function fetchHub(signal) {
  const res = await fetch(`${HUB_URL}/jeux.json`, { signal })
  if (!res.ok) throw new Error(`le hub répond ${res.status}`)
  const data = await res.json()
  if (!parseHub(data)) throw new Error('la liste du hub est vide ou illisible')
  return data
}

// Avant chaque build : met à jour la copie de la liste des jeux et des notes (src/data/hub.json), affichée en attendant la réponse du hub.
// Si le hub ne répond pas, la copie précédente est gardée et le build continue.
import { readFileSync, writeFileSync } from 'node:fs'
import { fetchHub } from '../src/data/hub.js'

const file = new URL('../src/data/hub.json', import.meta.url)

try {
  const saved = JSON.parse(readFileSync(file, 'utf8'))
  const data = { ...saved, ...(await fetchHub(AbortSignal.timeout(10000))) }
  if (JSON.stringify(saved) !== JSON.stringify(data)) writeFileSync(file, JSON.stringify(data, null, 2) + '\n')
  console.log(`GalaGamesHub : ${data.jeux.length} jeux`)
} catch (e) {
  console.warn(`GalaGamesHub : copie précédente gardée (${e.message})`)
}

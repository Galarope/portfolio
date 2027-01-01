import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { HUB_URL, fetchHub, parseHub, parseScores } from '../src/data/hub.js'
import { withHub, countKinds } from '../src/data/projects.js'

const game = (adresse, publie, more) => ({ adresse, titre: adresse, genre: 'jeu', publie, ...more })
const project = (title, data) =>
  withHub({ games: parseHub(data), scores: parseScores(data) }).find((p) => p.title === title)
const saved = JSON.parse(readFileSync(new URL('../src/data/hub.json', import.meta.url), 'utf8'))

test('la liste du hub est triée du plus récent au plus ancien', () => {
  const games = parseHub({
    jeux: [game('Ancien', '2026-01-01T00:00:00Z'), game('Recent', '2026-12-31T17:32:52.0011787Z')],
  })
  assert.deepEqual(games.map((g) => g.title), ['Recent', 'Ancien'])
  assert.equal(games[0].link, `${HUB_URL}/Recent/`)
})

test('une liste vide ou abîmée est refusée, un jeu abîmé est ignoré', () => {
  for (const bad of [null, {}, [], { jeux: 'x' }, { jeux: [] }, { jeux: [null] }]) assert.equal(parseHub(bad), null)
  const date = '2026-01-01T00:00:00Z'
  const games = parseHub({
    jeux: [game('Bon', date), game('../ailleurs', date), game('SansDate'), game(undefined, date, { titre: 'SansAdresse' }), game('SansTitre', date, { titre: ' ' })],
  })
  assert.deepEqual(games.map((g) => g.title), ['Bon'])
})

test('un hub en panne est signalé', async (t) => {
  const answer = (body, status) => t.mock.method(globalThis, 'fetch', async () => new Response(body, { status }))
  answer('', 404)
  await assert.rejects(fetchHub())
  answer('{"jeux":[]}', 200)
  await assert.rejects(fetchHub())
  answer('<html>', 200)
  await assert.rejects(fetchHub())
})

test('un jeu ajouté au hub change le nombre et les derniers ajouts, sans nouvelle ligne', () => {
  const before = parseHub(saved)
  const after = parseHub({ jeux: [...saved.jeux, game('ToutNeuf', '2099-01-01T00:00:00Z')] })
  const [a, b] = [before, after].map((games) => withHub({ games, scores: {} }))
  assert.equal(a.length, b.length)
  const hub = b.find((p) => p.hub)
  assert.match(hub.description, new RegExp(`\\b${after.length} titres`))
  assert.equal(hub.latest[0].title, 'ToutNeuf')
  assert.equal(countKinds(after).jeu, countKinds(before).jeu + 1)
})

test('les notes suivent DevHub, et une note abîmée est ignorée', () => {
  const link = 'https://hcg.galarope.workers.dev/'
  assert.deepEqual(project('HCG', { ...saved, notes: { [link]: [12, 34, 56, 78] } }).scores, [12, 34, 56, 78])
  for (const bad of [undefined, null, {}, { [link]: [1, 2, 3] }, { [link]: [1, 2, 3, 101] }, { [link]: 'x' }, { 'pas une adresse': [1, 2, 3, 4] }])
    assert.equal(project('HCG', { ...saved, notes: bad }).scores, undefined)
})

test('chaque projet a son image, et aucun jeu du hub n’a sa propre ligne', () => {
  const games = parseHub(saved)
  const titles = games.map((g) => g.title.toLowerCase())
  for (const p of withHub({ games, scores: {} })) {
    const mini = (w) => p.image.replace('/images/', '/images/mini/').replace('.webp', `-${w}.webp`)
    for (const f of [p.image, mini(400), mini(800)])
      assert.ok(existsSync(new URL('../public' + f, import.meta.url)), `${f} manque : lancer « npm run build »`)
    assert.ok(!titles.includes(p.title.toLowerCase()), p.title)
  }
})

let vite
before(async () => {
  vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
})
after(() => vite.close())

test('la page écrite au build est complète', async () => {
  const { render } = await vite.ssrLoadModule('/src/prerender.jsx')
  const html = render().replaceAll('<!-- -->', '')
  const games = parseHub(saved)
  assert.ok(html.includes('GalaGamesHub'))
  assert.ok(html.includes(`<strong>${countKinds(games).jeu}</strong> jeux gratuits`))
  for (const g of games.slice(0, 3)) assert.ok(html.includes(`href="${g.link}"`), g.title)
  for (const p of withHub({ games, scores: {} })) assert.ok(html.includes(`href="${p.link}"`), p.title)
  assert.ok(!/NaN|undefined|\{jeux\}/.test(html))
})

import { HUB_URL } from './hub.js'

// Liste de tes projets : ajoute, retire ou modifie les entrées ici.
// Les jeux publiés sur GalaGamesHub n'y figurent pas un par un : ils sont réunis dans l'entrée du hub, qui se met à jour seule.
//
// Champs :
//   title       → nom du projet
//   kind        → 'jeu' | 'site' | 'outil' (sert aux filtres)
//   genre       → courte étiquette affichée à côté du type (ex: 'Roguelike')
//   description → 2–3 phrases
//   stack       → technos principales
//   link        → site en ligne
//   repo        → dépôt public (mettre '' pour masquer)
//   image       → capture dans /public/images (1224×765 conseillé)
//   status      → 'live' (en ligne) | 'wip' (en développement)
//   color       → couleur signature du projet (survol, accents)
//   hub         → true pour GalaGamesHub : compte ses jeux et affiche les derniers ajoutés ({jeux} dans la description = leur nombre)
//   featured    → true pour le projet mis en avant : affiché en haut de page et toujours en premier
//
// Les notes PageSpeed viennent toutes seules de DevHub, d'après l'adresse du champ link (voir hub.js).
const list = [
  {
    title: 'GalaGamesHub',
    kind: 'jeu',
    genre: 'Hub de jeux',
    description:
      'Tous mes jeux réunis au même endroit : {jeux} titres gratuits, de l’action au puzzle, à lancer dans le navigateur ou à télécharger pour Windows.',
    stack: ['TypeScript', 'JavaScript', 'Three.js', 'Babylon.js', 'Godot', 'C#'],
    link: HUB_URL,
    repo: '',
    image: '/images/galagameshub.webp',
    status: 'live',
    hub: true,
    color: '#6a3ec2',
  },
  {
    title: 'Halte',
    kind: 'site',
    genre: 'Santé mentale',
    description:
      "Un site de référence pour comprendre notre santé mentale : ressources sourcées, parcours guidés, témoignages et un journal d'humeur privé.",
    stack: ['TypeScript', 'Next.js', 'PostgreSQL'],
    link: 'https://halte-sante-mentale.fr/',
    repo: '',
    image: '/images/halte.webp',
    status: 'live',
    featured: true,
    color: '#2f6b5a',
  },
  {
    title: 'HCG',
    kind: 'jeu',
    genre: 'Cartes à collectionner',
    description:
      'Un jeu de cartes à collectionner où chaque set possède sa propre thématique. Un booster gratuit chaque jour, un classement et des échanges entre joueurs.',
    stack: ['React', 'Node.js', 'MongoDB', 'Cloudflare'],
    link: 'https://hcg.galarope.workers.dev/',
    repo: '',
    image: '/images/hcg.webp',
    status: 'live',
    color: '#5b5bd6',
  },
  {
    title: 'Mots fléchés',
    kind: 'jeu',
    genre: 'Jeu de lettres',
    description:
      'Des grilles de mots fléchés créées par les joueurs, à remplir librement. Un compte suffit pour composer les siennes et les partager.',
    stack: ['JavaScript', 'SQLite', 'Cloudflare'],
    link: 'https://mots-fleches.galarope.workers.dev/',
    repo: '',
    image: '/images/mots-fleches.webp',
    status: 'live',
    color: '#2c429f',
  },
  {
    title: 'Le Paddock',
    kind: 'site',
    genre: 'Site vitrine',
    description:
      'Le site du restaurant pizzeria Le Paddock à Signes : la carte, l’équipe, les événements et la réservation en ligne, en français et en anglais.',
    stack: ['JavaScript', 'Preact', 'Vercel'],
    link: 'https://lepaddock-signes.fr/',
    repo: '',
    image: '/images/paddock.webp',
    status: 'live',
    color: '#c9a04a',
  },
  {
    title: 'Pokéclopédie',
    kind: 'outil',
    genre: 'Encyclopédie',
    description:
      'Une encyclopédie Pokémon : les 1025 espèces, leurs formes, leurs évolutions et toutes leurs cartes, en français et en anglais.',
    stack: ['TypeScript', 'React', 'Cloudflare'],
    link: 'https://pokeclop-die.galarope.workers.dev/',
    repo: 'https://github.com/Galarope/Pokeclop-die',
    image: '/images/pokeclopedie.webp',
    status: 'live',
    color: '#ec5f95',
  },
]

// Le projet mis en avant passe toujours en tête, les autres gardent leur ordre.
const projects = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

/** Les projets à afficher, avec leurs notes et, dans l'entrée du hub, le nombre de jeux et les derniers ajoutés. */
export const withHub = ({ games, scores }) =>
  projects.map((p) => ({
    ...p,
    scores: scores[new URL(p.link).href],
    ...(p.hub && { description: p.description.replace('{jeux}', games.length), latest: games.slice(0, 3) }),
  }))

/** Nombre de projets par type. Chaque jeu du hub compte, pas le hub lui-même. */
export const countKinds = (games) => {
  const counts = { jeu: games.length, site: 0, outil: 0 }
  for (const p of projects) if (!p.hub) counts[p.kind]++
  return counts
}

export const KINDS = {
  jeu: { label: 'Jeu', plural: 'Jeux' },
  site: { label: 'Site web', plural: 'Sites' },
  outil: { label: 'Outil', plural: 'Outils' },
}

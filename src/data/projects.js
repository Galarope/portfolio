// Liste de tes projets : ajoute, retire ou modifie les entrées ici.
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
//   scores      → PageSpeed mobile [performance, accessibilité, bonnes pratiques, SEO], ou null
//   featured    → true pour le projet mis en avant : affiché en haut de page et toujours en premier
const list = [
  {
    title: 'Cendrelame',
    kind: 'jeu',
    genre: 'Roguelike',
    description:
      "Un Hades-like dans un univers médiéval fantastique. Défi du jour, mode survie, entraînement et progression à l'Autel des Cendres. Difficulté assez élevée !",
    stack: ['TypeScript', 'React', 'Cloudflare'],
    link: 'https://cendrelame.galarope.workers.dev/',
    repo: 'https://github.com/Galarope/CENDRELAME',
    image: '/images/cendrelame.webp',
    status: 'live',
    color: '#e2642c',
    scores: [100, 100, 100, 100],
  },
  {
    title: 'Halte',
    kind: 'site',
    genre: 'Santé mentale',
    description:
      "Un site de référence pour comprendre notre santé mentale : ressources sourcées, parcours guidés, témoignages et un journal d'humeur privé.",
    stack: [],
    link: 'https://halte-sante-mentale.fr/',
    repo: '',
    image: '/images/halte.webp',
    status: 'live',
    featured: true,
    color: '#2f6b5a',
    scores: [100, 100, 100, 100],
  },
  {
    title: 'Dead Block',
    kind: 'jeu',
    genre: 'FPS coop',
    description:
      'Un FPS de survie face aux zombies, à jouer en coopération directement dans le navigateur. En cours de développement.',
    stack: ['JavaScript', 'three.js', 'Babylon.js'],
    link: 'https://deadblock.galarope.workers.dev/',
    repo: 'https://github.com/Galarope/DeadBlock',
    image: '/images/deadblock.webp',
    status: 'wip',
    color: '#ff3b3b',
    scores: null,
  },
  {
    title: 'HCG',
    kind: 'jeu',
    genre: 'Cartes à collectionner',
    description:
      'Un jeu de cartes à collectionner où chaque set possède sa propre thématique. Un booster gratuit chaque jour, un classement et des échanges entre joueurs.',
    stack: ['React', 'MongoDB', 'Cloudflare'],
    link: 'https://hcg.galarope.workers.dev/',
    repo: '',
    image: '/images/hcg.webp',
    status: 'live',
    color: '#5b5bd6',
    scores: [100, 100, 100, 100],
  },
  {
    title: 'Le Paddock',
    kind: 'site',
    genre: 'Site vitrine',
    description:
      'Le site du restaurant pizzeria Le Paddock à Signes : la carte, l’équipe, les événements et la réservation en ligne, en français et en anglais.',
    stack: ['Vercel'],
    link: 'https://lepaddock-signes.fr/',
    repo: '',
    image: '/images/paddock.webp',
    status: 'live',
    color: '#c9a04a',
    scores: [100, 100, 92, 100],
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
    scores: [100, 97, 100, 92],
  },
  {
    title: 'Donjon Clicker',
    kind: 'jeu',
    genre: 'Clicker',
    description:
      'Un jeu clicker en pixel art dans une ambiance médiévale fantastique : une guilde de héros à recruter, des expéditions, un bestiaire et du prestige.',
    stack: ['JavaScript', 'React', 'Netlify'],
    link: 'https://dunjeonclicker.netlify.app/',
    repo: 'https://github.com/Galarope/DungeonClicker',
    image: '/images/dunjeon.webp',
    status: 'live',
    color: '#e8b53c',
    scores: [86, 100, 100, 91],
  },
]

// Le projet mis en avant passe toujours en tête, les autres gardent leur ordre.
export const projects = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

export const KINDS = {
  jeu: { label: 'Jeu', plural: 'Jeux' },
  site: { label: 'Site web', plural: 'Sites' },
  outil: { label: 'Outil', plural: 'Outils' },
}

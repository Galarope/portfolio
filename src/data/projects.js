// Liste de tes projets : ajoute, retire ou modifie les entrées ici.
//
// Champs :
//   title       → nom du projet
//   description → courte description (2–3 phrases)
//   tags        → catégories (servent aussi aux filtres)
//   link        → lien principal (site en ligne, démo…)
//   repo        → lien vers le code source (optionnel, mettre '' pour masquer)
//   image       → URL ou chemin d'une image (optionnel, ex: '/images/projet.png' dans /public)
export const projects = [
  {
    title: 'HCG',
    description:
      'Un jeu de cartes à collectionner où chaque set possède sa propre thématique unique.',
    tags: ['Jeu', 'Cartes'],
    link: 'https://hcg.galarope.workers.dev/',
    repo: '',
    image: '/images/hcg.png',
  },
  {
    title: 'Cendrelame',
    description:
      'Un Hades-like dans un univers médiéval fantastique, avec différents modes de jeu. Difficulté assez élevée !',
    tags: ['Jeu', 'Action', 'Roguelike'],
    link: 'https://cendrelame.galarope.workers.dev/',
    repo: '',
    image: '/images/cendrelame.png',
  },
  {
    title: 'Dunjeon Clicker',
    description: 'Un jeu clicker dans une ambiance médiévale fantastique.',
    tags: ['Jeu', 'Clicker'],
    link: 'https://dunjeonclicker.netlify.app/',
    repo: '',
    image: '/images/dunjeon-clicker.png',
  },
  {
    title: 'Pokéclopédie',
    description: 'Une encyclopédie Pokémon.',
    tags: ['Encyclopédie'],
    link: 'https://pokeclop-die.galarope.workers.dev/',
    repo: '',
    image: '/images/pokeclopedie.png',
  },
]

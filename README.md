# Portfolio de Galarope

Le site https://portfolio.galarope.workers.dev/, fait avec React et Vite.

## Lancer

Il faut Node.js 22 ou plus récent.

```
npm install
npm run dev       # le site, sur http://localhost:5173
npm run build     # le site à mettre en ligne, dans dist
npm test          # les tests, sans navigateur
```

## Modifier

- `src/data/profile.js` : nom, présentation, liens.
- `src/data/projects.js` : les projets. Chaque champ est expliqué en haut du fichier.
- `public/images` : les captures, en WebP de 1224 × 765.

Les notes PageSpeed sont celles des dernières analyses mobiles de DevHub. Elles se recopient à la main.

## Le lien avec GalaGamesHub

Les jeux publiés sur [GalaGamesHub](https://galagameshub.galarope.workers.dev/) n'ont pas chacun leur ligne : une seule ligne présente le hub, avec le nombre de jeux et les trois derniers ajoutés. Elle se met à jour seule :

1. À chaque mise en ligne ou retrait d'un jeu, DevHub publie la liste sur `https://galagameshub.galarope.workers.dev/jeux.json`.
2. Le portfolio la relit à chaque visite. Il n'est pas nécessaire de le remettre en ligne.
3. `src/data/hub.json` est une copie de cette liste, affichée en attendant la réponse, ou si le hub est injoignable. `npm run build` la met à jour ; `npm run hub` aussi, sans fabriquer le site.

Un projet qui n'est pas sur le hub (un site, un jeu qui a besoin d'un serveur) s'ajoute dans `src/data/projects.js`. S'il rejoint ensuite le hub, y retirer sa ligne : `npm test` le signale.

L'adresse du hub et la lecture de la liste sont dans `src/data/hub.js`.

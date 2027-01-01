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
- `public/images` : les captures, en WebP de 1224 × 765. Leurs petites versions, dans `mini`, sont refaites par `npm run dev` et `npm run build` : les ajouter au commit.

## Le lien avec GalaGamesHub

Les jeux publiés sur [GalaGamesHub](https://galagameshub.galarope.workers.dev/) n'ont pas chacun leur ligne : une seule ligne présente le hub, avec le nombre de jeux et les trois derniers ajoutés. Elle se met à jour seule :

1. À chaque mise en ligne ou retrait d'un jeu, DevHub publie la liste sur `https://galagameshub.galarope.workers.dev/jeux.json`.
2. DevHub y joint les notes PageSpeed mobiles des sites qu'il suit. Il les analyse chaque semaine et renvoie la liste quand une note change. Le portfolio associe chaque note à un projet par son adresse (`link`), qui doit être la même que dans la page **Suivi** de DevHub.
3. Le portfolio la relit à chaque visite. Il n'est pas nécessaire de le remettre en ligne.
4. `src/data/hub.json` est une copie de cette liste, affichée en attendant la réponse, ou si le hub est injoignable. `npm run build` la met à jour ; `npm run hub` aussi, sans fabriquer le site.

Un projet qui n'est pas sur le hub (un site, un jeu qui a besoin d'un serveur) s'ajoute dans `src/data/projects.js`. S'il rejoint ensuite le hub, y retirer sa ligne : `npm test` le signale.

L'adresse du hub et la lecture de la liste sont dans `src/data/hub.js`.

## Vitesse

- `npm run build` écrit toute la page dans `index.html` (`vite.config.js`, `src/prerender.jsx`) : elle se lit avant l'arrivée du JavaScript. Ce que la page affiche au départ ne doit donc dépendre ni de l'heure ni de l'écran.
- Les polices sont dans `src/fonts`, réduites aux caractères et aux réglages utilisés. Fraunces n'a que les lettres du français, et son italique qu'un seul style. Auteurs et licences (OFL) : `src/fonts/LICENCES.txt`.
- `public/_headers` dit à Cloudflare combien de temps les navigateurs gardent les fichiers.

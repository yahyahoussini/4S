# Visuels d'illustration

Les images de `src/assets/visuels/` sont des **images de synthèse** produites pour ce projet à partir de la scène 3D `scene.html`. Elles ne contiennent aucune photographie ni aucun élément tiers et ne représentent pas une réalisation de 4S : le site les présente comme des illustrations.

| Fichier | Usage | Commande |
| --- | --- | --- |
| `auvent-large.jpg` | Ouverture de l'accueil, ordinateur | `node render.js ../../src/assets/visuels/auvent-large.jpg 2880 1300 "view=wide"` |
| `auvent-mobile.jpg` | Ouverture de l'accueil, mobile | `node render.js ../../src/assets/visuels/auvent-mobile.jpg 1560 1352 "view=tall"` |
| `auvent-charpente.jpg` | Page Charpente métallique | `node render.js ../../src/assets/visuels/auvent-charpente.jpg 2400 1350 "view=under"` |

`coupe.html` est la coupe de principe « où intervient chaque métier » ; `node shot.js coupe.html coupe.png 1200 640 2` en produit une image. Sur le site, cette coupe est dessinée par `src/components/station-section.tsx`.

`partage.js` compose l'image de partage `public/partage-4s.jpg` (1200 × 630) à partir du logo et de l'image d'ouverture : `node partage.js`.

## Régénérer une image

Ces dépendances ne servent qu'au rendu et ne font pas partie du site :

```bash
npm install --no-save three@0.170.0 playwright @fontsource/archivo@5 @fontsource/jetbrains-mono@5
```

```bash
cd tools/visuels
```

Lancez ensuite la commande du tableau. Le rendu est déterministe : sur une même machine, la même commande produit le même fichier. Le cadrage se règle avec les paramètres `pos`, `look` et `fov` (par exemple `"view=wide&fov=44"`), la lumière avec `sun`, `hemi`, `bounce` et `env`.

## Remplacer par une photographie

Une photographie d'une réalisation de 4S peut remplacer l'image d'ouverture : déposez-la dans `src/assets/visuels/` avec un cadrage large pour l'ordinateur et un cadrage resserré pour le mobile, puis changez les deux imports et la légende dans `src/app/page.tsx`.

---
tier: red
icon: braise.png
requires: ["00", "08"]
requiresOneOf: []
---

# 🔴 17 — Le Dragon

**Méthode** : design du dragon (ci-dessous) → `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` ticket par ticket → teste en jeu → `/review` → commit

## Objectif

Le donjon a son dragon. Il est rare, il fait peur, et le battre demande un plan : son souffle de feu ne pardonne pas à qui reste dans l'axe.

## D'abord, dessine ton dragon

Avant le grill, demande à l'agent de te proposer des dragons :

```
Crée un artifact (une page HTML dans docs/design/dragon.html) qui propose 3 designs de dragon pour le jeu, en pixel art à l'échelle du tileset (docs/tileset-index.png) : son allure, ses couleurs, ses poses (repos, souffle qui se prépare, souffle, touché). Ne code rien dans le jeu.
```

Ouvre http://localhost:5173/docs/design/dragon.html, donne ton avis (« plus massif », « des ailes plus sombres », « mélange le 1 et le 3 ») et fais-le refaire jusqu'à ce que ce soit ton dragon. Le design retenu sert ensuite de référence au grill et au PRD.

## Critères d'acceptation

- [ ] Le Dragon apparaît dans le donjon, mais pas partout ni tout de suite.
- [ ] Il crache du feu à distance, et tu vois venir le souffle avant qu'il parte.
- [ ] Le feu change le terrain ou la créature qu'il touche, pas seulement ses PV.
- [ ] Il se déplace autrement que les autres monstres.
- [ ] Le vaincre rapporte quelque chose qui en vaut la peine.

## Harnais exigés

- Un replay d'un combat contre le Dragon (graine fixée).
- Un invariant ou un test de propriété sur le souffle : le feu ne traverse jamais un mur, quelle que soit la partie.

## Indices

- Le tileset n'a pas de dragon, et le jeu n'affiche que des cases du tileset (`src/render/sprites.ts`). Afficher ton dragon demande d'étendre l'affichage : une image, ou du pixel art dessiné en code sur le canvas. Il peut occuper plusieurs cases.
- Un souffle « en ligne », « en cône », « autour de lui » : une liste de cases calculée par une fonction pure, facile à tester en ASCII.
- Ce qui brûle encore au tour suivant fait partie de l'état du jeu. Les flammes qui dansent relèvent de l'affichage.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

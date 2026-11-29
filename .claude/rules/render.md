---
paths:
  - "src/render/**"
  - "src/main.ts"
---

# Règles de l'affichage

- `src/render` lit l'état, ne le modifie jamais, et ne contient aucune règle du jeu (pas de calcul de dégâts, pas de déplacement).
- Les sprites sont des index dans la grille 12 × 22 de `public/assets/tileset.png` : Tiny Dungeon (n° 0 à 131) puis Tiny Town (n° 132 à 263), tous deux de Kenney. Voir `docs/tileset-index.png`.
- Un état d'animation (interpolation, tremblement, flash) vit côté `src/render` ou `src/main.ts`, jamais dans `GameState`.
- `src/main.ts` peut utiliser le navigateur et `Math.random` (pour choisir une graine) : il est hors de `src/logic`.

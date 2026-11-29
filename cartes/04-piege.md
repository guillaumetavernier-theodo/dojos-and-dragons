---
tier: green
icon: 41
requires: ["00"]
requiresOneOf: []
---

# 🟢 04 — Pièges à pointes

**Méthode** : grill court (5 questions max) → `/implement` → teste en jeu → `/review` → commit

## Objectif

Des pièges cachés parsèment le donjon. Un héros prudent peut s'en sortir, et un héros malin peut s'en servir.

## Critères d'acceptation

- [ ] Un piège caché blesse celui qui marche dessus, puis devient visible.
- [ ] Le héros a un moyen de repérer ou d'éviter les pièges.
- [ ] Les pièges peuvent servir contre les monstres.
- [ ] Il y a des pièges dans le premier étage.

## Harnais exigés

- Des tests de comportement, dont un avec une graine fixée.
- Un **replay** qui fait tomber le héros dans un piège (les replays existants vont changer : lis la diff, décide toi-même).

## Indices

- Le grill est l'endroit pour trancher : un piège est-il un objet, un nouveau type de case, ou autre chose ? Que se passe-t-il quand un monstre le déclenche ?
- Les dégâts passent par `context.damage`, la détection par `context.rng`.
- Sprite d'un piège découvert : n° 41. Tant qu'il est caché, on ne voit que le sol.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

---
tier: green
icon: 120
requires: ["00"]
requiresOneOf: []
---

# 🟢 01 — Nuée de chauves-souris

**Méthode** : grill court (5 questions max) → `/implement` → teste en jeu → `/review` → commit

## Objectif

Des chauves-souris vivent en nuée. Elles se réveillent quand le héros s'approche, volent de façon imprévisible, et ne sont pas très courageuses.

## Critères d'acceptation

- [ ] Une nuée dort tant que le héros est loin, puis se réveille d'un seul coup.
- [ ] Éveillée, une chauve-souris vole de façon imprévisible mais finit par harceler le héros.
- [ ] Blessée, elle change de comportement.
- [ ] Elle ne traverse jamais un mur ni une autre créature.
- [ ] À l'écran, on distingue une chauve-souris éveillée d'une endormie.

## Harnais exigés

- `checkInvariantsOnRandomGames` sur un niveau avec une nuée.
- Un test avec une graine fixée sur un vol précis, et un test du réveil.

## Indices

- `context.rng.chance(0.5)`, `context.rng.pick(...)`. Pour bouger, `context.moveBy` vérifie déjà les murs. Ne modifie pas `self.position` à la main.
- « Endormie » est un état du jeu (il change le comportement), « oscille » relève de l'affichage. Où vit chacun ?
- Sprite : n° 120.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

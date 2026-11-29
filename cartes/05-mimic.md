---
tier: green
icon: 92
requires: ["00"]
requiresOneOf: []
---

# 🟢 05 — Coffres et mimics

**Méthode** : grill court (5 questions max) → `/implement` → teste en jeu → `/review` → commit

## Objectif

Le donjon cache des coffres. La plupart contiennent un trésor… certains mordent.

## Critères d'acceptation

- [ ] Ouvrir un vrai coffre donne quelque chose au héros.
- [ ] Un mimic ressemble à un coffre jusqu'au moment où il se révèle.
- [ ] Un mimic est dangereux, mais vaincu il récompense.
- [ ] Il y a des coffres dans le premier étage, dont au moins un mimic.

## Harnais exigés

- Des tests de comportement : coffre ouvert, mimic révélé, récompense.
- Le test « chaque contenu a un sprite » passe toujours.

## Indices

- Sprites : coffre fermé n° 90, coffre ouvert n° 91, mimic révélé n° 92 (les trois sont vus de face, le mimic caché ressemble donc au coffre fermé).
- Le contenu d'un coffre se tire avec `context.rng.pick(...)`. Créer un objet au sol demande peut-être un nouvel outil dans `context.ts`.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

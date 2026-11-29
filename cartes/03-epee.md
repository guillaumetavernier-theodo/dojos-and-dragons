---
tier: green
icon: 104
requires: ["00"]
requiresOneOf: []
---

# 🟢 03 — Armurerie

**Méthode** : grill court (5 questions max) → `/implement` → teste en jeu → `/review` → commit

## Objectif

Des armes traînent au sol et changent la façon de combattre. Chaque coup porté doit se voir.

## Critères d'acceptation

- [ ] Il existe au moins deux armes, qui ne se jouent pas de la même façon.
- [ ] Tu vois à l'écran quelle arme porte le héros.
- [ ] Un coup porté est animé, et l'animation ne ralentit jamais le jeu.

## Harnais exigés

- Des tests avec `fromAscii` qui prouvent l'effet de chaque arme **en combat**.
- Aucune donnée d'animation dans `GameState` : les tests et invariants existants passent toujours, sans modification.

## Indices

- Sprites : épée n° 104, hache n° 118.
- L'animation se déduit en comparant l'état d'avant et d'après un tour : une cible qui a perdu des PV alors que le héros n'a pas bougé, c'est un coup. Une fonction pure `detectHits(previous, next)` se teste sans navigateur.
- Tu veux animer plus (déplacements, tremblement d'écran) ? C'est la carte 🟡 10 — Juice.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

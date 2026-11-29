---
tier: red
icon: 109
requires: ["00"]
requiresOneOf: ["06", "07", "08", "09", "10", "11"]
---

# 🔴 12 — Le Cyclope

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` ticket par ticket → teste en jeu → `/review` → commit

## Objectif

Un vrai combat de boss : le Cyclope garde la sortie, prévient avant de frapper fort, et change de tactique quand il faiblit.

## Critères d'acceptation

- [ ] Le Cyclope est plus grand, plus fort, et ses PV sont visibles.
- [ ] Ses attaques les plus fortes sont annoncées : en restant attentif, tu peux les éviter.
- [ ] Son comportement change quand il faiblit.
- [ ] Le vaincre termine la partie de façon mémorable.

## Harnais exigés

- Un replay du combat complet (graine fixée).
- Des tests sur le changement de comportement et l'esquive.

## Indices

- Sprite : n° 109. « Deux fois plus grand » et la barre de PV sont de l'affichage. L'attaque annoncée, elle, fait partie de l'état du jeu (elle doit survivre à une sauvegarde).

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

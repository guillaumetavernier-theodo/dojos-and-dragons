---
tier: red
icon: 117
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🔴 13 — Tes propres règles de lint

**Méthode** : `/grill-with-docs` → `/harnais` → `/review` → commit

## Objectif

Pendant tes cartes, l'agent a refait les mêmes erreurs. Transforme-les en règles de lint custom, dont une qui corrige le code toute seule.

Idées : un monstre qui change `self.position` à la main au lieu de `context.moveBy`, un `name` de définition qui n'est pas en français, un `context.log` sans majuscule ou sans point final, un sprite déclaré pour un contenu qui n'existe pas…

## Critères d'acceptation

- [ ] Deux règles custom, actives sur le projet.
- [ ] Leur message dit quoi faire, pas seulement ce qui est interdit.
- [ ] L'une des deux corrige automatiquement le code fautif (`eslint --fix`).
- [ ] Chaque règle est notée dans `CATCHES.md`, avec l'erreur qui l'a motivée.

## Harnais exigés

- Les tests de chaque règle avec `RuleTester`, correction automatique comprise.

## Indices

- Modèle complet : `eslint-rules/health-only-via-combat.js` et son test.
- Pour voir l'arbre de syntaxe d'un bout de code : https://astexplorer.net (parser : espree).

## Décisions du grill

_L'agent note ici tes réponses au grill. `/harnais` et `/review` s'en servent ensuite comme référence._

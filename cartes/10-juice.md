---
tier: yellow
icon: 116
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🟡 10 — Juice

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` → teste en jeu → `/review` → commit

## Objectif

Rendre le jeu vivant et sonore. Mêmes règles, sensation complètement différente.

## Critères d'acceptation

- [ ] Les déplacements sont animés.
- [ ] Les coups, les dégâts et les morts ont un retour visuel marquant.
- [ ] Les actions importantes ont un son, et tu peux couper le son.
- [ ] Rien de tout cela ne retarde tes commandes.

## Harnais exigés

- `GameState` ne contient aucune donnée d'animation ni de son : les tests et invariants existants passent **sans modification**.
- Une fonction pure (état avant, état après) → événements, testée sur des niveaux ASCII.

## Indices

- L'animation se calcule en comparant l'état précédent et le nouvel état, côté `src/render`.
- Une fois la liste d'événements testée, l'image et le son ne font que la lire.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

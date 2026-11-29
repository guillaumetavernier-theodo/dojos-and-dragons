---
tier: yellow
icon: 122
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🟡 11 — Poisons et sortilèges

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` → teste en jeu → `/review` → commit

## Objectif

Un système d'effets de statut, et trois effets pour le prouver, dont le poison d'une araignée.

## Critères d'acceptation

- [ ] Une araignée empoisonne, et le poison fait mal pendant un certain temps.
- [ ] Au moins deux autres effets, dont un bénéfique.
- [ ] Les effets actifs sont visibles à l'écran.
- [ ] Ajouter un nouvel effet est aussi simple qu'ajouter un monstre.

## Harnais exigés

- Un invariant sur la durée des effets.
- Des tests de comportement pour chaque effet, dont un cumul de deux effets.

## Indices

- Sprites : araignée n° 122, potion verte n° 114. La teinte s'affiche côté `src/render`.
- Le grill est le bon moment pour décider : à quel moment exact du tour un effet s'applique-t-il ?

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

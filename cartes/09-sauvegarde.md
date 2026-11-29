---
tier: yellow
icon: 65
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🟡 09 — Sauvegarde et partage de parties

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` → teste en jeu → `/review` → commit

## Objectif

Fermer l'onglet ne fait plus perdre la partie, et une partie se partage pour être regardée.

## Critères d'acceptation

- [ ] La partie reprend où elle en était, hasard compris.
- [ ] Une sauvegarde incompatible n'empêche pas de jouer.
- [ ] Une partie peut être partagée et revue par quelqu'un d'autre, coup par coup.

## Harnais exigés

- Une propriété : sauvegarder puis recharger redonne exactement le même état.
- Une propriété : revoir une partie partagée redonne exactement le même état final.

## Indices

- L'état est déjà du JSON pur, avec le hasard dedans (`state.rng`) : c'est ce qui rend tout ceci simple.
- `src/logic` ne touche jamais au navigateur (`localStorage`, `window`, l'URL…). Où doit vivre le code qui les utilise ?
- Un lien de partage, c'est exactement un replay (voir le README).

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

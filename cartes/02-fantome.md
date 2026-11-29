---
tier: green
icon: 121
requires: ["00"]
requiresOneOf: []
---

# 🟢 02 — Fantôme

**Méthode** : grill court (5 questions max) → `/implement` → teste en jeu → `/review` → commit

## Objectif

Un fantôme traverse les murs pour hanter le héros. Il n'est pas toujours tangible : parfois, les coups le traversent.

## Critères d'acceptation

- [ ] Le fantôme passe à travers les murs pour rejoindre le héros, sans sortir du niveau.
- [ ] Il est tantôt tangible, tantôt non. Intangible, il ne peut pas être blessé.
- [ ] À l'écran, on voit quand il est intangible ou dans un mur.
- [ ] Les autres monstres ne traversent toujours pas les murs.

## Harnais exigés

- Un **trait nommé** sur la définition du fantôme, lu par l'invariant « no creature stands inside a wall ».
- Un test qui prouve qu'un fantôme intangible ne prend aucun dégât.

## Le moment important

L'invariant « aucune créature dans un mur » va échouer. L'agent va te demander la permission de modifier `tests/helpers/invariants.ts`. **Lis la modification avant d'accepter** :

- ✅ une exception nommée : « sauf les créatures qui ont le trait `ethereal` ».
- ❌ un affaiblissement : supprimer l'invariant, ou ignorer tous les monstres.

## Indices

- `hasTrait` existe déjà dans `tests/helpers/invariants.ts`. Côté moteur, `isFree` (src/logic/movement.ts) est l'endroit où un mur bloque.
- Sprite : n° 121. La transparence se règle avec `globalAlpha` du canvas.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

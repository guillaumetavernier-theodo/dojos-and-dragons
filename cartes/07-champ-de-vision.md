---
tier: yellow
icon: 130
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🟡 07 — Ombres et discrétion

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` → teste en jeu → `/review` → commit

## Objectif

Le donjon plonge dans le noir. Le héros ne voit pas tout, les monstres non plus : on peut se faufiler.

## Critères d'acceptation

- [ ] Le héros ne voit que ce qui est proche et non caché par un mur.
- [ ] Ce qu'il a déjà vu reste affiché, d'une autre façon que ce qu'il voit maintenant.
- [ ] Les monstres réagissent à ce qu'ils voient, pas à ce qu'ils savent.
- [ ] Un objet permet de mieux voir.

## Harnais exigés

- Une propriété, vérifiée sur des parties aléatoires, sur ce que le héros voit toujours.
- Des tests de la vision sur des niveaux ASCII (mur, coin, couloir).

## Indices

- Une fonction pure `visibleCells(map, from, range)` se teste très bien en ASCII. Le calcul est dans `src/logic`, l'affichage dans `src/render`.
- Ce que le héros a déjà vu fait-il partie de l'état du jeu ? (Indice : pense à la sauvegarde, carte 09.)
- Sprite de l'objet qui aide à voir : n° 130, un bâton lumineux.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

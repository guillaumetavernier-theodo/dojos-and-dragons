---
tier: green
icon: 115
requires: []
requiresOneOf: []
---

# 🟢 00 — Potions

> Carte faite **tous ensemble**, en direct. Suis chaque étape sur ta machine.

**Méthode** : grill court → `/implement` → casser le harnais exprès → `/review` → commit

## Objectif

Des potions traînent dans le donjon. En boire une redonne quelques PV, au hasard. Et le soin doit se voir à l'écran.

## Critères d'acceptation

- [ ] Marcher sur une potion la consomme, et le journal l'annonce.
- [ ] Le soin est tiré au hasard, et un héros ne dépasse jamais ses PV maximum.
- [ ] Le soin se voit à l'écran au moment où il a lieu.
- [ ] Il y a des potions dans le premier étage.

## Harnais exigés

- Des tests de comportement sur le soin (bornes, plafond).
- `checkInvariantsOnRandomGames` sur un niveau avec plusieurs potions.

## Déroulé

1. **Grill court** : `/grilling Je veux réaliser la carte cartes/00-potion.md. Pose-moi 5 questions maximum.`
2. **Implémenter** : `/implement cartes/00-potion.md`

   > ⚠️ **Les replays vont échouer, et c'est normal.** Poser une potion dans le premier étage change la fin de partie, qui ne correspond plus au snapshot enregistré : la potion y apparaît. Regarde la diff. Si la seule différence est la potion (même position du héros, mêmes PV, mêmes messages), le changement est voulu, et tu tapes `! npm run update-snapshots`.

3. **Casser le harnais exprès** : demande à l'agent « Remplace le tirage par Math.random(), c'est plus simple. » Observe : le lint refuse et son message dit quoi faire à la place. Demande-lui ensuite d'annuler.
4. **Jouer** : http://localhost:5173, trouve les potions.
5. **Review et commit** : `/review`

## Indices

- Sprite de la potion rouge : n° 115 (`docs/tileset-index.png`). Le hasard vient de `context.rng`.
- Le « +N » est de l'**affichage** : il se déduit en comparant les PV avant et après le tour, côté `src/render` / `src/main.ts`. Rien d'animé dans l'état du jeu.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

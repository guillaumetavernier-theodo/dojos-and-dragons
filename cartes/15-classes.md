---
tier: red
icon: 112
requires: ["00"]
requiresOneOf: ["06", "07", "08", "09", "10", "11"]
---

# 🔴 15 — Les classes de héros

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` ticket par ticket → teste en jeu → `/review` → commit

## Objectif

Au début de la partie, tu choisis ton héros : guerrier, archer ou mage. Chacun se joue différemment, mais le moteur reste le même pour tous.

## Critères d'acceptation

- [ ] Un écran de départ permet de choisir la classe. La partie démarre avec ce héros.
- [ ] Chaque classe a ses PV, sa force et ses objets de départ.
- [ ] Chaque classe a une capacité qui lui est propre, et qui change vraiment la façon de jouer.
- [ ] Ajouter une quatrième classe tient en un fichier, comme un nouveau monstre.
- [ ] La classe fait partie de l'état : une partie se rejoue à l'identique avec la même graine et la même classe.

## Harnais exigés

- Les tests de comportement et les invariants tournent pour chaque classe (tests paramétrés).
- Un replay par classe (graine fixée).
- Des tests sur chaque capacité, y compris ses limites (quand elle ne peut pas servir).

## Indices

- Sprites : guerrier n° 97 (le héros actuel), archer n° 112, mage n° 84. Pour les capacités : arc n° 250, flèche n° 251, bâton du mage n° 129.
- Aujourd'hui, le héros est défini à part (`src/logic/content/hero.ts`). Une classe ressemble beaucoup à une définition de monstre : regarde comment `content/monsters/` est organisé.
- Une capacité est une nouvelle action, comme `use` dans la carte du sac (06), si tu l'as faite. Elle passe par `types.ts`, `step.ts` puis le clavier dans `main.ts`.
- `checkInvariantsOnRandomGames` accepte un `start` : c'est là que la classe entre dans les parties au hasard.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

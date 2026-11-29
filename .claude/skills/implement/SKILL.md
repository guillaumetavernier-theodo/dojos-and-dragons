---
name: implement
description: Implémente une carte ou un ticket : d'abord le harnais (test ou règle), qui échoue tant que la fonctionnalité n'existe pas, puis le code jusqu'à ce que tout passe. Exemples : « implémente la carte 03 », « fais le ticket 02 ».
---

# Implémenter, harnais d'abord

Implémenter UNE carte (`cartes/NN-*.md`) ou UN ticket (`docs/issues/<carte>/issues/NN-*.md`). Lis-le en entier, ainsi que `CLAUDE.md`. En français. À chaque étape, une seule ligne avec son nom et son résultat (« Étape 2 — le test échoue : aucune définition pour `bat` »). Pas de récit, pas de récapitulatif final.

## Étape 0 — Les décisions sont-elles prises ?

Les critères des cartes sont volontairement vagues. Les réponses du grill sont dans la section « Décisions du grill » de la carte, ou dans le PRD et le ticket. S'il manque une décision dont dépend le code (une valeur, un moment, un rendu), **ne l'invente pas** : pose la question, note la réponse dans la carte, puis continue.

## Étape 1 — Le harnais d'abord

Écris le ou les harnais exigés par la carte AVANT le code :

- un test de comportement (`fromAscii` + `play`) pour chaque critère d'acceptation,
- le harnais demandé par la carte (invariant, replay, propriété, règle de lint).

Modifier un fichier du harnais (`tests/helpers/invariants.ts`, `eslint.config.js`…) déclenche une demande de validation. Explique en une phrase pourquoi c'est un ajout ou une exception nommée, et pas un affaiblissement.

## Étape 2 — Le test échoue

Lance `npx vitest run <fichier de test>` et montre la ligne d'échec. Elle doit dire que la fonctionnalité manque (« aucune définition pour `bat` », « attendu 5 PV, reçu 3 »). Si l'échec vient d'ailleurs (import cassé, niveau ASCII mal formé), corrige d'abord le test. Un test qui passe déjà avant le code ne teste rien : corrige-le aussi.

## Étape 3 — Le code, jusqu'à ce que les tests passent

Écris le code le plus simple qui fait passer les tests, en suivant la recette de `CLAUDE.md`. Quand le lint refuse une modification, lis son message : il dit quoi faire. Corrige le code, jamais la règle.

## Étape 4 — Tout le projet passe

Lance `npm run check`. Tout doit passer. Si un replay échoue, explique ce qui a changé comme le décrit `CLAUDE.md`, et laisse décider.

## Étape 5 — Voir la carte en jeu

Explique comment voir la carte en jeu (par exemple : placer le monstre dans `LEVEL_ONE` de `src/logic/level.ts`, puis recharger http://localhost:5173). Propose ensuite `/review`. Ne fais pas de commit : il vient après la review.

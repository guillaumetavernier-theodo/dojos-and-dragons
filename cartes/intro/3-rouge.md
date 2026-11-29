---
step: red
icon: 29
---

# 🔴 Pour aller plus loin

Un boss qui annonce ses coups, des classes, un dragon, tes propres règles de lint, le *mutation testing* : avec ces cartes, tu ne te contentes plus d'utiliser les harnais. Tu les construis, et tu vérifies qu'ils servent.

## La méthode

- Le grill indiqué dans la ligne « Méthode » de la carte pour cadrer, le plus souvent `/grill-with-docs`, comme pour une carte 🟡.
- Pour les grosses cartes (boss, classes, dragon) : `/to-prd` (et tu challenges le PRD), puis `/to-issues` et `/implement` ticket par ticket. La ligne « Méthode » de chaque carte le dit.
- `/harnais` transforme une erreur de l'agent en règle qui l'empêche de revenir (test, invariant, règle de lint ou hook), et la note dans `CATCHES.md`.
- Teste en jeu, puis `/review` et un commit, comme toujours.

## Les notions utiles

- **Une règle de lint custom** vit dans `eslint-rules/`. Par exemple, `health-only-via-combat.js` interdit de modifier `health` hors de `combat.ts`. Elle se teste avec `RuleTester` (code accepté, code refusé, code corrigé), et son message dit quoi faire à la place.
- **Une correction automatique** (`eslint --fix`) ne doit jamais changer ce que fait le code, seulement sa forme.
- **Le mutation testing** (`npm run mutation`, avec Stryker) : l'outil glisse de petites erreurs dans le code (un `<` devient `<=`, une ligne disparaît) et relance les tests. Un mutant qui survit, c'est un bug que tes tests ne verraient pas. Un mutant *équivalent*, qui ne change rien, se déclare avec sa raison au lieu d'être caché.
- **Un boss** : ses attaques annoncées font partie de l'état du jeu, pour que tu puisses les voir à l'écran et les esquiver. L'équilibrage se vérifie avec des graines et des replays, pas à l'œil.

## Les fichiers du harnais

`eslint.config.js`, `eslint-rules/`, `tests/helpers/invariants.ts`, les snapshots, la configuration TypeScript et Vite, `.claude/settings.json` et `.claude/hooks/`. L'agent te demande la permission avant d'y toucher. Une exception se nomme (un `trait`, un commentaire Stryker avec sa raison), et une règle ne s'affaiblit jamais.

## Les erreurs classiques de l'agent

- Une règle de lint trop large, qui bloque aussi du code correct. Il faut des tests de code accepté.
- Un test qui « tue » un mutant sans rien vérifier d'utile.
- Baisser le seuil de mutation pour que la vérification passe.

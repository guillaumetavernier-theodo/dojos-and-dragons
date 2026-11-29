# Glossaire — Dojos & Dragons

## Le jeu

| Terme | Dans le code | Définition |
| --- | --- | --- |
| Héros | `player`, définition `hero` | Le personnage que tu joues. |
| Monstre | `Entity` dans `state.monsters`, `MonsterDefinition` | Une créature qui agit après le héros, à chaque tour. |
| Objet | `Item`, `ItemDefinition` | Posé au sol. Son effet (`onPickup`) se déclenche quand le héros marche dessus, puis il disparaît. |
| Créature | `Entity` | Le héros ou un monstre. |
| Définition | `MonsterDefinition`, `ItemDefinition` | Ce qu'EST un monstre ou un objet : stats, symbole, comportement. Un fichier par définition. |
| Points de vie (PV) | `health`, `maxHealth` | Ce qu'une créature perd en prenant des coups. À 0, elle meurt. |
| Tour | `step(state, action)` | Le héros agit, puis chaque monstre agit. Le compteur `turn` avance de 1. |
| Niveau | `GameMap`, `map` | Les murs, le sol et la sortie d'un étage. Dans les tests, un niveau s'écrit en ASCII. |
| Case | `Position` | Un emplacement du niveau. |
| Étage | (carte 08) | Un niveau du donjon. On descend d'étage en étage. |
| Sortie | case `exit`, `>` | La case qui fait gagner. |
| Contexte | `context` | La boîte à outils passée au contenu : `rng`, `damage`, `heal`, `attack`, `moveBy`, `moveToward`, `log`… |
| Graine | `seed`, `state.rng` | Le nombre qui détermine tout le hasard d'une partie. Même graine + mêmes coups = même partie. |
| Trait | `traits` | Une exception nommée à une règle générale (ex. `ethereal` : traverse les murs). |

## Le dojo

| Terme | Dans le code | Définition |
| --- | --- | --- |
| Carte | `cartes/NN-*.md` | Une fonctionnalité à ajouter au jeu, avec ses critères et le harnais qu'elle exige. |
| Agent | Claude Code, sous-agents | Le programme qui écrit le code sous ta direction. |
| Harnais | lint, test, invariant, hook (`harness` dans le code) | Un mécanisme qui bloque une erreur au lieu d'espérer qu'on ne la fasse pas. |
| Invariant | `tests/helpers/invariants.ts` | Une règle vraie après chaque tour de chaque partie, vérifiée sur des parties aléatoires. |
| Replay | `tests/replays.test.ts` | Un test : graine + coups fixés, on joue, on compare l'état de fin au snapshot. |
| Snapshot | `tests/__snapshots__/` | L'état de fin enregistré qu'un replay compare. |
| Grill | `/grilling`, `/grill-with-docs` | L'agent te pose les questions de conception une par une avant d'écrire le code. |
| PRD | `docs/issues/<carte>/PRD.md` | La fiche qui décrit ce qu'on construit et pourquoi. |
| Ticket | `docs/issues/<carte>/issues/NN-*.md` | Un petit morceau du PRD, vérifiable seul. |
| Review | `/review`, sous-agent `reviewer` | La lecture critique de la diff avant le commit : toi d'abord, puis le reviewer. |
| Lint | `eslint.config.js`, `eslint-rules/` | Un programme qui lit le code sans l'exécuter et refuse les erreurs connues (ex. `Math.random()` dans la logique). |
| Hook | `.claude/hooks/` | Un script que Claude Code lance tout seul à un moment précis : après chaque modification (lint), avant de rendre la main (`npm run check`). |
| Diff | `git diff` | La liste des lignes ajoutées et retirées depuis le dernier commit. |
| Commit | `git commit` | Un instantané du code, enregistré dans l'historique avec un message. Une carte = un commit. |
| Mutation testing | `npm run mutation` (Stryker) | Casser exprès le code (un `<` devient `<=`…) et vérifier qu'un test échoue. Un mutant qui survit = un cas que les tests ne voient pas. |
| ADR | `docs/adr/` | Une décision d'architecture notée en quelques lignes : le choix, et pourquoi. |

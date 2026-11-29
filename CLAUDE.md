# Dojos & Dragons

Un petit jeu de donjon au tour par tour (Vite + TypeScript + Canvas), enrichi carte par carte (`cartes/`). Chaque carte ajoute au moins un harnais. Code en anglais, textes du jeu et docs en français. Glossaire : [CONTEXT.md](CONTEXT.md).

## Le code

- `src/logic/` : la logique, **pure et déterministe**. `step(state, action)` (step.ts) renvoie un nouvel état, et l'état est 100 % JSON.
  - `content/monsters/`, `content/items/` : un fichier par monstre ou objet, enregistré dans l'`index.ts` du dossier.
  - `context.ts` : la boîte à outils passée au contenu (`rng`, `damage`, `heal`, `attack`, `moveBy`, `moveToward`, `log`…).
  - `combat.ts` : le seul endroit où `health` change.
- `src/render/` : l'affichage (canvas). `sprites.ts` associe chaque `definitionId` à un index de `docs/tileset-index.png`.
- `src/main.ts` : clavier → `step` → affichage.
- `tests/` : les tests, avec leur boîte à outils dans `tests/helpers/`.
- `eslint-rules/` : les règles de lint custom.
- `cartes/` : les cartes (en-tête `tier`, `icon`, `requires`, `requiresOneOf`). `cartes/intro/` : une carte d'introduction par étape de l'arbre (en-tête `step`). `deck/` : la page http://localhost:5173/deck/ qui les affiche.

## Ajouter un monstre ou un objet

1. Un fichier `src/logic/content/<monsters|items>/<id>.ts` qui exporte sa définition (voir `slime.ts`).
2. L'ajouter à la liste de l'`index.ts` du dossier.
3. Un sprite dans `src/render/sprites.ts`, un symbole ASCII unique.
4. Ses tests dans `tests/<monsters|items>/<id>.test.ts`.

## Tester

```ts
const start = fromAscii(`
  #######
  #@.s.>#
  #######
`);                                    // @ héros · # mur · . sol · > sortie · symboles des définitions
const end = play(start, "→→.");        // → ← ↑ ↓ (ou R L U D), "." attend
checkInvariantsOnRandomGames({ start: (seed) => fromAscii(map, { seed }) });
expect(toAscii(end)).toMatchSnapshot(); // replay
```

`npm run check` = types + lint + tests. Il doit passer avant de rendre la main.

## Fichiers du harnais (toute modification doit être validée)

`eslint.config.js`, `eslint-rules/`, `tests/helpers/invariants.ts`, `__snapshots__/`, `tsconfig.json`, `vite.config.ts`, `.claude/settings.json`, `.claude/hooks/`. Une exception se nomme (un `trait` sur la définition). Une règle ne s'affaiblit jamais pour faire passer un test qui échoue.

## Dans la conversation

**Sois synthétique.** Personne ne lit toute une conversation. Commence par le résultat (ce qui marche, ce qui casse, ce qu'il reste à décider), en quelques lignes. Pas de récit étape par étape, pas de récapitulatif final. Une seule question à la fois, courte. Tutoie.

**Ce vocabulaire est nouveau.** La première fois qu'un terme technique apparaît (replay, snapshot, invariant, lint, hook, graine, PRD…), y compris dans une question de grill, définis-le en une phrase. Les définitions sont dans `CONTEXT.md`.

**Un replay qui échoue**, en 3 lignes maximum :

1. Ce qui a changé entre le snapshot et la nouvelle fin de partie (ex. « un `p` apparaît dans le niveau, position, PV et messages identiques »).
2. L'avis de l'agent : changement voulu ou bug.
3. La décision à prendre : « Si c'est voulu, tape `! npm run update-snapshots` (je n'ai pas le droit de remplacer un snapshot moi-même). Sinon, je corrige le code. »

**Un nouveau replay** n'a pas encore de snapshot : le test échoue tant qu'il n'est pas enregistré. Montre la fin de partie attendue (`toAscii`), puis demande de taper `! npm run update-snapshots`.

## Les cartes sont volontairement floues

Une carte donne l'intention et ce qui est non négociable. Les choix de conception (combien, quand, comment ça se voit) restent ouverts **exprès** pour le grill : pose ces questions-là au lieu de les trancher. À la fin du grill, note les réponses, une ligne par décision, dans la section « Décisions du grill » de la carte.

## PRD et tickets

- PRD : `docs/issues/<carte>/PRD.md`. Si les outils Claude Docs sont disponibles, aussi un Claude Doc, dont le lien est en tête du fichier.
- Tickets : `docs/issues/<carte>/issues/<NN>-<slug>.md` (« publish to the issue tracker » = créer ce fichier). Pas de triage, pas de labels.
- Décisions : `docs/adr/` (créé au premier ADR). Erreurs de l'agent attrapées par un harnais : `CATCHES.md`.

## Git

Une carte = un commit, après `/review` et un accord explicite.

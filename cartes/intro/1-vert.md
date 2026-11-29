---
step: green
icon: 108
---

# 🟢 Contenu

Un monstre ou un objet, de son comportement jusqu'à l'écran, avec ses tests. Le moteur ne change pas, tu ajoutes des pièces au jeu.

## La méthode

`/grilling` (5 questions max), `/implement`, teste en jeu, puis `/review` et un commit.

Les cartes laissent exprès des points ouverts. « Blessée, elle change de comportement » : à quel seuil, et pour faire quoi ? Le grill sert à trancher ces points avant le code. L'agent te propose une réponse, mais c'est toi qui décides.

## Ajouter un monstre ou un objet

1. Un fichier `src/logic/content/monsters/<id>.ts` (ou `items/`), sur le modèle de `slime.ts`.
2. L'ajouter à l'`index.ts` du dossier.
3. Un sprite dans `src/render/sprites.ts` (les numéros sont dans `docs/tileset-index.png`) et un symbole ASCII unique.
4. Ses tests dans `tests/monsters/<id>.test.ts` (ou `items/`).

## Les notions utiles

- **Définition et entité** : la définition dit ce qu'est un monstre (stats, comportement `act(context)`). L'entité est un monstre précis dans le niveau, avec sa position et ses PV. Elle retrouve sa définition par `definitionId`.
- **Le `context`** : la boîte à outils du contenu. `rng` pour le hasard, `moveBy` et `moveToward` pour bouger (ils vérifient déjà les murs), `attack`, `damage` et `heal` pour les PV, `log` pour le journal.
- **Un comportement qui change** : un monstre endormi, déguisé… a besoin d'un champ dans son entité pour s'en souvenir. Ce champ fait partie de l'état du jeu.
- **L'affichage n'est pas l'état** : une chauve-souris qui oscille ou un « +3 » qui monte se calculent dans `src/render`. Rien d'animé ne va dans l'état.
- **`traits`** : une exception nommée à une règle (`ethereal` traverse les murs). On ne contourne pas la règle, on nomme l'exception.

## Tester le hasard

```ts
const start = fromAscii(map, { seed: 3 });   // graine fixée : le même hasard à chaque fois
const end = play(start, "→.");
expect(end.player.health).toBe(9);
checkInvariantsOnRandomGames({ start: (seed) => fromAscii(map, { seed }) });   // toutes les graines
```

Un bon test peut échouer. Demande-toi quel changement du code le ferait échouer.

## Les erreurs classiques de l'agent

- Modifier `self.position` à la main, et traverser un mur, au lieu d'appeler `context.moveBy`.
- Utiliser `Math.random()`. Le lint le bloque.
- Ranger une animation dans l'état du jeu.
- Oublier une des 4 étapes de la recette, souvent le sprite.

---
paths:
  - "src/logic/content/**"
---

# Ajouter du contenu (monstre, objet)

Suis la recette complète, sans sauter d'étape :

1. **Définition** : `src/logic/content/monsters/<id>.ts` (ou `items/`), sur le modèle de `slime.ts`. Un `id` en anglais minuscule, un `name` en français (affiché), un `symbol` d'un caractère libre (pas `#`, `.`, `>`, `@`, ni un symbole existant).
2. **Enregistrement** : ajouter la définition à la liste de `index.ts` du même dossier.
3. **Sprite** : ajouter `<id>: <index>` dans `src/render/sprites.ts` (indices visibles dans `docs/tileset-index.png`).
4. **Tests** : `tests/monsters/<id>.test.ts` (ou `items/`) avec `fromAscii` + `play`, et `checkInvariantsOnRandomGames` sur un niveau qui contient le nouveau contenu.

Le comportement n'utilise que ce que lui donne `context` (`self`, `state`, `rng`, `attack`, `damage`, `heal`, `moveToward`, `moveBy`, `isFree`, `distance`, `log`). Si un outil manque, l'ajouter à `context.ts` plutôt que d'importer le moteur depuis le contenu.

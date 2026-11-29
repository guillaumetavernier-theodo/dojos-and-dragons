---
paths:
  - "tests/**"
---

# Écrire des tests utiles

- Une situation = un niveau ASCII (`fromAscii`) + des coups (`play(start, "→→.")`) + une attente sur le résultat. Le plus petit niveau qui montre le comportement.
- Le titre d'un test décrit un comportement observable (« le slime attaque le héros quand il est à côté »), pas une fonction.
- Un bon test peut échouer : cherche quelle modification du code le ferait échouer. S'il n'y en a pas, il ne teste rien.
- Couvre les bords : PV déjà au maximum, monstre bloqué par un mur, liste vide, dernier point de vie.
- Le hasard se teste avec une graine fixée (`fromAscii(map, { seed: 3 })`), ou en vérifiant une propriété vraie pour toutes les graines (`checkInvariantsOnRandomGames`).
- Les invariants vivent dans `tests/helpers/invariants.ts`, un fichier du harnais dont toute modification doit être validée. Ajouter un invariant tient en 3 lignes. Affaiblir un invariant existant, jamais.
- Ne mets jamais à jour les snapshots des replays (`toMatchSnapshot`). Si un replay échoue, explique-le comme le dit `CLAUDE.md` (section « Dans la conversation ») et laisse décider.

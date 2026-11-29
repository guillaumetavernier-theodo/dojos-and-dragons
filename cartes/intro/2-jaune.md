---
step: yellow
icon: 89
---

# 🟡 Système

Un sac, des étages, une sauvegarde : ces cartes touchent le cœur du jeu (`types.ts`, `step.ts`, `main.ts`) et plusieurs fichiers à la fois. Un agent qui code directement part dans tous les sens, alors on cadre avant de coder.

## La méthode

1. `/grill-with-docs` : le grill, qui s'appuie aussi sur le vocabulaire du jeu (`CONTEXT.md`) et les décisions déjà prises (`docs/adr/`, créé au fil des grills).
2. `/to-prd` : le PRD, une fiche qui dit ce qu'on construit, ce qu'on ne construit pas et comment on le vérifie. Challenge-le avant d'aller plus loin, c'est lui qui servira de référence.
3. `/to-issues` : le PRD découpé en petits tickets (`docs/issues/<carte>/issues/`), chacun vérifiable seul.
4. `/implement` ticket par ticket, teste en jeu, puis `/review` et un seul commit pour la carte.

## Les notions utiles

- **Un tour** : le héros agit, puis chaque monstre (`step.ts`). Une carte peut ajouter une phase au tour, par exemple des bombes qui explosent. Une nouvelle action (`{ kind: "use", slot }`) passe par `types.ts`, puis `step.ts`, puis le clavier dans `main.ts`.
- **L'état reste du JSON** : tout ce qui compte pour la partie (le sac, l'étage, ce que le héros a déjà vu) vit dans l'état. Sinon, la sauvegarde et les replays le perdent.
- **`step` est pure** : elle travaille sur une copie. Un test gèle l'état reçu (`deepFreeze`) et vérifie qu'il n'a pas bougé.
- **Les replays protègent l'existant** : après un changement de moteur, un replay qui échoue signale que le comportement a changé. Lis la diff pour savoir si c'est voulu ou si c'est une régression.
- **Un nouvel invariant** tient en 3 lignes dans `tests/helpers/invariants.ts`. C'est un fichier du harnais, donc l'agent te demande la permission avant d'y toucher.

## Les erreurs classiques de l'agent

- Tout faire d'un coup, sans tickets, et produire une diff impossible à reviewer.
- Ranger quelque chose d'important hors de l'état (dans `main.ts`, dans une variable globale). La sauvegarde l'oublie.
- Affaiblir un invariant ou remplacer un snapshot pour faire passer les tests. Les hooks l'en empêchent, et c'est toi qui décides.
- Casser les anciennes sauvegardes sans le dire.

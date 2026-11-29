---
step: start
icon: 97
---

# ⭐ Avant de commencer

Tu n'écris pas le code : tu dis à l'agent ce que tu veux, tu réponds à ses questions et tu vérifies ce qu'il produit. Le jeu, les harnais et le vocabulaire sont expliqués dans le README.

## Pendant la carte 00, tu vas voir

- Un replay échouer, parce que la potion apparaît maintenant dans le niveau. C'est normal : lis la diff, puis tape `! npm run update-snapshots`.
- Le lint refuser `Math.random()` et dire quoi utiliser à la place.

## À garder en tête

- Lis le message d'erreur avant de demander à l'agent de corriger.
- Un harnais ne s'affaiblit jamais pour faire passer les tests. L'agent te demande la permission avant d'y toucher : refuse si c'est un affaiblissement.
- Un harnais a attrapé une erreur de l'agent ? Note-la dans `CATCHES.md`.

Un mot ou un bout de code t'échappe ? Tape `/teachme` suivi de ta question (`/teachme le context`, `/teachme pourquoi le replay échoue`).

Entre deux cartes, tape `/clear` pour repartir d'une conversation vide. Le code, lui, reste.

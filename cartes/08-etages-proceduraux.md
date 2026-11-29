---
tier: yellow
icon: 45
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🟡 08 — Descente infinie

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` → teste en jeu → `/review` → commit

## Objectif

La sortie mène à un nouvel étage, généré à partir de la graine. Plus on descend, plus c'est dur.

## Critères d'acceptation

- [ ] Chaque étage est généré : même graine, même étage.
- [ ] Les étages ressemblent à un donjon (salles, passages), avec monstres, objets et une sortie.
- [ ] La difficulté augmente avec la profondeur.
- [ ] Tu sais où tu en es, et ta progression compte.

## Harnais exigés

- Une propriété sur de nombreuses graines et étages : la sortie est toujours atteignable.
- Une seconde propriété de ton choix sur la génération, justifiée.

## Indices

- Si le générateur produit de l'ASCII, `fromAscii` fait le reste, et un étage raté se lit directement dans le message d'erreur.
- Le record est gardé par `src/main.ts`, pas par la logique (le lint t'empêchera de te tromper).

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

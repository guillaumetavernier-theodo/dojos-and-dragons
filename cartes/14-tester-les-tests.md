---
tier: red
icon: 110
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🔴 14 — Tester les tests (mutation testing)

**Méthode** : `/grilling` → `/implement` → `/review` → commit

## Objectif

Un test qui passe ne prouve rien s'il ne peut jamais échouer. Le *mutation testing* casse volontairement le code et vérifie que les tests le remarquent. Ton objectif : boucher les trous du moteur.

## Critères d'acceptation

- [ ] Le mutation testing couvre le cœur du moteur, pas seulement `combat.ts`.
- [ ] Chaque mutant survivant est tué par un test, ou justifié par écrit.
- [ ] Les scores avant / après sont notés dans `CATCHES.md`.

## Harnais exigés

- Un seuil de score qui empêche de régresser.

## Indices

- Le rapport détaillé est dans `reports/mutation/index.html`. Score de départ sur `combat.ts` : environ 59 %.
- Commence par les mutants survivants de `heal` et `damage`.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

---
name: harnais
description: Transforme une erreur de l'agent en règle qui l'empêche de revenir (test, invariant, règle de lint ou hook), et la note dans CATCHES.md. Exemples : « l'agent s'est trompé », « ajoute un harnais ».
---

# Chaque erreur devient une règle

Une erreur de l'agent vient d'être repérée. Le travail : choisir le harnais le plus simple qui l'aurait bloquée, l'écrire et prouver qu'il fonctionne. En français, une étape à la fois.

## 1. Nommer l'erreur

Écris en une phrase ce qui s'est passé et pourquoi c'est un problème (ex. « le soin de la potion dépassait maxHealth »). Fais valider cette phrase avant de continuer.

## 2. Choisir le type de harnais

Propose le plus adapté et dis pourquoi :

| L'erreur… | Harnais | Où |
| --- | --- | --- |
| concerne un cas précis | test de comportement | `tests/…` |
| peut arriver dans n'importe quelle partie | invariant | `tests/helpers/invariants.ts` |
| change le résultat d'une partie connue | replay | `tests/replays.test.ts` |
| se voit dans le code lui-même (un appel interdit, un motif) | règle de lint (`no-restricted-*` ou règle custom) | `eslint.config.js`, `eslint-rules/` |
| est une action de l'agent (une commande, un fichier touché) | hook | `.claude/hooks/` |

Plus un harnais intervient tôt (lint, hook) et plus il est général (invariant), mieux c'est, tant qu'il reste simple.

## 3. Le prouver

1. Écris le harnais. Son message d'erreur dit QUOI FAIRE, pas seulement ce qui est interdit. Le prochain agent le lira comme un prompt.
2. Montre qu'il échoue sur l'erreur d'origine (remets-la temporairement, ou écris un exemple qui la reproduit), puis qu'il passe une fois l'erreur corrigée.
3. Vérifie que `npm run check` passe.

## 4. Consigner

Ajoute une ligne en haut du tableau de `CATCHES.md` : la carte, ce que l'agent a fait, le harnais qui l'a attrapé, ce qui se serait passé sans. C'est la matière du showcase de fin de séance.

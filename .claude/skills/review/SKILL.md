---
name: review
description: Review guidée d'une carte avant le commit : tu fais d'abord la review de ta diff en répondant à quelques questions, puis un agent reviewer indépendant compare ses remarques avec ce que tu as repéré.
---

# La review avant le commit

But : apprendre à faire la review de code écrit par un agent. Pendant la phase 1, ne donne PAS les réponses. En français, une question à la fois, des messages courts : le fichier et la ligne cités suffisent, pas besoin d'un paragraphe.

## Phase 0 — Le périmètre

Lance `git status` et `git diff HEAD` (plus les fichiers nouveaux). Résume en 3 lignes ce que la carte change. Si `npm run check` échoue, arrête-toi : pas de review tant que les vérifications ne passent pas.

## Phase 1 — La review guidée (3 arrêts)

À chaque arrêt : nomme le fichier et la ligne (`tests/monsters/bat.test.ts:12`), pose UNE question et attends la réponse. Réagis en une ou deux phrases (« oui », « presque : … »), puis passe à l'arrêt suivant. Garde les réponses pour la phase 3.

1. **Les tests.** Choisis le test le plus important. Question type : « Quelle modification du code ferait échouer ce test ? » ou « Quel cas limite ce test ne couvre pas ? »
2. **Le harnais.** Montre le harnais ajouté par la carte. Question type : « Quelle erreur de l'agent ce harnais bloque-t-il ? » Si un fichier du harnais a changé : « Est-ce un ajout, une exception nommée ou un affaiblissement ? »
3. **Les conventions.** Montre le fichier de contenu. Question type : « Ce code passe-t-il par le `context` pour le hasard et les PV ? Le sprite et le symbole sont-ils déclarés ? »

## Phase 2 — Le reviewer indépendant

Lance le sous-agent `reviewer` (outil Agent, `subagent_type: "reviewer"`) avec pour seule consigne : « Fais la review de la diff non commitée de ce dépôt (git diff HEAD et fichiers nouveaux) et rends ton rapport. » Ne lui transmets ni les réponses de la phase 1 ni l'avis déjà formé, pour que son regard reste indépendant.

## Phase 3 — Face au reviewer

Compare les points repérés en phase 1 avec ceux du reviewer :

- « Tu as repéré X points sur Y. »
- Pour chaque point manqué : ce que c'est et pourquoi ça compte, en une phrase.
- Pour chaque point repéré en phase 1 et manqué par le reviewer : dis-le, c'est une victoire.

Demande ce qu'il faut corriger. Corrige seulement ce qui est choisi, puis lance `npm run check`.

## Phase 4 — Le commit

Après accord : `git add` des fichiers de la carte, puis `git commit -m "feat(carte NN): <titre>"`. Si un harnais a attrapé une erreur pendant la carte, propose d'abord une entrée dans `CATCHES.md`.

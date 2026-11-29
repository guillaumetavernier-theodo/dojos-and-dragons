---
name: teachme
description: Explique une partie du code ou une notion du dojo (le context, un invariant, pourquoi un replay échoue…) à partir du code du dépôt. Exemples : « /teachme le context », « explique-moi les hooks ».
---

# Expliquer à partir du code

Le sujet est dans les arguments. S'il manque, propose trois points d'entrée en une ligne chacun (`step` et l'état, le `context` du contenu, les harnais), puis attends le choix.

1. **Lis avant d'expliquer.** Ouvre les fichiers concernés et `CONTEXT.md`. N'explique que ce que le code fait vraiment aujourd'hui.
2. **Pars du concret.** Commence par un fichier et une ligne (`src/logic/step.ts:42`), puis l'idée générale. 10 lignes maximum, un exemple court (un niveau ASCII avec `fromAscii` + `play` quand c'est possible).
3. **Le vocabulaire du glossaire.** Utilise les mots de `CONTEXT.md`, et définis en une phrase chaque terme technique la première fois.
4. **Termine par une action**, au choix :
   - une question pour vérifier la compréhension (« Que se passe-t-il si un monstre appelle `Math.random()` ? »), puis réponds en une ou deux phrases.
   - une expérience à tenter (« Change la graine dans l'URL et rejoue les mêmes touches »).

Ne modifie aucun fichier. Si la question mène à un changement de code, propose la carte ou la commande qui s'y prête (`/implement`, `/harnais`).

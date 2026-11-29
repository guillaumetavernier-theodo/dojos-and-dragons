# Dojos & Dragons

https://github.com/user-attachments/assets/1fcef6a7-c3c1-4b68-80ab-ac016b2d3a84


▶ [La bande-annonce (31 s)](docs/bande-annonce.mp4)

Dans ce dojo, tu vas pouvoir enrichir un jeu d'exploration de donjon au tour par tour. Tu ne vas pas écrire le code toi-même, tu dois guider un agent pour implémenter de nouvelles fonctionnalités : un monstre, une potion, un boss…

À la fin de ce dojo, tu auras pris trois réflexes :

1. **Cadrer avant de coder** : sans indication, l'agent ne peut pas deviner ton intention. Fais-toi interroger, décris ce que tu attends, et découpe en étapes que tu peux vérifier une à une.
2. **Transformer chaque erreur de l'agent en règle** : l'agent peut oublier une consigne écrite dans `CLAUDE.md`, mais pas une règle de lint, un hook ou un test. Tant qu'ils échouent, l'agent voit l'erreur et la corrige lui-même, jusqu'à ce que tout passe.
3. **Vérifier ce que l'agent produit** : quand l'agent a fini, teste toi-même la fonctionnalité. Se comporte-t-elle comme tu l'imaginais ? Corrige ce qui cloche, puis cherche pourquoi l'agent s'est trompé, pour mieux le guider la prochaine fois.

Un mot inconnu (lint, hook, diff, replay…) ? Demande à ton agent de te l'expliquer avec `/teachme` (ex. `/teachme c'est quoi un invariant`).

Les fonctionnalités à ajouter sont des cartes, dans le dossier [`cartes/`](cartes/).

---

## 1. Installation

Tu utilises Claude Code dans le terminal, avec une clé API Anthropic qui t'est fournie.

### 1.1 Installer Claude Code et configurer la clé

Ouvre ChatGPT ou Claude dans ton navigateur, colle le prompt ci-dessous et suis ses instructions.

<details>
<summary>Prompt d'installation, à coller dans ChatGPT ou Claude (web)</summary>

```
Tu es un assistant technique patient et pédagogue.

Aide-moi à installer et configurer Claude Code avec une clé API Anthropic que je possède déjà.

Règles :

* Une seule étape à la fois.
* Attends ma réponse avant de continuer.
* Adapte-toi à Mac, Linux ou Windows.
* Vérifie d'abord si Claude Code est déjà installé.
* Ne me demande jamais de partager ma clé API dans le chat.
* Explique brièvement chaque commande avant de me demander de l'exécuter.
* Si tu me poses une question, explique comment trouver la réponse.

Objectif :

1. Vérifier si Claude Code est installé.
2. L'installer si nécessaire.
3. Configurer la clé API.
4. Vérifier qu'elle fonctionne.
5. Lancer Claude Code dans un dossier de test.

Important :

* Explique qu'une variable d'environnement est généralement limitée à la session de terminal en cours.
* À la fin, résume les étapes à refaire pour démarrer une nouvelle session Claude Code.
* Explique aussi que l'utilisation d'une clé API Anthropic génère des coûts sur le compte associé à cette clé.

Commence par me demander si je suis sur Mac, Linux ou Windows et si Claude Code est déjà installé.
```

</details>

**Ne colle jamais ta clé API dans le chat web** : tu la saisis seulement dans ton terminal.

### 1.2 Récupérer et lancer le jeu

1. Crée un dossier `dojo` sur ton Bureau et ouvre un terminal dedans (tape `cd `, puis glisse le dossier dans le terminal).
2. Lance Claude Code avec ta clé :
   ```bash
   # macOS / Linux
   export ANTHROPIC_API_KEY="colle-ta-clé-ici"
   claude
   ```
   ```powershell
   # Windows (PowerShell)
   $env:ANTHROPIC_API_KEY="colle-ta-clé-ici"
   claude
   ```
3. Copie l'adresse de la page GitHub de ce dépôt. Colle ce message dans Claude Code, ajoute l'adresse à la fin, et accepte les commandes qu'il propose :

   > Installe Node.js version 26 ou plus si je ne l'ai pas déjà, de la manière la plus simple pour ma machine. Ensuite, clone dans un dossier `dojos-and-dragons` le dépôt dont l'adresse suit ce message et installe ses dépendances. Explique-moi au fur et à mesure ce que tu fais, en français.

4. Quitte Claude Code (`/exit`), puis relance-le dans le dossier du jeu :
   ```bash
   cd dojos-and-dragons
   claude
   ```
5. Ouvre un deuxième terminal dans le dossier `dojo`, comme à l'étape 1, et lance le jeu. Laisse ce terminal ouvert pendant toute la séance :
   ```bash
   cd dojos-and-dragons
   npm run dev
   ```
6. Ouvre http://localhost:5173 et joue une partie : flèches (ou ZQSD) pour bouger, fonce dans un monstre pour l'attaquer, trouve la sortie.
7. Ouvre http://localhost:5173/deck/ : c'est là que tu choisis tes cartes, que tu copies la commande de départ et que tu coches les critères. Ta progression reste dans ton navigateur.

---

## 2. L'architecture

```
clavier ─► src/main.ts ─► step(état, action) ─► nouvel état ─► src/render/ affiche
                              │
                              ├─ le héros agit        bouge, attaque, ramasse un objet
                              │                       (src/logic/content/items/<id>.ts)
                              └─ chaque monstre agit  src/logic/content/monsters/<id>.ts
                                                      via le context : rng, moveToward, attack…
                                                      (les PV ne changent que dans combat.ts)

autour, les harnais :
  tests/                 fromAscii → play → expect, invariants, replays
  eslint-rules/          les règles de lint custom
  .claude/hooks/         ce que Claude Code vérifie tout seul
```

- **`src/logic/` gère les règles du jeu, `src/render/` gère l'affichage**, et les deux ne se mélangent jamais. `step` ne modifie jamais l'état qu'elle reçoit, et l'état est du JSON pur.
- **Le hasard est rejouable** : il vient d'une graine choisie au début de la partie. Même graine + mêmes touches = même partie (essaie http://localhost:5173/?seed=42).
- **Les tests se lisent comme le jeu** : une situation s'écrit comme un niveau ASCII.
  ```ts
  const start = fromAscii(`
    #######
    #@.s.>#
    #######
  `);
  const end = play(start, "→→.");   // deux pas à droite, puis attendre
  ```

`npm run check` lance les types, le lint et les tests. Tout doit passer.

Le vocabulaire du projet est défini dans [`CONTEXT.md`](CONTEXT.md).

**Un replay est un test qui rejoue une partie fixée** (même graine, mêmes coups) et compare sa fin au *snapshot*, la fin de partie enregistrée dans `tests/__snapshots__/`. **Quand un replay échoue**, c'est que ton code a changé la fin de cette partie, ce qui n'est pas forcément un bug. L'agent te montre le snapshot et la nouvelle fin de partie, et tu juges :

- si le changement est voulu (tu as posé une potion dans le niveau, elle apparaît maintenant), tape `! npm run update-snapshots` dans Claude Code pour enregistrer le nouveau snapshot (`!` veut dire que tu lances la commande toi-même).
- s'il n'est pas voulu (par exemple le héros qui perd des PV alors qu'il ne devrait pas), c'est un bug : demande à l'agent de corriger le code.

L'agent n'a pas le droit de remplacer un snapshot lui-même : sinon, il pourrait changer un comportement qui marchait et enregistrer ce changement sans que tu l'aies voulu.

---

## 3. Les harnais déjà en place

Un agent fait des erreurs, souvent les mêmes. Chaque harnais ci-dessous en bloque une, sans que tu aies rien à faire.

| Harnais | Ce qu'il bloque |
| --- | --- |
| Lint : `Math.random` et `Date` interdits dans `src/logic` | une partie qui n'est plus rejouable |
| Lint : pas de code du navigateur (`document`, `window`, `localStorage`…) dans `src/logic` | la logique mélangée à l'affichage |
| Lint custom : `health` ne change que dans `combat.ts` | des PV négatifs, une mort mal gérée |
| Lint : pas de `any`, de `it.skip`, de test sans `expect`, ni de `// eslint-disable` | les raccourcis de l'agent pour qu'un test ou le lint passe sans corriger le vrai problème : désactiver le test, la règle, ou le typage |
| Invariants, vérifiés après chaque tour, sur 100 parties au hasard | les bugs dans des situations auxquelles personne n'a pensé |
| Replays : graine et coups fixés, fin de partie enregistrée | les changements de comportement silencieux |
| Hook : lint du fichier après chaque modification | la même erreur recopiée dans 10 fichiers |
| Hook : `npm run check` avant que l'agent s'arrête | « C'est fini ! » alors que des tests échouent |
| Hook : refus de mettre à jour un snapshot ou de supprimer un test | corriger le test au lieu du code |
| Hook : l'agent te demande la permission avant de toucher un fichier du harnais | affaiblir une règle pour faire passer les tests |

Le message d'erreur d'un harnais sert de prompt : il dit à l'agent quoi faire à la place (« utilise `context.rng.integer(1, 4)` »), pas seulement ce qui est interdit.

---

## 4. La méthode, carte par carte

Le deck (http://localhost:5173/deck/) montre toutes les cartes et ta progression :

1. Choisis une carte et passe-la en **En cours**.
2. Copie sa commande de départ et colle-la dans Claude Code.
3. Coche chaque critère une fois vérifié, puis passe la carte en **Faite**.

![Le deck : l'arbre des cartes](docs/deck.png)

Commence par la carte 00. Chaque carte a ensuite une couleur : 🟢 une fonctionnalité complète, 🟡 un système qui change le moteur, 🔴 pour aller plus loin, 🃏 ta propre idée. Fais au moins une 🟢 avant une 🟡. Dans le deck, chaque couleur a sa carte d'introduction, avec la méthode et les notions du code utiles à ce moment-là.

Avec un agent, une fonctionnalité complète (logique, affichage, tests) s'écrit vite. Ce qui prend du temps, c'est de bien cadrer et de bien vérifier.

```
carte ─► grill ─► (🟡 🔴 : PRD ─► tickets) ─► /implement ─► teste en jeu ─────► /review ─► commit
         tu réponds                            │                                 ta review,
         aux questions                         ├─ 1. le test d'abord             puis le
                                               ├─ 2. il échoue : la fonction-    reviewer
                                               │     nalité n'existe pas encore  compare
                                               └─ 3. le code, jusqu'à ce que tout passe
                                                     (les hooks lancent le lint
                                                      et npm run check)
```

| Étape | 🟢 | 🟡 🔴 | À quoi ça sert |
| --- | --- | --- | --- |
| Se faire griller : `/grilling` ou `/grill-with-docs` | 5 questions max | séance complète | L'agent te pose les questions qu'il trancherait sinon seul, souvent mal. |
| Écrire le PRD : `/to-prd` | — | 🟡 oui, 🔴 selon la carte | Une fiche qui décrit ce qu'on construit et pourquoi. Tu la challenges avant de découper. |
| Découper : `/to-issues` | — | 🟡 oui, 🔴 selon la carte | De petits tickets vérifiables un par un. |
| Implémenter : `/implement` | oui | ticket par ticket s'il y en a | D'abord le test, qui échoue tant que la fonctionnalité n'existe pas. Ensuite le code, jusqu'à ce que le test passe. |
| Tester en jeu | oui | oui | Joue et vérifie que la fonctionnalité se comporte comme tu l'imaginais. Si ce n'est pas le cas, cherche pourquoi l'agent s'est trompé. |
| Review : `/review` | oui | oui | Tu fais la review de la diff en répondant à des questions, puis un agent reviewer indépendant compare ses remarques aux tiennes. |
| Faire un commit | oui | oui | Une carte = un commit = un bouton « annuler » si l'agent part dans la mauvaise direction. |

Entre deux cartes, tape `/clear` : la conversation repart de zéro, le code et les commits restent.

Un harnais a attrapé une erreur de l'agent ? Note-la dans `CATCHES.md`. Aucun harnais ne l'a attrapée ? Lance `/harnais` pour en créer un.

---

## Crédits

Graphismes : [Tiny Dungeon](https://kenney.nl/assets/tiny-dungeon) et [Tiny Town](https://kenney.nl/assets/tiny-town) par Kenney (CC0), réunis dans `public/assets/tileset.png` (n° 0 à 131 : Tiny Dungeon, n° 132 à 263 : Tiny Town, tous numérotés dans `docs/tileset-index.png`). Licences : `public/assets/LICENSE-kenney-tiny-dungeon.txt` et `public/assets/LICENSE-kenney-tiny-town.txt`.

Skills `grilling`, `grill-with-docs`, `to-prd`, `to-issues` et `domain-modeling` : adaptées de [mattpocock/skills](https://github.com/mattpocock/skills) par Matt Pocock (MIT). Licence : `.claude/skills/LICENSE-mattpocock-skills.txt`.

Braise, le dragon de la carte 17 (`public/assets/braise.png`) : dessiné pour le dojo.

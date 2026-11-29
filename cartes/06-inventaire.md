---
tier: yellow
icon: 239
requires: ["00"]
requiresOneOf: ["01", "02", "03", "04", "05"]
---

# 🟡 06 — Sac et bombes

**Méthode** : `/grill-with-docs` → `/to-prd` (et tu challenges le PRD) → `/to-issues` → `/implement` ticket par ticket → teste en jeu → `/review` → commit

## Objectif

Le héros garde ses trouvailles dans un sac et choisit quand s'en servir. Un nouvel objet, la bombe, en montre l'intérêt.

## Critères d'acceptation

- [ ] Les objets ramassés vont dans un sac de taille limitée, visible à l'écran.
- [ ] Tu choisis quand utiliser un objet, et tu peux t'en débarrasser.
- [ ] Une bombe permet de blesser plusieurs créatures, avec un risque pour le héros.
- [ ] Utiliser le sac ne casse ni les tours ni les replays existants.

## Harnais exigés

- Un replay qui ramasse, range puis utilise des objets.
- Un nouvel invariant sur le contenu du sac.

## Indices

- Une nouvelle action (`{ kind: "use", slot: … }`) touche `types.ts`, `step.ts` et `main.ts` : c'est une carte « système », le moteur change.
- Sprites : bombe n° 237, sac n° 239.

## Décisions du grill

_L'agent note ici tes réponses au grill. `/implement` et `/review` s'en servent ensuite comme référence._

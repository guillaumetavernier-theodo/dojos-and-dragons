---
paths:
  - "src/logic/**"
---

# Règles de la logique du jeu

- `step` reçoit un état et en renvoie un nouveau. Elle travaille sur une copie (`structuredClone`) : le reste de `src/logic` modifie librement cette copie, jamais un état reçu de l'extérieur.
- L'état reste du JSON pur : nombres, textes, tableaux, objets simples. Une entité pointe vers sa définition par `definitionId`, et le comportement vit dans la définition.
- Le hasard passe par `context.rng` (`integer`, `chance`, `pick`, `float`), dont l'état est dans `state.rng`. C'est ce qui rend les parties rejouables.
- Les PV changent via `context.damage` / `context.heal` (ou `combat.ts`), qui bornent entre 0 et `maxHealth` et gèrent la mort.
- Un message affiché dans le journal passe par `context.log` (en français).
- Lisibilité : noms complets (`context`, `definition`, `position`, pas d'abréviation sauf `rng`), fonctions courtes, commentaires qui expliquent le **pourquoi**. Le moteur entier doit rester lisible par quelqu'un qui découvre le projet.
- Un comportement spécial (traverser les murs, voler…) se déclare par un `trait` sur la définition, et le code qui applique la règle générale lit ce trait.

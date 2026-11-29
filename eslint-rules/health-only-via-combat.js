/**
 * Custom ESLint rule: `health` may only be changed inside src/logic/combat.ts.
 *
 * Why: combat.ts keeps health between 0 and maxHealth and handles death.
 * Writing `monster.health -= 3` anywhere else skips both. This is the kind of
 * mistake an agent makes when it takes the shortest path, so we turn it into
 * a rule that fails loudly and says what to do instead.
 *
 * How a rule works: ESLint walks the code's syntax tree and calls our
 * functions on the nodes we ask for (here, assignments and ++ / --).
 * Explore the tree of any snippet at https://astexplorer.net (parser: espree).
 */

const ALLOWED_FILE = "src/logic/combat.ts";

/** @type {import("eslint").Rule.RuleModule} */
export const healthOnlyViaCombat = {
  meta: {
    type: "problem",
    docs: { description: "Health changes only go through combat.ts (damage / heal)." },
    schema: [],
    messages: {
      directWrite:
        "Ne modifie pas `health` directement. Utilise context.damage(cible, montant) ou context.heal(cible, montant) : " +
        "combat.ts garde les PV entre 0 et maxHealth et gère la mort. (Pour une entité qui vient d'être créée, passe par entities.ts.)",
    },
  },
  create(context) {
    const filename = context.filename.replaceAll("\\", "/");
    if (filename.endsWith(ALLOWED_FILE)) return {};

    /** True for `something.health` (not `something["health"]`, not `health` alone). */
    const isHealthProperty = (node) =>
      node.type === "MemberExpression" &&
      !node.computed &&
      node.property.type === "Identifier" &&
      node.property.name === "health";

    return {
      AssignmentExpression(node) {
        if (isHealthProperty(node.left)) context.report({ node, messageId: "directWrite" });
      },
      UpdateExpression(node) {
        if (isHealthProperty(node.argument)) context.report({ node, messageId: "directWrite" });
      },
    };
  },
};

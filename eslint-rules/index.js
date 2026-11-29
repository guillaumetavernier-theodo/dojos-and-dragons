/**
 * The project's own ESLint rules, used in eslint.config.js as "dungeon/<rule>".
 * Card 13 adds a new one here.
 */
import { healthOnlyViaCombat } from "./health-only-via-combat.js";

export default {
  meta: { name: "eslint-plugin-dungeon" },
  rules: {
    "health-only-via-combat": healthOnlyViaCombat,
  },
};

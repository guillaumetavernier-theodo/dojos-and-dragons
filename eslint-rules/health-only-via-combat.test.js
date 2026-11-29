/**
 * A lint rule is code, so it gets tests: what it must report ("invalid")
 * and what it must leave alone ("valid").
 */
import { RuleTester } from "eslint";
import { describe, it } from "vitest";
import { healthOnlyViaCombat } from "./health-only-via-combat.js";

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const ruleTester = new RuleTester();

ruleTester.run("health-only-via-combat", healthOnlyViaCombat, {
  valid: [
    { code: "target.health -= amount;", filename: "/project/src/logic/combat.ts" },
    { code: "target.health -= amount;", filename: "C:\\project\\src\\logic\\combat.ts" },
    { code: "const ratio = monster.health / monster.maxHealth;", filename: "/project/src/logic/content/monsters/bat.ts" },
    { code: "const monster = { health: 3, maxHealth: 3 };", filename: "/project/src/logic/entities.ts" },
    { code: "context.damage(monster, 3);", filename: "/project/src/logic/content/items/bomb.ts" },
  ],
  invalid: [
    { code: "monster.health -= 3;", filename: "/project/src/logic/content/monsters/bat.ts", errors: [{ messageId: "directWrite" }] },
    { code: "picker.health = picker.maxHealth;", filename: "/project/src/logic/content/items/potion.ts", errors: [{ messageId: "directWrite" }] },
    { code: "self.health++;", filename: "/project/src/logic/content/monsters/troll.ts", errors: [{ messageId: "directWrite" }] },
    { code: "state.player.health += 2;", filename: "/project/src/logic/step.ts", errors: [{ messageId: "directWrite" }] },
  ],
});

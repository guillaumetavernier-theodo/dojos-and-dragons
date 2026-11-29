/**
 * LINT RULES = harness that runs on every edit.
 *
 * Each rule blocks a mistake an agent (or a developer) makes for real, and its
 * message says what to do instead: an error message is a prompt for the agent.
 *
 * This file is part of the harness: Claude Code asks for approval before
 * changing it. `// eslint-disable` comments are switched off (noInlineConfig):
 * an exception to a rule is written here, visibly, and approved.
 */
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";
import dungeon from "./eslint-rules/index.js";

const DETERMINISM =
  "La logique du jeu doit être déterministe (même graine = même partie). Utilise context.rng (ex. context.rng.integer(1, 4)), voir src/logic/rng.ts.";
const CONTENT_VIA_CONTEXT =
  "Un monstre ou un objet n'importe pas le moteur : il agit à travers son context (damage, heal, moveBy, rng, log…), voir src/logic/context.ts.";
const PURE_LOGIC =
  "src/logic ne touche jamais au navigateur ni à l'affichage : elle calcule un nouvel état, src/render l'affiche. Déplace ce code dans src/render ou src/main.ts.";

export default defineConfig(
  { ignores: ["dist/", "node_modules/", "reports/", ".stryker-tmp/", ".claude/worktrees/"] },

  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedInlineConfigs: "error",
    },
  },

  js.configs.recommended,
  tseslint.configs.strict,

  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: { globals: { ...globals.node } },
  },

  {
    files: ["src/**/*.ts"],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { dungeon },
    rules: {
      "dungeon/health-only-via-combat": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": "error",
    },
  },

  {
    files: ["src/logic/**/*.ts"],
    rules: {
      "no-restricted-properties": ["error", { object: "Math", property: "random", message: DETERMINISM }],
      "no-restricted-globals": [
        "error",
        { name: "Date", message: DETERMINISM },
        { name: "performance", message: DETERMINISM },
        { name: "window", message: PURE_LOGIC },
        { name: "document", message: PURE_LOGIC },
        { name: "localStorage", message: PURE_LOGIC },
        { name: "console", message: "Pas de console dans la logique : utilise context.log(message) pour le journal du jeu." },
      ],
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["**/render/**", "**/main"], message: PURE_LOGIC }] },
      ],
    },
  },

  {
    files: ["src/logic/content/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["**/render/**", "**/main"], message: PURE_LOGIC },
            { group: ["../../*", "!../../context"], allowTypeImports: true, message: CONTENT_VIA_CONTEXT },
          ],
        },
      ],
    },
  },

  {
    files: ["tests/**/*.ts", "eslint-rules/**/*.test.js"],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-disabled-tests": "error",
      "vitest/no-focused-tests": "error",
      "vitest/expect-expect": ["error", { assertFunctionNames: ["expect", "checkInvariantsOnRandomGames", "ruleTester.run"] }],
    },
  },
);

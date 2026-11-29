/**
 * When the agent is about to hand back: run the full check (types, lint, tests).
 * If anything is red, the agent may not declare itself done: it keeps working.
 *
 * Two safety valves:
 * - nothing changed since the last commit apart from texts (.md, cartes/, docs/)
 *   → no check (fast answers while grilling or discussing);
 * - `stop_hook_active` is true when the agent was already sent back once: we let it
 *   stop, so it can explain a deliberate red (a test written before the code)
 *   instead of looping forever.
 */
import { spawnSync } from "node:child_process";
import { lastLines, projectDir, readEvent, runNodeTool } from "./lib.mjs";

const event = await readEvent();
if (event.stop_hook_active) process.exit(0);

const status = spawnSync("git", ["status", "--porcelain", "--", ".", ":!*.md", ":!cartes", ":!docs"], {
  cwd: projectDir,
  encoding: "utf8",
});
const gitWorks = status.status === 0;
if (gitWorks && status.stdout.trim() === "") process.exit(0);

const checks = [
  { name: "types (tsc)", script: "node_modules/typescript/bin/tsc", args: ["--noEmit"] },
  { name: "lint (eslint)", script: "node_modules/eslint/bin/eslint.js", args: [".", "--max-warnings=0"] },
  { name: "tests (vitest)", script: "node_modules/vitest/vitest.mjs", args: ["run"] },
];

for (const check of checks) {
  const result = runNodeTool(check.script, check.args);
  if (result.missing) {
    process.stdout.write(JSON.stringify({ decision: "block", reason: result.output }));
    process.exit(0);
  }
  if (!result.ok) {
    process.stdout.write(
      JSON.stringify({
        decision: "block",
        reason: [
          `La vérification complète (npm run check) échoue sur : ${check.name}.`,
          "Pas d'arrêt tant qu'une vérification échoue : corrige la cause (pas le test, pas la règle).",
          "Si cet échec est voulu (test écrit avant le code), dis-le explicitement.",
          "",
          lastLines(result.output, 50),
        ].join("\n"),
      }),
    );
    process.exit(0);
  }
}
process.exit(0);

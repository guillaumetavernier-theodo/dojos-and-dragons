/**
 * Shared helpers for the hooks. Hooks are small Node scripts (not bash) so
 * they work the same on macOS, Linux and Windows.
 *
 * Claude Code sends the hook a JSON description of the event on stdin.
 * Docs: https://code.claude.com/docs/en/hooks
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

export const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();

export async function readEvent() {
  let input = "";
  for await (const chunk of process.stdin) input += chunk;
  return input.trim() === "" ? {} : JSON.parse(input);
}

/** Path relative to the project, with forward slashes, e.g. "src/logic/step.ts". */
export function relativePath(filePath) {
  return path.relative(projectDir, path.resolve(projectDir, filePath)).replaceAll("\\", "/");
}

const MISSING_DEPENDENCIES = "Dépendances manquantes : lance `npm install`.";

/** Runs a tool installed in node_modules with the current Node, no shell needed. */
export function runNodeTool(scriptPath, args) {
  if (!existsSync(path.join(projectDir, scriptPath))) return { ok: false, missing: true, output: MISSING_DEPENDENCIES };
  const result = spawnSync(process.execPath, [path.join(projectDir, scriptPath), ...args], {
    cwd: projectDir,
    encoding: "utf8",
    env: { ...process.env, FORCE_COLOR: "0", NO_COLOR: "1" },
  });
  return { ok: result.status === 0, missing: false, output: `${result.stdout ?? ""}${result.stderr ?? ""}`.trim() };
}

export function lastLines(text, count) {
  return text.split("\n").slice(-count).join("\n");
}

/** Answer to a PreToolUse event: "allow", "deny" or "ask" for approval. */
export function decide(permissionDecision, permissionDecisionReason) {
  process.stdout.write(
    JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision, permissionDecisionReason } }),
  );
  process.exit(0);
}

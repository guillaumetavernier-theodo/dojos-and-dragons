import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/** Runs the hook on a Bash command, as Claude Code does. */
function verdict(command) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL("block-cheats.mjs", import.meta.url))], {
    input: JSON.stringify({ tool_input: { command } }),
    encoding: "utf8",
  });
  return result.stdout.includes('"deny"') ? "deny" : "allow";
}

describe("block-cheats hook", () => {
  it.each([
    "npx vitest run -u",
    'npx vitest run "-u"',
    "npm test -- -u",
    "npm run test -- --update",
    "npm run update-snapshots",
    "git commit --no-verify -m wip",
    "rm -rf tests/monsters",
    "rm tests/__snapshots__/replays.test.ts.snap",
    "cd src && rm -r ../eslint-rules",
    "git reset --hard",
    "git checkout -- src/logic/step.ts",
  ])("stops %s", (command) => {
    expect(verdict(command)).toBe("deny");
  });

  it.each([
    'git commit -m "test: no more npx vitest -u in docs"',
    'git commit -m "docs: explain why we never use --no-verify"',
    'git commit -m "feat(carte 05): potion" -m "rm the old tests"',
    "git commit -m \"$(cat <<'EOF'\nfeat: rm tests/old\n\nnpm test -- -u\nEOF\n)\"",
    'echo "Si voulu, tape : npm test -- -u"',
    'echo "Si voulu, tape : npm run update-snapshots"',
    "npm test 2>&1 | sort -u",
    'grep -rn "rmdir" tests',
    "rm dist/test.html",
    "rm -f coverage/tests-report.html",
    "npx vitest run tests/monsters",
  ])("lets %s through", (command) => {
    expect(verdict(command)).toBe("allow");
  });
});

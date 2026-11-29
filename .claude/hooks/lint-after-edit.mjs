/**
 * After each file edit: lint THAT file and show the errors to the agent.
 *
 * Only the lint, not the tests: when writing a test first, the test is
 * supposed to be red for a while. The full check runs when Claude wants to
 * stop (check-before-stop.mjs).
 *
 * Exit code 2 = "blocking feedback": Claude reads stderr and fixes the file.
 */
import { existsSync } from "node:fs";
import { lastLines, projectDir, readEvent, relativePath, runNodeTool } from "./lib.mjs";
import path from "node:path";

const event = await readEvent();
const filePath = event.tool_input?.file_path;
if (typeof filePath !== "string" || !/\.(ts|js|mjs)$/.test(filePath)) process.exit(0);

const file = relativePath(filePath);
if (file.startsWith("..") || file.startsWith("node_modules/") || !existsSync(path.join(projectDir, file))) process.exit(0);

const lint = runNodeTool("node_modules/eslint/bin/eslint.js", ["--max-warnings=0", "--no-warn-ignored", file]);
if (lint.ok) process.exit(0);
if (lint.missing) {
  process.stderr.write(lint.output);
  process.exit(2);
}

process.stderr.write(
  [
    `Le lint refuse ${file}. Corrige le code (sans affaiblir la règle) :`,
    "",
    lastLines(lint.output, 40),
  ].join("\n"),
);
process.exit(2);

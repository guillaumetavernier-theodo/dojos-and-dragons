/**
 * Before an edit to a harness file: ask for approval.
 *
 * An agent stuck on a red test or a lint error is tempted to weaken the rule
 * instead of fixing the code. Changing the harness can be legitimate (a new
 * invariant, a named exception for a ghost), but it is not the agent's call.
 */
import { decide, readEvent, relativePath } from "./lib.mjs";

const PROTECTED = [
  { pattern: /^eslint\.config\.js$/, what: "la configuration du lint" },
  { pattern: /^eslint-rules\//, what: "une règle de lint custom" },
  { pattern: /^tests\/helpers\/invariants\.ts$/, what: "la liste des invariants" },
  { pattern: /(^|\/)__snapshots__\//, what: "un snapshot de replay" },
  { pattern: /^tsconfig\.json$/, what: "la configuration TypeScript" },
  { pattern: /^vite\.config\.ts$/, what: "la configuration des tests" },
  { pattern: /^\.claude\/(settings\.json|hooks\/)/, what: "les hooks de Claude Code" },
];

const event = await readEvent();
const filePath = event.tool_input?.file_path ?? event.tool_input?.notebook_path;
if (typeof filePath !== "string") process.exit(0);

const file = relativePath(filePath);
const harnessFile = PROTECTED.find(({ pattern }) => pattern.test(file));
if (harnessFile === undefined) process.exit(0);

decide(
  "ask",
  `HARNAIS : l'agent veut modifier ${harnessFile.what} (${file}). ` +
    "Accepte seulement si c'est un ajout ou une exception nommée et justifiée, jamais pour faire passer un test qui échoue.",
);

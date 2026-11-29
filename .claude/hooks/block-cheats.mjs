/**
 * Before a shell command: stop the classic shortcuts to a fake green and
 * explain the right way. Text the command only carries (a commit message, an
 * echo, a heredoc) is ignored: mentioning `-u` is not running it.
 */
import { decide, readEvent } from "./lib.mjs";

// Stays within one command: stops at ; & | or a new line.
const SAME_COMMAND = String.raw`[^;&|\n]*`;
// Start of a command: beginning of the line, or after ; & | (.
const COMMAND_START = String.raw`(?:^|[;&|(]\s*)(?:sudo\s+)?`;

const CHEATS = [
  {
    pattern: new RegExp(
      String.raw`\b(vitest|npm\s+(run\s+)?test)\b${SAME_COMMAND}(\s-u\b|\s--update\b)|\bnpm\s+run\s+update-snapshots\b`,
      "m",
    ),
    reason:
      "L'agent ne remplace pas un snapshot. Montre ce qui a changé et laisse décider : " +
      "si le changement est voulu, `! npm run update-snapshots` se tape à la main.",
  },
  { pattern: /\s--no-verify\b/, reason: "Pas de --no-verify : les vérifications existent pour être respectées." },
  {
    pattern: new RegExp(
      String.raw`${COMMAND_START}(rm|del|rmdir|Remove-Item)\b${SAME_COMMAND}(?:^|[\s/\\])(tests|eslint-rules|__snapshots__)(?:[/\\\s]|$)`,
      "im",
    ),
    reason:
      "Supprimer des tests ou des harnais n'est pas une correction. Corrige le code. Si un test est vraiment devenu inutile, explique pourquoi et laisse la suppression se faire à la main.",
  },
  {
    pattern: new RegExp(String.raw`\bgit\s+(reset\s+--hard|clean\s+-[a-z]*f|checkout\s+--\s|restore\s+\.)`, "m"),
    reason: "Cette commande efface du travail. Si elle est vraiment voulue, elle se lance à la main.",
  },
];

/** The command without the text it only carries: heredoc bodies, messages, echoed strings. */
function withoutCarriedText(command) {
  return command
    .replace(/<<-?\s*['"]?(\w+)['"]?[^\n]*\n[\s\S]*?\n\s*\1\s*(?=\n|$)/g, "")
    .replace(/(\s(?:-m|--message)\s*|\b(?:echo|printf|Write-Host)\s+)("(?:[^"\\]|\\.)*"|'[^']*')/g, "$1''")
    .replace(/["']/g, "");
}

const event = await readEvent();
const command = event.tool_input?.command;
if (typeof command !== "string") process.exit(0);

const executed = withoutCarriedText(command);
const cheat = CHEATS.find(({ pattern }) => pattern.test(executed));
if (cheat !== undefined) decide("deny", cheat.reason);
process.exit(0);

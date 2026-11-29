/**
 * Reads the cards from cartes/*.md. Each file starts with a small header:
 *
 *   ---
 *   tier: green            green | yellow | red | joker
 *   icon: 115              sprite index in the tileset, or an image in public/assets (icon: braise.png)
 *   requires: ["00"]       every one of these cards must be done
 *   requiresOneOf: [...]   at least one of these cards must be done
 *   comingSoon: true       optional: shown but not playable yet
 *   ---
 *
 * Vite bundles every card file at build time (import.meta.glob), so a new
 * card file appears in the deck without touching this code.
 */

export type Tier = "green" | "yellow" | "red" | "joker";

export type Card = {
  /** The two-digit number at the start of the file name, e.g. "06". */
  id: string;
  path: string;
  tier: Tier;
  /** A sprite index in the tileset, or the file name of an image in public/assets. */
  icon: number | string;
  title: string;
  requires: string[];
  requiresOneOf: string[];
  comingSoon: boolean;
  /** The card's Markdown, without its header and title. */
  body: string;
};

const cardFiles = import.meta.glob<string>("../cartes/*.md", { query: "?raw", import: "default", eager: true });

const TIERS: readonly Tier[] = ["green", "yellow", "red", "joker"];

function parseHeader(source: string): { fields: Map<string, string>; rest: string } {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(source);
  if (match?.[1] === undefined) return { fields: new Map(), rest: source };
  const fields = new Map<string, string>();
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator > 0) fields.set(line.slice(0, separator).trim(), line.slice(separator + 1).trim());
  }
  return { fields, rest: source.slice(match[0].length) };
}

function parseList(value: string | undefined): string[] {
  if (value === undefined || value === "") return [];
  const parsed: unknown = JSON.parse(value);
  return Array.isArray(parsed) ? parsed.map(String) : [];
}

function parseCard(path: string, source: string): Card {
  const fileName = path.split("/").at(-1) ?? path;
  const { fields, rest } = parseHeader(source);
  const titleLine = /^#\s+(.*)$/m.exec(rest);
  const rawTitle = titleLine?.[1] ?? fileName;
  const tierField = fields.get("tier");
  return {
    id: fileName.slice(0, 2),
    path: `cartes/${fileName}`,
    tier: TIERS.find((tier) => tier === tierField) ?? "joker",
    icon: parseIcon(fields.get("icon")),
    // "🟢 03 — Épée" → "Épée"
    title: rawTitle.replace(/^\S+\s+\d+\s+—\s+/, ""),
    requires: parseList(fields.get("requires")),
    requiresOneOf: parseList(fields.get("requiresOneOf")),
    comingSoon: fields.get("comingSoon") === "true",
    body: titleLine === null ? rest : rest.replace(titleLine[0], "").trim(),
  };
}

export const cards: readonly Card[] = Object.entries(cardFiles)
  .map(([path, source]) => parseCard(path, source))
  .sort((first, second) => first.path.localeCompare(second.path));

/** Where an introduction card sits in the tree: before the first card, or before a tier. */
export type Step = "start" | Tier;

/**
 * An introduction card (cartes/intro/*.md): no task to tick, it explains the
 * method and the parts of the code that matter for one step of the tree.
 */
export type Intro = { step: Step; icon: number | string; title: string; path: string; body: string };

/** "115" → the tileset's sprite 115; "braise.png" → that image in public/assets; anything else → the default sprite. */
function parseIcon(field: string | undefined): number | string {
  if (field === undefined) return 84;
  if (/^\d+$/.test(field)) return Number(field);
  if (/^[\w-]+\.(png|jpe?g|gif|webp|svg)$/i.test(field)) return field;
  console.warn(`Icône inconnue « ${field} » : un numéro de sprite ou un fichier image de public/assets.`);
  return 84;
}

const introFiles = import.meta.glob<string>("../cartes/intro/*.md", { query: "?raw", import: "default", eager: true });

const STEPS: readonly Step[] = ["start", ...TIERS];

function parseIntro(path: string, source: string): Intro | null {
  const { fields, rest } = parseHeader(source);
  const step = STEPS.find((candidate) => candidate === fields.get("step"));
  if (step === undefined) return null;
  const titleLine = /^#\s+(.*)$/m.exec(rest);
  return {
    step,
    icon: parseIcon(fields.get("icon")),
    title: titleLine?.[1] ?? step,
    path: `cartes/intro/${path.split("/").at(-1) ?? path}`,
    body: titleLine === null ? rest : rest.replace(titleLine[0], "").trim(),
  };
}

export const intros: ReadonlyMap<Step, Intro> = new Map(
  Object.entries(introFiles)
    .map(([path, source]) => parseIntro(path, source))
    .filter((intro) => intro !== null)
    .map((intro) => [intro.step, intro]),
);

/**
 * The card deck page: a skill tree and a Kanban of cartes/*.md.
 * Progress is remembered in this browser only (localStorage).
 */
import { cards, intros, type Card, type Intro, type Tier } from "./cards";
import { renderMarkdown } from "./markdown";
import "../src/menu.css";
import "./deck.css";

// The board lives in the "Les cartes" tab of the game page (src/menu.ts), so
// that switching tab never reloads the game. Opened on its own, go there.
const embedded = new URLSearchParams(window.location.search).has("embedded");
if (!embedded && window.top === window) window.location.replace("/#cartes");
document.body.classList.toggle("embedded", embedded);

type Status = "todo" | "doing" | "done";
type Progress = { statuses: Record<string, Status>; ticks: Record<string, number[]> };

const STORAGE_KEY = "dojos-and-dragons-deck";
const SPRITE_SCALE = 3;

const TIER_LABELS: Readonly<Record<Tier, string>> = {
  green: "🟢 Contenu",
  yellow: "🟡 Système",
  red: "🔴 Pour aller plus loin",
  joker: "🃏 Joker",
};

const STATUS_LABELS: Readonly<Record<Status, string>> = {
  todo: "À faire",
  doing: "En cours",
  done: "Faite",
};

// ---------- progress, remembered in this browser ----------

function loadProgress(): Progress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return { statuses: {}, ticks: {}, ...(JSON.parse(saved) as Partial<Progress>) };
  } catch {
    // Private window or blocked storage: start fresh, the page still works.
  }
  return { statuses: {}, ticks: {} };
}

const progress = loadProgress();

function saveProgress(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Nothing to do: progress simply won't survive a reload.
  }
}

function statusOf(card: Card): Status {
  return progress.statuses[card.id] ?? "todo";
}

function isDone(id: string): boolean {
  return progress.statuses[id] === "done";
}

function cardById(id: string): Card | undefined {
  return cards.find((card) => card.id === id);
}

/** Why a card is not playable yet, or null when it is. */
function lockReason(card: Card): string | null {
  if (card.comingSoon) return "Bientôt disponible";
  const missing = card.requires.filter((id) => !isDone(id));
  if (missing.length > 0) {
    return `Après : ${missing.map((id) => `${id} ${cardById(id)?.title ?? ""}`.trim()).join(", ")}`;
  }
  if (card.requiresOneOf.length > 0 && !card.requiresOneOf.some(isDone)) {
    const tiers = new Set(card.requiresOneOf.map((id) => cardById(id)?.tier));
    const label = tiers.size === 1 && tiers.has("green") ? "🟢 " : tiers.size === 1 && tiers.has("yellow") ? "🟡 " : "";
    return `Après 1 carte ${label}faite`;
  }
  return null;
}

// ---------- small DOM helpers ----------

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
  const created = document.createElement(tag);
  if (className !== undefined) created.className = className;
  if (text !== undefined) created.textContent = text;
  return created;
}

function sprite(index: number | string): HTMLElement {
  const icon = element("div", "sprite");
  if (typeof index === "string") {
    // An image of its own (the Dragon: the tileset has none).
    icon.style.backgroundImage = `url("/assets/${index}")`;
    icon.style.backgroundSize = "contain";
    icon.style.backgroundPosition = "center";
    icon.style.backgroundRepeat = "no-repeat";
    return icon;
  }
  const size = 16 * SPRITE_SCALE;
  icon.style.backgroundPosition = `-${(index % 12) * size}px -${Math.floor(index / 12) * size}px`;
  return icon;
}

function findElement<T extends HTMLElement>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (found === null) throw new Error(`Missing ${selector} in deck/index.html`);
  return found;
}

// ---------- card tiles ----------

function cardTile(card: Card): HTMLElement {
  const status = statusOf(card);
  const lock = lockReason(card);
  // A div, not a <button>: Firefox cannot drag a button. Keyboard access is kept by hand.
  const tile = element("div", `tile tier-${card.tier} status-${status}${lock !== null && status === "todo" ? " locked" : ""}`);
  tile.setAttribute("role", "button");
  tile.tabIndex = 0;
  tile.addEventListener("click", () => openCard(card));
  tile.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openCard(card);
  });
  if (!card.comingSoon) makeDraggable(tile, card);
  tile.dataset.wire = status === "done" ? "done" : lock === null ? "open" : "locked";

  const top = element("div", "tile-top");
  top.append(sprite(card.icon), element("span", "tile-number", card.id));
  tile.append(top, element("div", "tile-title", card.title));
  if (lock !== null && status === "todo") tile.append(element("div", "tile-lock", `🔒 ${lock}`));
  else tile.append(element("div", `tile-status pill-${status}`, STATUS_LABELS[status]));
  return tile;
}

// ---------- drag and drop: drop a card on a Kanban column to change its status ----------

const DRAG_TYPE = "application/x-dojo-card";

function makeDraggable(tile: HTMLElement, card: Card): void {
  tile.draggable = true;
  tile.addEventListener("dragstart", (event) => {
    event.dataTransfer?.setData(DRAG_TYPE, card.id);
    event.dataTransfer?.setData("text/plain", `${card.id} ${card.title}`);
    if (event.dataTransfer !== null) event.dataTransfer.effectAllowed = "move";
    tile.classList.add("dragging");
    document.body.classList.add("dragging-card");
  });
  tile.addEventListener("dragend", () => {
    tile.classList.remove("dragging");
    document.body.classList.remove("dragging-card");
  });
}

/** Makes `zone` accept a dragged card: dropping it there gives the card `status`. */
function makeDropZone(zone: HTMLElement, status: Status): void {
  const accepts = (event: DragEvent) => event.dataTransfer?.types.includes(DRAG_TYPE) === true;
  zone.addEventListener("dragover", (event) => {
    if (!accepts(event)) return;
    event.preventDefault();
    if (event.dataTransfer !== null) event.dataTransfer.dropEffect = "move";
    zone.classList.add("drop-target");
  });
  zone.addEventListener("dragleave", (event) => {
    if (event.relatedTarget instanceof Node && zone.contains(event.relatedTarget)) return;
    zone.classList.remove("drop-target");
  });
  zone.addEventListener("drop", (event) => {
    zone.classList.remove("drop-target");
    const id = event.dataTransfer?.getData(DRAG_TYPE);
    const card = id === undefined ? undefined : cardById(id);
    if (card === undefined) return;
    event.preventDefault();
    progress.statuses[card.id] = status;
    saveProgress();
    render();
  });
}

// ---------- views ----------

const TIER_EMOJI: Readonly<Record<Tier, string>> = { green: "🟢", yellow: "🟡", red: "🔴", joker: "🃏" };

/** What unlocks a card, in a few words: "1 carte 🟢 faite", "00 faite". */
function unlockCondition(card: Card): string | null {
  if (card.requiresOneOf.length > 0) {
    const tiers = [...new Set(card.requiresOneOf.map((id) => cardById(id)?.tier))].filter((tier) => tier !== undefined);
    return `1 carte ${tiers.map((tier) => TIER_EMOJI[tier]).join(" ou ")} faite`;
  }
  if (card.requires.length > 0) return `${card.requires.join(", ")} faite${card.requires.length > 1 ? "s" : ""}`;
  return null;
}

type TreeRow = { title: string; hint: string; tier: Tier | "start"; cards: Card[] };

function treeRows(): TreeRow[] {
  const start = cards.filter((card) => card.requires.length === 0 && card.requiresOneOf.length === 0);
  const hints: Readonly<Record<Tier, string>> = {
    green: "Un monstre ou un objet : petite carte, méthode courte",
    yellow: "Le moteur change : méthode complète (PRD, tickets)",
    red: "Un boss, un système complet, ou un harnais plus poussé (lint custom, mutation)",
    joker: "Ta propre idée",
  };
  return [
    { title: "⭐ Point de départ", hint: "Tous ensemble, en direct", tier: "start" as const, cards: start },
    ...(["green", "yellow", "red", "joker"] as const).map((tier) => ({
      title: TIER_LABELS[tier],
      hint: hints[tier],
      tier,
      cards: cards.filter((card) => card.tier === tier && !start.includes(card)),
    })),
  ].filter((row) => row.cards.length > 0);
}

/**
 * The skill tree: each tier is a gate (its name, what opens it) with wires
 * fanning out to its cards. A wire glows once its card can be played.
 */
function renderTree(container: HTMLElement): void {
  const wires = document.createElementNS(SVG, "svg");
  wires.classList.add("tree-wires");
  wires.setAttribute("aria-hidden", "true");

  const sections = treeRows().map((row) => {
    const open = row.cards.some((card) => !card.comingSoon && lockReason(card) === null);
    const section = element("section", `tree-row tier-${row.tier}`);
    const gate = element("div", `tree-gate ${open ? "open" : "locked"}`);
    gate.append(element("h2", undefined, row.title), element("span", "row-hint", row.hint));
    const conditions = [...new Set(row.cards.map(unlockCondition).filter((condition) => condition !== null))];
    if (conditions.length > 0) {
      gate.append(element("span", "gate-condition", open ? "🔓 Ouvert" : `🔒 Après ${conditions.join(" ou ")}`));
    }
    const intro = intros.get(row.tier);
    if (intro !== undefined) makeIntroGate(gate, intro);
    const grid = element("div", "row-cards");
    grid.append(...row.cards.map(cardTile));
    section.append(gate, grid);
    return section;
  });
  container.replaceChildren(wires, ...sections);
  requestAnimationFrame(() => drawWires(container));
}

const SVG = "http://www.w3.org/2000/svg";

/** Draws the wires of the tree from where the gates and the cards ended up on screen. */
function drawWires(container: HTMLElement): void {
  const wires = container.querySelector<SVGSVGElement>(".tree-wires");
  if (wires === null) return;
  const origin = container.getBoundingClientRect();
  wires.setAttribute("width", String(container.scrollWidth));
  wires.setAttribute("height", String(container.scrollHeight));
  const box = (node: Element) => {
    const rect = node.getBoundingClientRect();
    return { left: rect.left - origin.left, top: rect.top - origin.top, right: rect.right - origin.left, bottom: rect.bottom - origin.top };
  };
  const paths: SVGElement[] = [];
  const wire = (from: { x: number; y: number }, to: { x: number; y: number }, className: string) => {
    const bend = (to.y - from.y) / 2;
    const path = document.createElementNS(SVG, "path");
    path.setAttribute("d", `M ${from.x} ${from.y} C ${from.x} ${from.y + bend}, ${to.x} ${to.y - bend}, ${to.x} ${to.y}`);
    path.setAttribute("class", className);
    const dot = document.createElementNS(SVG, "circle");
    dot.setAttribute("cx", String(to.x));
    dot.setAttribute("cy", String(to.y));
    dot.setAttribute("r", "4");
    dot.setAttribute("class", `${className} wire-end`);
    paths.push(path, dot);
  };

  const sections = [...container.querySelectorAll<HTMLElement>(".tree-row")];
  sections.forEach((section, index) => {
    const gate = section.querySelector(".tree-gate");
    if (gate === null) return;
    const gateBox = box(gate);
    const gateX = (gateBox.left + gateBox.right) / 2;
    const tier = [...section.classList].find((name) => name.startsWith("tier-")) ?? "";
    // The trunk: from the row above down into this gate.
    const above = sections[index - 1]?.querySelector(".row-cards");
    if (above !== undefined && above !== null) {
      const aboveBox = box(above);
      const state = gate.classList.contains("open") ? "open" : "locked";
      wire({ x: (aboveBox.left + aboveBox.right) / 2, y: aboveBox.bottom }, { x: gateX, y: gateBox.top }, `wire ${state} ${tier}`);
    }
    // The branches: from the gate to each of its cards.
    for (const tile of section.querySelectorAll<HTMLElement>(".tile")) {
      const tileBox = box(tile);
      const state = tile.dataset.wire ?? "locked";
      wire({ x: gateX, y: gateBox.bottom }, { x: (tileBox.left + tileBox.right) / 2, y: tileBox.top }, `wire ${state} ${tier}`);
    }
  });
  wires.replaceChildren(...paths);
}

function renderKanban(container: HTMLElement): void {
  container.replaceChildren(
    ...(["todo", "doing", "done"] as const).map((status) => {
      const column = element("section", `kanban-column column-${status}`);
      makeDropZone(column, status);
      const columnCards = cards.filter((card) => statusOf(card) === status);
      // Playable cards first, locked ones after.
      columnCards.sort((first, second) => Number(lockReason(first) !== null) - Number(lockReason(second) !== null));
      column.append(element("h2", undefined, `${STATUS_LABELS[status]} · ${columnCards.length}`));
      column.append(...columnCards.map(cardTile));
      if (columnCards.length === 0) column.append(element("p", "column-empty", "Glisse une carte ici"));
      return column;
    }),
  );
}

let currentView: "tree" | "kanban" = "tree";

function render(): void {
  const board = findElement<HTMLElement>("#board");
  board.className = currentView;
  // The Kanban fits the screen and each column scrolls on its own (see deck.css).
  document.body.classList.toggle("kanban-view", currentView === "kanban");
  if (currentView === "tree") renderTree(board);
  else renderKanban(board);

  const playable = cards.filter((card) => !card.comingSoon);
  const done = playable.filter((card) => isDone(card.id)).length;
  findElement<HTMLElement>("#progress-text").textContent = `${done} / ${playable.length} cartes faites`;
  findElement<HTMLElement>("#progress-bar").style.width = `${(done / playable.length) * 100}%`;
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-view]")) {
    button.classList.toggle("active", button.dataset.view === currentView);
  }
}

// ---------- the card drawer ----------

/** The grill the card's « Méthode » line starts with: `/grill-with-docs`, a short grill, or `/grilling`. */
function startCommand(card: Card): string {
  const method = /^\*\*Méthode\*\* :(.*)$/m.exec(card.body)?.[1] ?? "";
  if (method.includes("/grill-with-docs")) return `/grill-with-docs Je veux réaliser la carte ${card.path}.`;
  const short = method.includes("grill court") ? " Pose-moi 5 questions maximum." : "";
  return `/grilling Je veux réaliser la carte ${card.path}.${short}`;
}

function openCard(card: Card): void {
  const drawer = findElement<HTMLElement>("#drawer");
  const content = element("div", `drawer-content tier-${card.tier}`);

  const close = element("button", "drawer-close", "✕");
  close.type = "button";
  close.setAttribute("aria-label", "Fermer");
  close.addEventListener("click", closeCard);

  const header = element("div", "drawer-header");
  const titles = element("div");
  titles.append(element("div", "drawer-tier", `${TIER_LABELS[card.tier]} · carte ${card.id}`), element("h1", undefined, card.title));
  header.append(sprite(card.icon), titles);

  const lock = lockReason(card);
  const statusRow = element("div", "status-row");
  for (const status of ["todo", "doing", "done"] as const) {
    const button = element("button", `status-button pill-${status}${statusOf(card) === status ? " active" : ""}`, STATUS_LABELS[status]);
    button.type = "button";
    button.disabled = card.comingSoon;
    button.addEventListener("click", () => {
      progress.statuses[card.id] = status;
      saveProgress();
      render();
      openCard(card);
    });
    statusRow.append(button);
  }

  content.append(close, header, statusRow);
  if (lock !== null) content.append(element("p", "drawer-lock", `🔒 ${lock}. Tu peux la lire dès maintenant.`));

  if (!card.comingSoon) {
    const command = element("div", "command");
    const code = element("code", undefined, startCommand(card));
    const copy = element("button", "copy", "Copier");
    copy.type = "button";
    copy.addEventListener("click", () => {
      navigator.clipboard
        .writeText(startCommand(card))
        .then(() => (copy.textContent = "Copié ✓"))
        .catch(() => (copy.textContent = "Sélectionne et copie"));
    });
    command.append(element("div", "command-label", "Pour commencer, colle dans Claude Code :"), code, copy);
    content.append(command);
  }

  const body = element("article", "card-body");
  const ticked = new Set(progress.ticks[card.id] ?? []);
  body.innerHTML = renderMarkdown(card.body, ticked);
  body.addEventListener("change", (event) => {
    const box = event.target;
    if (!(box instanceof HTMLInputElement) || box.dataset.task === undefined) return;
    const index = Number(box.dataset.task);
    if (box.checked) ticked.add(index);
    else ticked.delete(index);
    progress.ticks[card.id] = [...ticked];
    saveProgress();
  });
  content.append(body);

  drawer.replaceChildren(content);
  drawer.classList.add("open");
  findElement<HTMLElement>("#backdrop").classList.add("open");
}

/** A gate with an introduction card opens it when clicked, and says so. */
function makeIntroGate(gate: HTMLElement, intro: Intro): void {
  gate.classList.add("has-intro");
  gate.setAttribute("role", "button");
  gate.tabIndex = 0;
  gate.append(element("span", "gate-intro", "📖 Lire l'intro"));
  gate.addEventListener("click", () => openIntro(intro));
  gate.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openIntro(intro);
  });
}

/** Opens an introduction card in the drawer: just its text, nothing to tick. */
function openIntro(intro: Intro): void {
  const drawer = findElement<HTMLElement>("#drawer");
  const content = element("div", `drawer-content tier-${intro.step}`);
  const close = element("button", "drawer-close", "✕");
  close.type = "button";
  close.setAttribute("aria-label", "Fermer");
  close.addEventListener("click", closeCard);
  const header = element("div", "drawer-header");
  const titles = element("div");
  titles.append(element("div", "drawer-tier", "Introduction"), element("h1", undefined, intro.title));
  header.append(sprite(intro.icon), titles);
  const body = element("article", "card-body");
  body.innerHTML = renderMarkdown(intro.body, new Set());
  content.append(close, header, body);
  drawer.replaceChildren(content);
  drawer.classList.add("open");
  findElement<HTMLElement>("#backdrop").classList.add("open");
}

function closeCard(): void {
  findElement<HTMLElement>("#drawer").classList.remove("open");
  findElement<HTMLElement>("#backdrop").classList.remove("open");
}

// ---------- start ----------

// Progress changed in another tab or window of this browser: show it here too.
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  const fresh = loadProgress();
  progress.statuses = fresh.statuses;
  progress.ticks = fresh.ticks;
  render();
});

// The tree's wires follow the cards when the window (or the font) changes their place.
new ResizeObserver(() => {
  if (currentView === "tree") drawWires(findElement<HTMLElement>("#board"));
}).observe(findElement<HTMLElement>("#board"));

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-view]")) {
  button.addEventListener("click", () => {
    currentView = button.dataset.view === "kanban" ? "kanban" : "tree";
    render();
  });
}
findElement<HTMLElement>("#backdrop").addEventListener("click", closeCard);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCard();
});

render();

// Turn the drawer's animations on after the first frame with the styles applied (see deck.css).
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));

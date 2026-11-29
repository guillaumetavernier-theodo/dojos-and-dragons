/**
 * The two tabs of the menu: the game and the card board, on one page.
 *
 * Switching tab only hides one and shows the other: the game is never
 * reloaded, so the current game is still there when you come back. The board
 * is the /deck/ page, shown in a frame and loaded the first time it is opened.
 * The address keeps the tab (#jeu, #cartes), so a reload stays on it.
 */

type Tab = "game" | "deck";

const HASHES: Readonly<Record<Tab, string>> = { game: "#jeu", deck: "#cartes" };

let current: Tab = "game";

/** False while the board is shown: the game must then ignore the keyboard. */
export function isGameVisible(): boolean {
  return current === "game";
}

function tabFromHash(): Tab {
  return window.location.hash === HASHES.deck ? "deck" : "game";
}

function show(tab: Tab): void {
  current = tab;
  const game = document.querySelector<HTMLElement>("main.game");
  const deck = document.querySelector<HTMLIFrameElement>("#deck");
  if (game !== null) game.hidden = tab !== "game";
  if (deck !== null) {
    deck.hidden = tab !== "deck";
    // Loaded on first use only: the game page opens fast.
    if (tab === "deck" && deck.getAttribute("src") === null) deck.src = deck.dataset.src ?? "/deck/?embedded";
  }
  document.body.classList.toggle("deck-shown", tab === "deck");
  for (const link of document.querySelectorAll<HTMLAnchorElement>(".menu-tab")) {
    if (link.hash === HASHES[tab]) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

export function setUpTabs(): void {
  show(tabFromHash());
  window.addEventListener("hashchange", () => show(tabFromHash()));
}

/**
 * The text around the map: health, turn, seed and the latest messages.
 */
import type { GameState } from "../logic/types";

const STATUS_LABELS: Readonly<Record<GameState["status"], string>> = {
  playing: "En jeu",
  won: "Victoire !",
  lost: "Défaite",
};

export function drawHud(hud: HTMLElement, messages: HTMLElement, state: GameState, seed: number): void {
  const { player } = state;
  hud.textContent = `PV ${player.health}/${player.maxHealth} · Tour ${state.turn} · ${STATUS_LABELS[state.status]} · Graine ${seed}`;

  // Every message the game keeps (the last 20), newest first: the journal box scrolls to show the older ones.
  messages.replaceChildren(
    ...state.messages
      .slice()
      .reverse()
      .map((message) => {
        const line = document.createElement("li");
        line.textContent = message;
        return line;
      }),
  );
  // Back to the newest message after each turn.
  messages.scrollTop = 0;
}

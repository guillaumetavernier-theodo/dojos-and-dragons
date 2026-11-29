import type { GameState } from "./types";

/** How many messages the game remembers. Older ones are dropped. */
export const MESSAGE_HISTORY_LENGTH = 20;

export function addMessage(state: GameState, message: string): void {
  state.messages.push(message);
  if (state.messages.length > MESSAGE_HISTORY_LENGTH) {
    state.messages.splice(0, state.messages.length - MESSAGE_HISTORY_LENGTH);
  }
}

/**
 * The test toolbox.
 *
 *   const start = fromAscii(`
 *     #######
 *     #@.s..#
 *     #######
 *   `);
 *   const end = play(start, "→→.");
 *
 * Moves: → ← ↑ ↓ (or R L U D), "." waits a turn. Spaces are ignored.
 */
import { fromAscii, toAscii } from "../../src/logic/ascii";
import { newGame } from "../../src/logic/level";
import { step } from "../../src/logic/step";
import type { Action, GameState } from "../../src/logic/types";

export { fromAscii, newGame, step, toAscii };

const ACTIONS_BY_CHARACTER: Readonly<Record<string, Action>> = {
  "→": { kind: "move", direction: "right" },
  "←": { kind: "move", direction: "left" },
  "↑": { kind: "move", direction: "up" },
  "↓": { kind: "move", direction: "down" },
  R: { kind: "move", direction: "right" },
  L: { kind: "move", direction: "left" },
  U: { kind: "move", direction: "up" },
  D: { kind: "move", direction: "down" },
  ".": { kind: "wait" },
};

export function actionsFrom(moves: string): Action[] {
  return [...moves.replace(/\s/g, "")].map((character) => {
    const action = ACTIONS_BY_CHARACTER[character];
    if (action === undefined) {
      throw new Error(`Unknown move "${character}". Use → ← ↑ ↓ (or R L U D) and "." to wait.`);
    }
    return action;
  });
}

export function movesFrom(actions: readonly Action[]): string {
  return actions
    .map((action) => {
      if (action.kind === "wait") return ".";
      return { up: "↑", down: "↓", left: "←", right: "→" }[action.direction];
    })
    .join("");
}

/** Plays the moves one turn after the other and returns the final state. */
export function play(start: GameState, moves: string): GameState {
  return actionsFrom(moves).reduce(step, start);
}

/** Freezes an object and everything inside it, so any change throws an error. */
export function deepFreeze<T>(value: T): T {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

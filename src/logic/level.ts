/**
 * The starting level, drawn by hand. Change it freely: it is just a drawing
 * (the replays will then change too: read their diff before saving them).
 */
import { fromAscii } from "./ascii";
import { addMessage } from "./messages";
import type { GameState } from "./types";

export const LEVEL_ONE = `
  ##########################
  #......########..........#
  #..@...########..........#
  #..................s.....#
  #......########..........#
  #......########..........#
  ###.####################.#
  ###.####################.#
  #........s.........#.....#
  #..................#..>..#
  #..................#.....#
  ##########################
`;

/** A fresh game. The same seed always gives the same game. */
export function newGame(seed: number): GameState {
  const state = fromAscii(LEVEL_ONE, { seed });
  addMessage(state, "Trouve la sortie du donjon. Flèches pour bouger, espace pour attendre.");
  return state;
}

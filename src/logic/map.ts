/**
 * Reading the map and doing geometry on positions.
 */
import type { Direction, GameMap, Position } from "./types";

export type Tile = "wall" | "floor" | "exit";

export const TILE_CHARACTERS: Readonly<Record<Tile, string>> = {
  wall: "#",
  floor: ".",
  exit: ">",
};

/** Anything outside the map, or any unknown character, counts as a wall. */
export function tileAt(map: GameMap, position: Position): Tile {
  const character = map.rows[position.y]?.[position.x];
  if (character === TILE_CHARACTERS.floor) return "floor";
  if (character === TILE_CHARACTERS.exit) return "exit";
  return "wall";
}

const DIRECTION_OFFSETS: Readonly<Record<Direction, Position>> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export const DIRECTIONS: readonly Direction[] = ["up", "down", "left", "right"];

/** The cell next to `position` in the given direction. */
export function neighbour(position: Position, direction: Direction): Position {
  const offset = DIRECTION_OFFSETS[direction];
  return { x: position.x + offset.x, y: position.y + offset.y };
}

/**
 * Number of steps between two cells when moving only up, down, left or right
 * (the "Manhattan distance"). Two cells side by side are at distance 1.
 */
export function distance(from: Position, to: Position): number {
  return Math.abs(from.x - to.x) + Math.abs(from.y - to.y);
}

export function samePosition(first: Position, second: Position): boolean {
  return first.x === second.x && first.y === second.y;
}

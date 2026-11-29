/**
 * Moving creatures around the map.
 */
import { creatureAt } from "./entities";
import { DIRECTIONS, distance, neighbour, tileAt } from "./map";
import type { Direction, Entity, GameState, Position } from "./types";

/** A creature may enter a cell that is not a wall and where no other creature stands. */
export function isFree(state: GameState, position: Position, mover?: Entity): boolean {
  if (tileAt(state.map, position) === "wall") return false;
  const occupant = creatureAt(state, position);
  return occupant === undefined || occupant.id === mover?.id;
}

/** Moves one cell in the given direction if the cell is free. Returns whether it moved. */
export function moveBy(state: GameState, mover: Entity, direction: Direction): boolean {
  const destination = neighbour(mover.position, direction);
  if (!isFree(state, destination, mover)) return false;
  mover.position = destination;
  return true;
}

/**
 * Takes one step that brings the mover closer to the target, if such a free
 * step exists. Simple and greedy: it does not search for a path around walls.
 */
export function moveToward(state: GameState, mover: Entity, target: Position): boolean {
  const currentDistance = distance(mover.position, target);
  const closerDirection = DIRECTIONS.find((direction) => {
    const destination = neighbour(mover.position, direction);
    return distance(destination, target) < currentDistance && isFree(state, destination, mover);
  });
  if (closerDirection === undefined) return false;
  return moveBy(state, mover, closerDirection);
}

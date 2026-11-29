/**
 * The toolbox handed to monsters and items when they act.
 *
 * Content files (src/logic/content/) never import the engine directly: they
 * receive a `context` and use it. That keeps each card small, and it makes the
 * right way the easy way: randomness comes from `context.rng`, health changes
 * go through `context.damage` and `context.heal`.
 */
import * as combat from "./combat";
import { distance } from "./map";
import { addMessage } from "./messages";
import * as movement from "./movement";
import { createRng, type Rng } from "./rng";
import type { Direction, Entity, GameState, Item, Position } from "./types";

export type GameContext = {
  /** The game being played. Read it freely; change it through the functions below. */
  state: GameState;
  /** The seeded random number generator. Never use Math.random(). */
  rng: Rng;
  /** Adds a line to the message log shown under the map. */
  log(message: string): void;
  damage(target: Entity, amount: number): number;
  heal(target: Entity, amount: number): number;
  attack(attacker: Entity, defender: Entity): void;
  isFree(position: Position, mover?: Entity): boolean;
  moveBy(mover: Entity, direction: Direction): boolean;
  moveToward(mover: Entity, target: Position): boolean;
  distance(from: Position, to: Position): number;
};

/** What a monster receives on its turn: the toolbox plus itself. */
export type MonsterContext = GameContext & { self: Entity };

/** What an item receives when picked up: the toolbox, the item and who picked it up. */
export type ItemContext = GameContext & { item: Item; picker: Entity };

export function createContext(state: GameState): GameContext {
  return {
    state,
    rng: createRng(state),
    log: (message) => addMessage(state, message),
    damage: (target, amount) => combat.damage(state, target, amount),
    heal: (target, amount) => combat.heal(target, amount),
    attack: (attacker, defender) => combat.attack(state, attacker, defender),
    isFree: (position, mover) => movement.isFree(state, position, mover),
    moveBy: (mover, direction) => movement.moveBy(state, mover, direction),
    moveToward: (mover, target) => movement.moveToward(state, mover, target),
    distance,
  };
}

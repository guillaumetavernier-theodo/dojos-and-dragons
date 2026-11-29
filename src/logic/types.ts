/**
 * The shapes the whole game is made of.
 *
 * Everything in GameState is plain JSON (numbers, strings, arrays, objects):
 * no functions, no classes, no Map. That is what makes a game easy to copy,
 * compare, save and replay. Behaviour lives in the content definitions,
 * which entities point to through their `definitionId`.
 */

/** A cell of the map, counted from the top-left corner. */
export type Position = { x: number; y: number };

export type Direction = "up" | "down" | "left" | "right";

/** What the player decided to do this turn. */
export type Action = { kind: "move"; direction: Direction } | { kind: "wait" };

/** A living creature: the player or a monster. */
export type Entity = {
  id: number;
  /** Which content definition gives this entity its name, sprite and behaviour. */
  definitionId: string;
  name: string;
  position: Position;
  health: number;
  maxHealth: number;
  /** Damage dealt by one hit. */
  attack: number;
};

/** Something lying on the floor, waiting to be picked up. */
export type Item = {
  id: number;
  definitionId: string;
  name: string;
  position: Position;
};

export type GameStatus = "playing" | "won" | "lost";

/**
 * The map as rows of characters: "#" wall, "." floor, ">" exit.
 * Creatures and items are not drawn here; they live in their own lists.
 */
export type GameMap = { rows: string[] };

export type GameState = {
  turn: number;
  /** Current state of the random number generator (see rng.ts). */
  rng: number;
  status: GameStatus;
  map: GameMap;
  player: Entity;
  monsters: Entity[];
  items: Item[];
  /** Most recent last. Only the latest few are kept. */
  messages: string[];
  /** The id the next created entity or item will get. */
  nextId: number;
};

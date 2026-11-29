/**
 * INVARIANTS: rules that must hold after EVERY turn of EVERY game.
 *
 * A unit test checks one situation you thought of. An invariant is checked on
 * hundreds of random games, so it also catches the situations you did not
 * think of.
 *
 * This file is part of the harness: Claude Code asks for approval before
 * changing it. A creature allowed to break a rule (a ghost in a wall) gets a
 * named trait, and the invariant reads that trait. Never weaken a rule for
 * everyone to make one card pass.
 */
import fc from "fast-check";
import { getMonsterDefinition } from "../../src/logic/content/monsters";
import { tileAt } from "../../src/logic/map";
import type { Action, Entity, GameState } from "../../src/logic/types";
import { movesFrom, newGame, step } from "./game";

export type Invariant = {
  name: string;
  /** Returns a description of the problem, or null when everything is fine. */
  check(state: GameState, previous: GameState): string | null;
};

function describe(entity: Entity): string {
  return `${entity.name} #${entity.id} at (${entity.position.x}, ${entity.position.y})`;
}

function creaturesOf(state: GameState): Entity[] {
  return [state.player, ...state.monsters];
}

export function hasTrait(entity: Entity, trait: string, state: GameState): boolean {
  if (entity.id === state.player.id) return false;
  return getMonsterDefinition(entity.definitionId).traits.includes(trait);
}

export const invariants: readonly Invariant[] = [
  {
    name: "no creature stands inside a wall",
    check(state) {
      const stuck = creaturesOf(state).find(
        (creature) => tileAt(state.map, creature.position) === "wall",
      );
      return stuck === undefined ? null : `${describe(stuck)} is inside a wall`;
    },
  },
  {
    name: "health stays between 0 and maxHealth",
    check(state) {
      const wrong = creaturesOf(state).find(
        (creature) => !Number.isInteger(creature.health) || creature.health < 0 || creature.health > creature.maxHealth,
      );
      return wrong === undefined ? null : `${describe(wrong)} has ${wrong.health}/${wrong.maxHealth} health`;
    },
  },
  {
    name: "dead monsters leave the map",
    check(state) {
      const ghost = state.monsters.find((monster) => monster.health === 0);
      return ghost === undefined ? null : `${describe(ghost)} has 0 health but is still on the map`;
    },
  },
  {
    name: "two creatures never share a cell",
    check(state) {
      const seen = new Map<string, Entity>();
      for (const creature of creaturesOf(state)) {
        const key = `${creature.position.x},${creature.position.y}`;
        const other = seen.get(key);
        if (other !== undefined) return `${describe(creature)} shares its cell with ${describe(other)}`;
        seen.set(key, creature);
      }
      return null;
    },
  },
  {
    name: "the game state is plain JSON",
    check(state) {
      const copy: unknown = JSON.parse(JSON.stringify(state));
      return JSON.stringify(copy) === JSON.stringify(state) && isDeepEqual(copy, state)
        ? null
        : "the state changes when saved as JSON (a function, a Map, a class, undefined or NaN slipped in)";
    },
  },
  {
    name: "each turn advances the turn counter by exactly one",
    check(state, previous) {
      if (previous.status !== "playing") return null;
      return state.turn === previous.turn + 1 ? null : `turn went from ${previous.turn} to ${state.turn}`;
    },
  },
];

function isDeepEqual(first: unknown, second: unknown): boolean {
  if (Object.is(first, second)) return true;
  if (typeof first !== "object" || typeof second !== "object" || first === null || second === null) return false;
  if (Array.isArray(first) !== Array.isArray(second)) return false;
  if (Object.getPrototypeOf(second) !== Object.prototype && !Array.isArray(second)) return false;
  const firstKeys = Object.keys(first);
  const secondKeys = Object.keys(second);
  if (firstKeys.length !== secondKeys.length) return false;
  return firstKeys.every((key) =>
    isDeepEqual((first as Record<string, unknown>)[key], (second as Record<string, unknown>)[key]),
  );
}

const actionArbitrary: fc.Arbitrary<Action> = fc.oneof(
  { weight: 9, arbitrary: fc.constantFrom("up", "down", "left", "right").map((direction) => ({ kind: "move" as const, direction })) },
  { weight: 1, arbitrary: fc.constant({ kind: "wait" as const }) },
);

export type RandomGamesOptions = {
  /** Builds the starting game from a seed. Default: the real first level. */
  start?: (seed: number) => GameState;
  /** How many random games to play. Default: 100. */
  games?: number;
  /** Maximum number of turns per game. Default: 200. */
  maxTurns?: number;
};

/**
 * Plays many random games and checks every invariant after every turn.
 *
 * When a rule breaks, fast-check "shrinks" the game: it searches for the
 * SHORTEST sequence of moves that still breaks it, and the error shows it as a
 * ready-to-paste test line: play(start, "→→↓").
 */
export function checkInvariantsOnRandomGames(options: RandomGamesOptions = {}): void {
  const start = options.start ?? newGame;
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 1_000_000 }),
      fc.array(actionArbitrary, { maxLength: options.maxTurns ?? 200 }),
      (seed, actions) => {
        let state = start(seed);
        actions.forEach((action, index) => {
          const previous = state;
          state = step(previous, action);
          for (const invariant of invariants) {
            const problem = invariant.check(state, previous);
            if (problem !== null) {
              throw new Error(
                [
                  `Invariant broken: "${invariant.name}"`,
                  `  ${problem}`,
                  `  after turn ${index + 1}, with seed ${seed}`,
                  `  reproduce with: play(${start === newGame ? "newGame" : "start"}(${seed}), "${movesFrom(actions.slice(0, index + 1))}")`,
                ].join("\n"),
              );
            }
          }
        });
      },
    ),
    { numRuns: options.games ?? 100 },
  );
}

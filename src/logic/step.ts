/**
 * The heart of the game: one turn.
 *
 *   step(state, action) → new state
 *
 * `step` never changes the state it receives. It works on a copy and returns
 * that copy. So a game is just a list of states, and anyone (the screen, a
 * test, a replay) can call `step` without side effects.
 */
import { createContext, type GameContext } from "./context";
import { getItemDefinition } from "./content/items";
import { getMonsterDefinition } from "./content/monsters";
import { itemsAt, monsterAt } from "./entities";
import { neighbour, tileAt } from "./map";
import type { Action, GameState } from "./types";

export function step(previous: GameState, action: Action): GameState {
  if (previous.status !== "playing") return previous;

  const state = structuredClone(previous);
  const context = createContext(state);

  playPlayerTurn(context, action);
  if (state.status === "playing") playMonstersTurn(context);

  state.turn += 1;
  return state;
}

function playPlayerTurn(context: GameContext, action: Action): void {
  if (action.kind === "wait") return;

  const { state } = context;
  const player = state.player;
  const destination = neighbour(player.position, action.direction);

  // Walking into a monster attacks it ("bump to attack").
  const target = monsterAt(state, destination);
  if (target !== undefined) {
    context.attack(player, target);
    return;
  }

  if (!context.moveBy(player, action.direction)) {
    context.log("Un mur bloque le passage.");
    return;
  }

  pickUpItems(context);

  if (tileAt(state.map, player.position) === "exit") {
    state.status = "won";
    context.log("Tu as trouvé la sortie. Victoire ! Appuie sur R pour rejouer.");
  }
}

function pickUpItems(context: GameContext): void {
  const { state } = context;
  const player = state.player;
  for (const item of itemsAt(state, player.position)) {
    state.items = state.items.filter((candidate) => candidate.id !== item.id);
    context.log(`Tu ramasses : ${item.name}.`);
    getItemDefinition(item.definitionId).onPickup({ ...context, item, picker: player });
  }
}

function playMonstersTurn(context: GameContext): void {
  const { state } = context;
  // Read the ids first: a monster may die (and leave the list) during this loop.
  const monsterIds = state.monsters.map((monster) => monster.id);
  for (const id of monsterIds) {
    if (state.status !== "playing") return;
    const monster = state.monsters.find((candidate) => candidate.id === id);
    if (monster === undefined) continue;
    getMonsterDefinition(monster.definitionId).act({ ...context, self: monster });
  }
}

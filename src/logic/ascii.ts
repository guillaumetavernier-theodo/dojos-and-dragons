/**
 * Turning a game into a drawing made of characters, and back.
 *
 *   #######
 *   #@.s.>#      @ player · s slime · # wall · . floor · > exit
 *   #######
 *
 * Used to build levels, to write readable tests and to compare replays.
 * Each monster and item definition has its own `symbol`.
 */
import { hero } from "./content/hero";
import { itemDefinitions } from "./content/items";
import { monsterDefinitions } from "./content/monsters";
import { createPlayer, spawnItem, spawnMonster } from "./entities";
import { TILE_CHARACTERS } from "./map";
import type { GameState, Position } from "./types";

const PLAYER_ID = 1;

/**
 * Builds a game from an ASCII drawing. Indentation and blank lines around the
 * drawing are ignored, so it can be written inline in a test.
 */
export function fromAscii(drawing: string, options: { seed?: number } = {}): GameState {
  const lines = removeIndentation(drawing);
  const state: GameState = {
    turn: 0,
    rng: options.seed ?? 1,
    status: "playing",
    map: { rows: [] },
    player: createPlayer(PLAYER_ID, { x: 0, y: 0 }),
    monsters: [],
    items: [],
    messages: [],
    nextId: PLAYER_ID + 1,
  };

  let playerFound = false;
  lines.forEach((line, y) => {
    let row = "";
    [...line].forEach((character, x) => {
      const position: Position = { x, y };
      if (isTerrain(character)) {
        row += character;
        return;
      }
      // Anything else stands on a floor cell.
      row += TILE_CHARACTERS.floor;
      if (character === hero.symbol) {
        state.player.position = position;
        playerFound = true;
        return;
      }
      const monster = monsterDefinitions.find((definition) => definition.symbol === character);
      if (monster !== undefined) {
        spawnMonster(state, monster.id, position);
        return;
      }
      const item = itemDefinitions.find((definition) => definition.symbol === character);
      if (item !== undefined) {
        spawnItem(state, item.id, position);
        return;
      }
      throw new Error(`fromAscii: unknown character "${character}" at x=${x}, y=${y}. ${describeKnownSymbols()}`);
    });
    state.map.rows.push(row);
  });

  if (!playerFound) {
    throw new Error(`fromAscii: the drawing has no player "${hero.symbol}"`);
  }
  return state;
}

/** Draws the game as text: a status line, the map, then the latest messages. */
export function toAscii(state: GameState, options: { messages?: number } = {}): string {
  const grid = state.map.rows.map((row) => [...row]);
  const draw = (position: Position, character: string) => {
    const row = grid[position.y];
    if (row !== undefined) row[position.x] = character;
  };

  for (const item of state.items) draw(item.position, symbolOfItem(item.definitionId));
  for (const monster of state.monsters) draw(monster.position, symbolOfMonster(monster.definitionId));
  draw(state.player.position, hero.symbol);

  const { player } = state;
  const header = `turn ${state.turn} · health ${player.health}/${player.maxHealth} · ${state.status}`;
  const messageCount = options.messages ?? 3;
  const latestMessages = (messageCount === 0 ? [] : state.messages.slice(-messageCount)).map((message) => `> ${message}`);
  return [header, ...grid.map((row) => row.join("")), ...latestMessages].join("\n");
}

function isTerrain(character: string): boolean {
  return Object.values(TILE_CHARACTERS).includes(character);
}

function symbolOfMonster(definitionId: string): string {
  return monsterDefinitions.find((definition) => definition.id === definitionId)?.symbol ?? "?";
}

function symbolOfItem(definitionId: string): string {
  return itemDefinitions.find((definition) => definition.id === definitionId)?.symbol ?? "?";
}

function describeKnownSymbols(): string {
  const monsters = monsterDefinitions.map((definition) => `${definition.symbol} ${definition.id}`);
  const items = itemDefinitions.map((definition) => `${definition.symbol} ${definition.id}`);
  return `Known: # wall, . floor, > exit, @ player, ${[...monsters, ...items].join(", ")}`;
}

function removeIndentation(drawing: string): string[] {
  const lines = drawing.split("\n");
  while (lines.length > 0 && lines[0]?.trim() === "") lines.shift();
  while (lines.length > 0 && lines.at(-1)?.trim() === "") lines.pop();
  const indentation = Math.min(
    ...lines.filter((line) => line.trim() !== "").map((line) => line.length - line.trimStart().length),
  );
  return lines.map((line) => line.slice(indentation).trimEnd());
}

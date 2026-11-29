/**
 * Draws a game state on a canvas. Reads the state, never changes it.
 * The whole screen is redrawn after every turn: simple and fast enough here.
 */
import { tileAt } from "../logic/map";
import type { GameState, Position } from "../logic/types";
import { floorVariantSprites, spriteFor, TILE_SIZE, TILESET_COLUMNS, terrainSprites } from "./sprites";

/** Sprite shown for an entity that has no sprite yet: a white frame. */
const MISSING_SPRITE = 60;

export function loadTileset(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load the tileset at ${url}`));
    image.src = url;
  });
}

export function drawGame(canvas: HTMLCanvasElement, tileset: HTMLImageElement, state: GameState, scale: number): void {
  const width = Math.max(...state.map.rows.map((row) => row.length));
  const height = state.map.rows.length;
  canvas.width = width * TILE_SIZE * scale;
  canvas.height = height * TILE_SIZE * scale;

  const painter = canvas.getContext("2d");
  if (painter === null) throw new Error("This browser cannot draw on a canvas");
  painter.imageSmoothingEnabled = false; // keep pixel art sharp

  const drawSprite = (sprite: number, position: Position) => {
    const sourceX = (sprite % TILESET_COLUMNS) * TILE_SIZE;
    const sourceY = Math.floor(sprite / TILESET_COLUMNS) * TILE_SIZE;
    const size = TILE_SIZE * scale;
    painter.drawImage(tileset, sourceX, sourceY, TILE_SIZE, TILE_SIZE, position.x * size, position.y * size, size, size);
  };

  painter.fillStyle = "#1b1b2f";
  painter.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const position = { x, y };
      const tile = tileAt(state.map, position);
      if (tile !== "wall") drawSprite(floorSpriteAt(position), position);
      if (tile !== "floor") drawSprite(terrainSprites[tile], position);
    }
  }

  for (const item of state.items) drawSprite(spriteFor(item.definitionId) ?? MISSING_SPRITE, item.position);
  for (const monster of state.monsters) drawSprite(spriteFor(monster.definitionId) ?? MISSING_SPRITE, monster.position);
  drawSprite(spriteFor(state.player.definitionId) ?? MISSING_SPRITE, state.player.position);
}

/** About one floor cell in FLOOR_VARIANT_ODDS shows a variant picture; the others show the plain floor. */
const FLOOR_VARIANT_ODDS = 7;

/** Same cell, same floor picture: a variation chosen from the coordinates, not at random. */
function floorSpriteAt(position: Position): number {
  const hash = Math.abs((position.x * 374_761_393) ^ (position.y * 668_265_263)) % FLOOR_VARIANT_ODDS;
  return floorVariantSprites[hash] ?? terrainSprites.floor;
}

/**
 * Which picture of the tileset draws what.
 *
 * The tileset (public/assets/tileset.png) stacks two Kenney packs (CC0) of the
 * same style: "Tiny Dungeon" (indices 0 to 131) above "Tiny Town" (132 to 263).
 * It is a grid of 12 × 22 pictures of 16 × 16 pixels. A sprite is its index in
 * that grid, counted left to right, top to bottom, starting at 0.
 * Open docs/tileset-index.png to see every index.
 *
 * The game logic knows nothing about pictures: it only knows definitionIds.
 * A test checks that every monster and item has a sprite here.
 */
import type { Tile } from "../logic/map";

export const TILE_SIZE = 16;
export const TILESET_COLUMNS = 12;

export const terrainSprites: Readonly<Record<Tile, number>> = {
  wall: 40,
  floor: 48,
  exit: 45,
};

/** A few floor variations, mixed in to make the ground less flat. */
export const floorVariantSprites: readonly number[] = [49];

/** definitionId → sprite index. */
export const entitySprites: Readonly<Record<string, number>> = {
  hero: 97,
  slime: 108,
};

export function spriteFor(definitionId: string): number | undefined {
  return entitySprites[definitionId];
}

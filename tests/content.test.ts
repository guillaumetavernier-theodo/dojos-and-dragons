/**
 * Checks that every piece of content is complete: a monster or item added
 * without a sprite, or with a symbol already taken, is caught here.
 */
import { describe, expect, it } from "vitest";
import { hero } from "../src/logic/content/hero";
import { itemDefinitions } from "../src/logic/content/items";
import { monsterDefinitions } from "../src/logic/content/monsters";
import { TILE_CHARACTERS } from "../src/logic/map";
import { spriteFor } from "../src/render/sprites";

const allContent = [hero, ...monsterDefinitions, ...itemDefinitions];

describe("content", () => {
  it.each(allContent.map((definition) => [definition.id]))("gives %s a sprite in src/render/sprites.ts", (id) => {
    expect(spriteFor(id)).toBeTypeOf("number");
  });

  it("gives each definition a unique id", () => {
    const ids = allContent.map((definition) => definition.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives each definition a unique one-character symbol that is not a terrain character", () => {
    const symbols = allContent.map((definition) => definition.symbol);
    const terrain = Object.values(TILE_CHARACTERS);
    expect(symbols.every((symbol) => [...symbol].length === 1)).toBe(true);
    expect(symbols.filter((symbol) => terrain.includes(symbol))).toEqual([]);
    expect(new Set(symbols).size).toBe(symbols.length);
  });
});

import { describe, expect, it } from "vitest";
import { createRng } from "../src/logic/rng";

describe("rng", () => {
  it("gives the same numbers for the same seed", () => {
    const first = createRng({ rng: 42 });
    const second = createRng({ rng: 42 });
    const draws = (rng: typeof first) => Array.from({ length: 5 }, () => rng.integer(1, 100));
    expect(draws(first)).toEqual(draws(second));
  });

  it("gives different numbers for different seeds", () => {
    const first = createRng({ rng: 1 });
    const second = createRng({ rng: 2 });
    const draws = (rng: typeof first) => Array.from({ length: 5 }, () => rng.integer(1, 100));
    expect(draws(first)).not.toEqual(draws(second));
  });

  it("stores its progress in the holder, so the randomness travels with the game state", () => {
    const holder = { rng: 7 };
    createRng(holder).float();
    expect(holder.rng).not.toBe(7);
  });

  it("keeps integer() within both bounds and reaches each of them", () => {
    const rng = createRng({ rng: 3 });
    const draws = Array.from({ length: 1_000 }, () => rng.integer(1, 4));
    expect(Math.min(...draws)).toBe(1);
    expect(Math.max(...draws)).toBe(4);
    expect(draws.every(Number.isInteger)).toBe(true);
  });

  it("refuses an integer() range where min is above max", () => {
    expect(() => createRng({ rng: 1 }).integer(5, 2)).toThrow("min <= max");
  });

  it("refuses to pick from an empty list", () => {
    expect(() => createRng({ rng: 1 }).pick([])).toThrow("empty");
  });
});

/**
 * A seeded random number generator ("rng").
 *
 * Why not Math.random()? Because the game must be deterministic: the same
 * seed and the same key presses must always give the same game. That is what
 * lets us replay a bug, write reliable tests and save a game.
 *
 * The generator's whole memory is one number, stored in `state.rng`. Each draw
 * reads it and writes the next one back, so the randomness travels with the
 * game state.
 */

/**
 * One step of the mulberry32 algorithm: a tiny, fast and well-known generator.
 * Returns a number in [0, 1) and the seed to use for the next draw.
 */
export function nextRandom(seed: number): { value: number; nextSeed: number } {
  const nextSeed = (seed + 0x6d2b79f5) >>> 0;
  let mixed = nextSeed;
  mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
  mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
  const value = ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296;
  return { value, nextSeed };
}

export type Rng = {
  /** A number in [0, 1). */
  float(): number;
  /** A whole number between min and max, both included: integer(1, 4) gives 1, 2, 3 or 4. */
  integer(min: number, max: number): number;
  /** True with the given probability: chance(0.25) is true one time in four. */
  chance(probability: number): boolean;
  /** One element of the list, chosen at random. */
  pick<T>(choices: readonly T[]): T;
};

/** Creates a generator that reads and advances `holder.rng`. */
export function createRng(holder: { rng: number }): Rng {
  const float = (): number => {
    const { value, nextSeed } = nextRandom(holder.rng);
    holder.rng = nextSeed;
    return value;
  };

  const integer = (min: number, max: number): number => {
    if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
      throw new Error(`rng.integer(${min}, ${max}): expected two whole numbers with min <= max`);
    }
    return min + Math.floor(float() * (max - min + 1));
  };

  const chance = (probability: number): boolean => float() < probability;

  const pick = <T>(choices: readonly T[]): T => {
    if (choices.length === 0) throw new Error("rng.pick(): the list is empty");
    const choice = choices[integer(0, choices.length - 1)];
    if (choice === undefined) throw new Error("rng.pick(): index out of range");
    return choice;
  };

  return { float, integer, chance, pick };
}

import { describe, expect, it } from "vitest";
import { checkInvariantsOnRandomGames } from "../helpers/invariants";
import { fromAscii, play } from "../helpers/game";

describe("slime", () => {
  it("crawls one cell toward the player it can see", () => {
    const start = fromAscii(`
      ########
      #@....s#
      ########
    `);
    expect(play(start, ".").monsters[0]?.position).toEqual({ x: 5, y: 1 });
  });

  it("attacks the player when standing next to them", () => {
    const start = fromAscii(`
      #####
      #@s.#
      #####
    `);
    const end = play(start, ".");
    expect(end.player.health).toBe(start.player.maxHealth - 1);
    expect(end.messages.at(-1)).toBe("Slime frappe Héros (-1 PV).");
  });

  it("stays still when the player is out of sight (more than 6 steps away)", () => {
    const start = fromAscii(`
      ###########
      #@.......s#
      ###########
    `);
    expect(play(start, ".").monsters[0]?.position).toEqual({ x: 9, y: 1 });
  });

  it("does not walk through walls to reach the player", () => {
    const start = fromAscii(`
      #####
      #@#s#
      #####
    `);
    expect(play(start, "...").monsters[0]?.position).toEqual({ x: 3, y: 1 });
  });

  it("keeps every invariant in a crowded arena", () => {
    checkInvariantsOnRandomGames({
      start: (seed) =>
        fromAscii(
          `
          #########
          #s.....s#
          #...@...#
          #s.....s#
          #########
        `,
          { seed },
        ),
      games: 50,
      maxTurns: 60,
    });
  });
});

import { describe, expect, it } from "vitest";
import { deepFreeze, fromAscii, play, step } from "./helpers/game";

describe("step: one turn of the game", () => {
  it("moves the player onto a free floor cell", () => {
    const start = fromAscii(`
      #####
      #@..#
      #####
    `);
    expect(play(start, "→").player.position).toEqual({ x: 2, y: 1 });
  });

  it("keeps the player in place when walking into a wall, and says so", () => {
    const start = fromAscii(`
      ####
      #@.#
      ####
    `);
    const end = play(start, "←");
    expect(end.player.position).toEqual({ x: 1, y: 1 });
    expect(end.messages.at(-1)).toBe("Un mur bloque le passage.");
  });

  it("still counts a turn when the move is blocked", () => {
    const start = fromAscii(`
      ###
      #@#
      ###
    `);
    expect(play(start, "←").turn).toBe(1);
  });

  it("attacks a monster instead of moving into it", () => {
    const start = fromAscii(`
      #####
      #@s.#
      #####
    `);
    const end = step(start, { kind: "move", direction: "right" });
    expect(end.player.position).toEqual({ x: 1, y: 1 });
    expect(end.monsters[0]?.health).toBe(1);
  });

  it("removes a monster whose health reaches 0", () => {
    const start = fromAscii(`
      #####
      #@s.#
      #####
    `);
    const end = play(start, "→→");
    expect(end.monsters).toEqual([]);
    expect(end.messages).toContain("Slime est vaincu.");
  });

  it("wins the game when the player reaches the exit", () => {
    const start = fromAscii(`
      #####
      #@.>#
      #####
    `);
    expect(play(start, "→→").status).toBe("won");
  });

  it("loses the game when the player's health reaches 0", () => {
    const start = fromAscii(`
      #####
      #@s.#
      #####
    `);
    start.player.health = 1;
    const end = play(start, ".");
    expect(end.player.health).toBe(0);
    expect(end.status).toBe("lost");
  });

  it("ignores actions once the game is over", () => {
    const start = fromAscii(`
      ####
      #@>#
      ####
    `);
    const won = play(start, "→");
    expect(step(won, { kind: "move", direction: "left" })).toBe(won);
  });

  it("never changes the state it receives (it works on a copy)", () => {
    const start = deepFreeze(
      fromAscii(`
        ######
        #@s..#
        #....#
        ######
      `),
    );
    expect(() => play(start, "→↓→.→")).not.toThrow();
  });
});

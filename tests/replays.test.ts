/**
 * REPLAYS: a fixed seed + fixed moves must always end in the same game.
 *
 * The expected result is stored in __snapshots__/. If a replay turns red, the
 * game behaves differently than before. Read the diff (two maps side by side):
 * - the change is a bug → fix the code.
 * - the change is wanted (a new monster moves differently) → the snapshot is
 *   updated by hand, by typing `! npm run update-snapshots` in Claude Code. Never by the agent.
 */
import { describe, expect, it } from "vitest";
import { newGame, play, toAscii } from "./helpers/game";

describe("replays", () => {
  it("first level, seed 42: walk east along the corridor and fight the first slime", () => {
    const end = play(newGame(42), "↓→→→→→→→→→→→→→→→→");
    expect(toAscii(end)).toMatchSnapshot();
  });

  it("first level, seed 7: go down to the left room", () => {
    const end = play(newGame(7), "↓↓↓↓↓↓→→→→→→→...");
    expect(toAscii(end)).toMatchSnapshot();
  });
});

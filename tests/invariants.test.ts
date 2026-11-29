import { describe, it } from "vitest";
import { checkInvariantsOnRandomGames } from "./helpers/invariants";

describe("invariants", () => {
  it("hold after every turn of 100 random games on the real level", () => {
    checkInvariantsOnRandomGames();
  });
});

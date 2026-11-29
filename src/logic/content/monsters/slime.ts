import type { MonsterDefinition } from "../definitions";

/** How far (in steps) a slime notices the player. */
const SIGHT_RANGE = 6;

/** A slow, harmless-looking blob: it attacks when next to you, otherwise crawls toward you. */
export const slime: MonsterDefinition = {
  id: "slime",
  name: "Slime",
  symbol: "s",
  maxHealth: 3,
  attack: 1,
  traits: [],
  act({ self, state, attack, moveToward, distance }) {
    const player = state.player;
    const stepsToPlayer = distance(self.position, player.position);
    if (stepsToPlayer === 1) {
      attack(self, player);
    } else if (stepsToPlayer <= SIGHT_RANGE) {
      moveToward(self, player.position);
    }
  },
};

/**
 * The only place where health changes.
 *
 * Why one place? Health must always stay between 0 and maxHealth, and reaching
 * 0 must always be handled (a monster disappears, the player loses). If every
 * monster or item changed `health` on its own, one of them would eventually
 * forget a rule. A lint rule (dungeon/health-only-via-combat) enforces this.
 */
import { isPlayer } from "./entities";
import { addMessage } from "./messages";
import type { Entity, GameState } from "./types";

/** Removes up to `amount` health points; handles death. Returns the damage really dealt. */
export function damage(state: GameState, target: Entity, amount: number): number {
  if (amount <= 0 || target.health === 0) return 0;
  const dealt = Math.min(amount, target.health);
  target.health -= dealt;
  if (target.health === 0) handleDeath(state, target);
  return dealt;
}

/** Gives back up to `amount` health points, never above maxHealth nor to the dead. Returns the health really restored. */
export function heal(target: Entity, amount: number): number {
  if (amount <= 0 || target.health === 0) return 0;
  const restored = Math.min(amount, target.maxHealth - target.health);
  target.health += restored;
  return restored;
}

/** One melee hit: the attacker deals its `attack` value to the defender. The message shows the damage really dealt. */
export function attack(state: GameState, attacker: Entity, defender: Entity): void {
  const dealt = Math.max(0, Math.min(attacker.attack, defender.health));
  addMessage(state, `${attacker.name} frappe ${defender.name} (-${dealt} PV).`);
  damage(state, defender, attacker.attack);
}

function handleDeath(state: GameState, deceased: Entity): void {
  if (isPlayer(state, deceased)) {
    state.status = "lost";
    addMessage(state, "Tu es mort. Appuie sur R pour recommencer.");
    return;
  }
  state.monsters = state.monsters.filter((monster) => monster.id !== deceased.id);
  addMessage(state, `${deceased.name} est vaincu.`);
}

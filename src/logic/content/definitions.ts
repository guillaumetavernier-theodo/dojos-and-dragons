/**
 * What a monster or an item IS: its stats and its behaviour.
 *
 * A definition is written once, in its own file. The game state only stores
 * `definitionId`, and looks the definition up when it needs the behaviour.
 */
import type { ItemContext, MonsterContext } from "../context";

/**
 * A named exception to a general rule, e.g. "ethereal" for a creature that
 * walks through walls. Rules and invariants read traits instead of being
 * weakened for one special creature.
 */
export type Trait = string;

export type MonsterDefinition = {
  id: string;
  /** Shown in messages: "Slime frappe Héros". */
  name: string;
  /** One character used in ASCII maps (tests, debug). Must be unique. */
  symbol: string;
  maxHealth: number;
  attack: number;
  traits: readonly Trait[];
  /** Called once per turn, after the player has played. */
  act(context: MonsterContext): void;
};

export type ItemDefinition = {
  id: string;
  name: string;
  /** One character used in ASCII maps (tests, debug). Must be unique. */
  symbol: string;
  /** Called when the player walks onto the item. The item is then removed. */
  onPickup(context: ItemContext): void;
};

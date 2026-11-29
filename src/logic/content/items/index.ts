/**
 * Every item of the game. To add one: create its file next to this one,
 * then add it to the list below.
 */
import type { ItemDefinition } from "../definitions";

export const itemDefinitions: readonly ItemDefinition[] = [];

export function getItemDefinition(id: string): ItemDefinition {
  const definition = itemDefinitions.find((candidate) => candidate.id === id);
  if (definition === undefined) {
    throw new Error(`Unknown item "${id}": add it to src/logic/content/items/index.ts`);
  }
  return definition;
}

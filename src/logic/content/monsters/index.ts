/**
 * Every monster of the game. To add one: create its file next to this one,
 * then add it to the list below.
 */
import type { MonsterDefinition } from "../definitions";
import { slime } from "./slime";

export const monsterDefinitions: readonly MonsterDefinition[] = [slime];

export function getMonsterDefinition(id: string): MonsterDefinition {
  const definition = monsterDefinitions.find((candidate) => candidate.id === id);
  if (definition === undefined) {
    throw new Error(`Unknown monster "${id}": add it to src/logic/content/monsters/index.ts`);
  }
  return definition;
}

/**
 * Creating entities and items, and finding what stands on a cell.
 */
import { hero } from "./content/hero";
import { getItemDefinition } from "./content/items";
import { getMonsterDefinition } from "./content/monsters";
import { samePosition } from "./map";
import type { Entity, GameState, Item, Position } from "./types";

function takeNextId(state: GameState): number {
  const id = state.nextId;
  state.nextId += 1;
  return id;
}

export function createPlayer(id: number, position: Position): Entity {
  return {
    id,
    definitionId: hero.id,
    name: hero.name,
    position: { ...position },
    health: hero.maxHealth,
    maxHealth: hero.maxHealth,
    attack: hero.attack,
  };
}

export function spawnMonster(state: GameState, definitionId: string, position: Position): Entity {
  const definition = getMonsterDefinition(definitionId);
  const monster: Entity = {
    id: takeNextId(state),
    definitionId,
    name: definition.name,
    position: { ...position },
    health: definition.maxHealth,
    maxHealth: definition.maxHealth,
    attack: definition.attack,
  };
  state.monsters.push(monster);
  return monster;
}

export function spawnItem(state: GameState, definitionId: string, position: Position): Item {
  const definition = getItemDefinition(definitionId);
  const item: Item = {
    id: takeNextId(state),
    definitionId,
    name: definition.name,
    position: { ...position },
  };
  state.items.push(item);
  return item;
}

/** The player or monster standing on this cell, if any. */
export function creatureAt(state: GameState, position: Position): Entity | undefined {
  if (samePosition(state.player.position, position)) return state.player;
  return state.monsters.find((monster) => samePosition(monster.position, position));
}

export function monsterAt(state: GameState, position: Position): Entity | undefined {
  return state.monsters.find((monster) => samePosition(monster.position, position));
}

export function itemsAt(state: GameState, position: Position): Item[] {
  return state.items.filter((item) => samePosition(item.position, position));
}

export function isPlayer(state: GameState, entity: Entity): boolean {
  return entity.id === state.player.id;
}

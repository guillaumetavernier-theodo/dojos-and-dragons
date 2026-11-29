/**
 * Wires the browser to the game: keyboard in, pictures out.
 *
 * This file is outside src/logic, so it may use the browser (window, document)
 * and real randomness to pick a seed. Add ?seed=42 to the URL to replay a game.
 */
import { newGame } from "./logic/level";
import { step } from "./logic/step";
import type { Action, GameState } from "./logic/types";
import { drawHud } from "./render/hud";
import { drawGame, loadTileset } from "./render/renderer";
import "./menu.css";
import { isGameVisible, setUpTabs } from "./menu";
import "./style.css";

/** Arrows, ZQSD (AZERTY) and WASD (QWERTY) all move; space waits. */
const ACTIONS_BY_KEY: Readonly<Record<string, Action>> = {
  ArrowUp: { kind: "move", direction: "up" },
  ArrowDown: { kind: "move", direction: "down" },
  ArrowLeft: { kind: "move", direction: "left" },
  ArrowRight: { kind: "move", direction: "right" },
  z: { kind: "move", direction: "up" },
  w: { kind: "move", direction: "up" },
  s: { kind: "move", direction: "down" },
  q: { kind: "move", direction: "left" },
  a: { kind: "move", direction: "left" },
  d: { kind: "move", direction: "right" },
  " ": { kind: "wait" },
  ".": { kind: "wait" },
};

function findElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) throw new Error(`Missing element ${selector} in index.html`);
  return element;
}

function pickSeed(): number {
  const fromUrl = Number(new URLSearchParams(window.location.search).get("seed"));
  return Number.isInteger(fromUrl) && fromUrl > 0 ? fromUrl : Math.floor(Math.random() * 1_000_000) + 1;
}

/** Room the side panel (HUD, journal) takes next to the map on a wide screen; below it on a narrow one. */
const SIDE_PANEL_WIDTH = 300;
const WIDE_SCREEN = 900;
const MAX_ZOOM = 3;

function mapPixelWidth(state: GameState): number {
  return Math.max(...state.map.rows.map((row) => row.length)) * 16;
}

/** How much the map can be enlarged to fill the room left on screen (not rounded: 1.7 is fine). */
function fitZoom(state: GameState): number {
  const width = mapPixelWidth(state);
  const height = state.map.rows.length * 16;
  const wide = window.innerWidth > WIDE_SCREEN;
  const menuHeight = document.querySelector(".menu")?.getBoundingClientRect().height ?? 0;
  const availableWidth = window.innerWidth - (wide ? SIDE_PANEL_WIDTH + 24 : 0) - 40;
  const availableHeight = wide ? window.innerHeight - menuHeight - 40 : Number.POSITIVE_INFINITY;
  return Math.max(1, Math.min(MAX_ZOOM, availableWidth / width, availableHeight / height));
}

/** The map is drawn at a whole scale (sharp pixels), the next one up from the zoom… */
function pickScale(state: GameState): number {
  return Math.min(MAX_ZOOM, Math.ceil(fitZoom(state)));
}

/** …then shown on screen at the exact zoom, so it fills the room. */
function fitCanvas(canvas: HTMLCanvasElement, state: GameState): void {
  const width = mapPixelWidth(state);
  canvas.style.width = `${Math.floor(width * fitZoom(state))}px`;
}

async function start(): Promise<void> {
  const canvas = findElement<HTMLCanvasElement>("#game");
  const hud = findElement<HTMLElement>("#hud");
  const messages = findElement<HTMLElement>("#messages");
  const tileset = await loadTileset("/assets/tileset.png");

  let seed = pickSeed();
  let state = newGame(seed);

  const render = () => {
    drawGame(canvas, tileset, state, pickScale(state));
    fitCanvas(canvas, state);
    drawHud(hud, messages, state, seed);
  };

  setUpTabs();
  window.addEventListener("keydown", (event) => {
    // Cmd, Ctrl or Alt + a key is a browser shortcut (reload, bookmark…), not a move.
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    // The board is shown: the keys are not for the game.
    if (!isGameVisible()) return;
    if (event.key === "r" || event.key === "R") {
      seed = pickSeed();
      state = newGame(seed);
      render();
      return;
    }
    // Caps lock on: "Z" is still a move up.
    const action = ACTIONS_BY_KEY[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (action === undefined) return;
    event.preventDefault();
    state = step(state, action);
    render();
  });
  window.addEventListener("resize", render);

  render();
}

start().catch((error: unknown) => {
  document.body.textContent = `Erreur au démarrage : ${String(error)}`;
});

/**
 * Wires the browser to the game. For now: an empty dungeon floor.
 */
import "./style.css";

const canvas = document.querySelector<HTMLCanvasElement>("#game");
const context = canvas?.getContext("2d");
if (canvas !== null && context !== null && context !== undefined) {
  canvas.width = 26 * 16;
  canvas.height = 12 * 16;
  context.fillStyle = "#1c1c2e";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#e8e6e3";
  context.font = "16px monospace";
  context.fillText("Dojos & Dragons", 16, 32);
}

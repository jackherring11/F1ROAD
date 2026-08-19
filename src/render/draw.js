// ─── Frame orchestration ─────────────────────────────────────────────────────
// Draws one frame: background grass, then the track, kerbs, finish line, car.

import { canvas, ctx } from '../state.js';
import { drawTrack, drawKerbs } from './track.js';
import { drawFinishLine } from './finishLine.js';
import { drawPlayer } from './player.js';

export function draw() {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0d1a0d'; // dark green grass
  ctx.fillRect(0, 0, W, H);

  // Subtle grass texture grid.
  ctx.strokeStyle = '#0e1e0e';
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  drawTrack();
  drawKerbs();
  drawFinishLine();
  drawPlayer();
}

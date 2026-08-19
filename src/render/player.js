// ─── Player car rendering ────────────────────────────────────────────────────
// Draws the F1 car (see carShape.js) in the currently-selected team livery,
// rotated by the car's heading. After a track-limits warning the outline turns
// yellow as a clear, livery-independent warning cue.

import { ctx, player, state } from '../state.js';
import { MAX_SPEED, HELMET_SIZE } from '../config.js';
import { drawCarShape } from './carShape.js';

export function drawPlayer() {
  // Speed trail.
  if (Math.abs(player.speed) > 50) {
    ctx.save();
    const alpha = Math.min((Math.abs(player.speed) - 50) / (MAX_SPEED - 50), 1) * 0.3;
    ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
    ctx.lineWidth = 2;
    const trailLen = (Math.abs(player.speed) / MAX_SPEED) * 32;
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.lineTo(
      player.x - Math.cos(player.angle) * trailLen,
      player.y - Math.sin(player.angle) * trailLen,
    );
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.angle);
  const outline = player.warnings > 0 ? '#ffcc00' : '#141414';
  drawCarShape(ctx, HELMET_SIZE, state.livery, outline);
  ctx.restore();
}

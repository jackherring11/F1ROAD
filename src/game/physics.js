// ─── Car movement ────────────────────────────────────────────────────────────

import { player, canvas } from '../state.js';
import { MAX_SPEED } from '../config.js';

// Advance the car's position based on its current speed and angle.
export function updatePlayer(dt) {
  const scale = Math.min(canvas.width, canvas.height);
  const pxSpeed = (player.speed / MAX_SPEED) * scale * 0.35;
  player.x += Math.cos(player.angle) * pxSpeed * dt;
  player.y += Math.sin(player.angle) * pxSpeed * dt;
  if (player.warningCooldown > 0) player.warningCooldown -= dt;
}

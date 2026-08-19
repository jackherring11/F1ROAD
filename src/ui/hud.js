// ─── Heads-up display ────────────────────────────────────────────────────────
// The live lap / time / best / speed / warning readout above the canvas.

import { player, state } from '../state.js';
import { MAX_SPEED } from '../config.js';
import { formatTime } from '../utils.js';

export function updateHUD() {
  document.getElementById('hud-time').textContent =
    state.lapInProgress ? formatTime(state.lapTime) : '0:00.000';
  document.getElementById('hud-best').textContent = formatTime(state.track?.lapRecord);
  document.getElementById('hud-speed').textContent = Math.abs(Math.round(player.speed));
  const pct = Math.abs(player.speed) / MAX_SPEED * 100;
  document.getElementById('speed-fill').style.width = pct + '%';
}

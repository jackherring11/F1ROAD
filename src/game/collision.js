// ─── Track limits ────────────────────────────────────────────────────────────
// Detects when the car is off the asphalt and enforces the two-strikes rule.

import { player, state } from '../state.js';
import { stopGame } from './engine.js';
import { pushView } from '../ui/nav.js';

let warnBannerTimeout = null;

// Cancel a pending "hide warning banner" timer (used when resetting a race).
export function clearWarnBanner() {
  clearTimeout(warnBannerTimeout);
}

// Is the point (px, py) within half a track-width of the centre-line?
export function pointOnTrack(px, py) {
  const half = state.trackWidthPx / 2;
  const pts = state.trackPath;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[(i + 1) % n];
    const dx = bx - ax, dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) continue;
    let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    const cx = ax + t * dx - px;
    const cy = ay + t * dy - py;
    if (cx * cx + cy * cy <= half * half) return true;
  }
  return false;
}

// Each frame: if off track, add a warning; the second warning is a DNF.
export function checkOffTrack() {
  if (!pointOnTrack(player.x, player.y) && player.warningCooldown <= 0) {
    player.warnings++;
    player.warningCooldown = 2.5;
    if (player.warnings >= 2) {
      stopGame();
      document.getElementById('dnf-overlay').style.display = 'flex';
      pushView('dnf');
      return;
    }
    const banner = document.getElementById('warning-banner');
    banner.style.display = 'block';
    clearTimeout(warnBannerTimeout);
    warnBannerTimeout = setTimeout(() => { banner.style.display = 'none'; }, 2000);
    document.getElementById('hud-warn').textContent = player.warnings + '/1';
  }
}

// ─── Lap timing & finish line ────────────────────────────────────────────────
// Detects when the car crosses the start/finish line to complete a lap.

import { player, state } from '../state.js';
import { stopGame } from './engine.js';
import { pushView } from '../ui/nav.js';
import { saveBest, loadName } from '../storage.js';
import { formatTime } from '../utils.js';
import { submitLap, fetchTop, leaderboardEnabled } from '../leaderboard.js';

// Which side of the finish line the point is on (+1 / -1).
export function sideOfLine(px, py) {
  const [a, b] = state.finishLinePts;
  const cross = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
  return cross > 0 ? 1 : -1;
}

// Distance to the finish-line SEGMENT (clamped), not the infinite line.
export function distToFinishLine(px, py) {
  const [a, b] = state.finishLinePts;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const lenSq = dx * dx + dy * dy || 1;
  let t = ((px - a[0]) * dx + (py - a[1]) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const cx = a[0] + t * dx - px;
  const cy = a[1] + t * dy - py;
  return Math.hypot(cx, cy);
}

export function checkFinishLine() {
  if (Math.abs(player.speed) < 20) return;
  const side = sideOfLine(player.x, player.y);
  if (state.lastSide === null) { state.lastSide = side; return; }

  const distLine = distToFinishLine(player.x, player.y);

  // Arm the lap only once the car has driven well away from the line, so the
  // crossing that completes a lap is a full loop, not a nudge near the start.
  if (!state.lapArmed && distLine > state.trackWidthPx * 3) state.lapArmed = true;

  if (side !== state.lastSide) {
    state.lastSide = side;
    if (!state.lapArmed) return;                    // crossing before a full lap → ignore
    if (distLine > state.trackWidthPx) return;      // must cross the actual line segment
    const elapsed = performance.now() - state.lapStart;
    showLapComplete(elapsed);
  }
}

function showLapComplete(ms) {
  stopGame();
  const isNew = !state.track.lapRecord || ms < state.track.lapRecord;
  if (isNew) {
    state.track.lapRecord = ms;
    saveBest(state.currentTrackKey, ms);
  }
  document.getElementById('lap-time-msg').textContent = 'Lap Time: ' + formatTime(ms);
  document.getElementById('lap-best-msg').textContent = isNew
    ? '🏆 NEW BEST LAP!'
    : 'Best: ' + formatTime(state.track.lapRecord);
  document.getElementById('lap-overlay').style.display = 'flex';
  pushView('lap');
  state.lapCount++;
  document.getElementById('hud-lap').textContent = state.lapCount;
  state.lapStart = performance.now();
  state.lapInProgress = true;
  state.lapArmed = false; // must drive a full loop again before the next lap counts

  // Leaderboard: submit a new personal best, then show the global top 5.
  const trackKey = state.currentTrackKey;
  if (isNew) {
    submitLap(loadName(), trackKey, ms).then(() => updateLeaderboard(trackKey, ms));
  } else {
    updateLeaderboard(trackKey, ms);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

async function updateLeaderboard(trackKey, myMs) {
  const el = document.getElementById('lap-leaderboard');
  if (!leaderboardEnabled) { el.style.display = 'none'; return; }
  el.style.display = 'block';
  el.innerHTML = '<div class="lb-title">Global Top 5 · loading…</div>';
  const rows = await fetchTop(trackKey, 5);
  // The overlay may have been dismissed while we waited.
  if (document.getElementById('lap-overlay').style.display === 'none') return;
  if (!rows.length) {
    el.innerHTML = '<div class="lb-title">Global Top 5</div><div class="lb-empty">No times yet — you could be first!</div>';
    return;
  }
  const myName = loadName();
  let html = '<div class="lb-title">Global Top 5</div>';
  rows.forEach((r, i) => {
    const you = r.player_name === myName && r.time_ms === Math.round(myMs);
    html += `<div class="lb-row${you ? ' you' : ''}">`
      + `<span class="lb-pos">${i + 1}</span>`
      + `<span class="lb-name">${escapeHtml(r.player_name)}</span>`
      + `<span class="lb-time">${formatTime(r.time_ms)}</span></div>`;
  });
  el.innerHTML = html;
}

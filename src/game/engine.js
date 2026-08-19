// ─── Game engine ─────────────────────────────────────────────────────────────
// Owns the game lifecycle: starting/stopping a race, sizing the canvas,
// building the track for the current canvas size, and the per-frame loop.

import { canvas, ctx, player, state } from '../state.js';
import { CAR_WIDTH } from '../config.js';
import { TRACKS } from '../tracks/index.js';
import { handleInput } from './input.js';
import { updatePlayer } from './physics.js';
import { checkOffTrack, clearWarnBanner } from './collision.js';
import { checkFinishLine } from './lap.js';
import { updateHUD } from '../ui/hud.js';
import { draw } from '../render/draw.js';
import { smoothClosedPath } from '../spline.js';

// Register one-time listeners. Called from main.js at startup.
export function initEngine() {
  window.addEventListener('resize', () => {
    if (state.gameRunning) { resizeCanvas(); buildTrackPath(); }
  });
}

export function startGame(trackKey) {
  // Cancel any previous pending start before setting up a new one.
  if (state.startRafId) { cancelAnimationFrame(state.startRafId); state.startRafId = null; }
  stopGame();
  state.currentTrackKey = trackKey;
  state.track = TRACKS[trackKey];
  state.navStack = ['select', 'game'];
  document.getElementById('dnf-overlay').style.display = 'none';
  document.getElementById('lap-overlay').style.display = 'none';
  document.getElementById('screen-select').style.display = 'none';
  document.getElementById('screen-game').style.display = 'flex';
  state.startRafId = requestAnimationFrame(() => {
    state.startRafId = null;
    resizeCanvas();
    buildTrackPath();
    resetPlayer();
    updateHUD();
    state.gameRunning = true;
    state.lastTime = performance.now();
    state.animFrame = requestAnimationFrame(gameLoop);
  });
}

export function stopGame() {
  state.gameRunning = false;
  if (state.animFrame) { cancelAnimationFrame(state.animFrame); state.animFrame = null; }
  if (state.startRafId) { cancelAnimationFrame(state.startRafId); state.startRafId = null; }
}

export function resizeCanvas() {
  const hudEl = document.getElementById('hud');
  const hudH = hudEl ? hudEl.offsetHeight : 60;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight - hudH;
}

export function buildTrackPath() {
  const W = canvas.width, H = canvas.height;
  // Control points from the track file, scaled to the current canvas...
  const controlPoints = state.track.pathPoints.map(([nx, ny]) => [nx * W, ny * H]);
  // ...then smoothed into a dense curve so the track isn't blocky. Everything
  // downstream (drawing, kerbs, collision) uses this smoothed path.
  state.trackPath = smoothClosedPath(controlPoints);
  // Track width is a fixed multiple of the car, independent of per-track values.
  state.trackWidthPx = CAR_WIDTH * state.trackWidthRatio;

  // Derive the start/finish from the track itself: find the point on the racing
  // line nearest the track's start position, then square the finish line across
  // the track there and spawn the car on the line facing along the track. This
  // guarantees the line is in-line with the track, the right size, and the spawn
  // is never at a weird angle.
  const path = state.trackPath;
  const n = path.length;
  const sx = state.track.startPos[0] * W, sy = state.track.startPos[1] * H;
  let k = 0, best = Infinity;
  for (let i = 0; i < n; i++) {
    const dx = path[i][0] - sx, dy = path[i][1] - sy;
    const d = dx * dx + dy * dy;
    if (d < best) { best = d; k = i; }
  }
  const a = path[k], b = path[(k + 1) % n];
  let tx = b[0] - a[0], ty = b[1] - a[1];
  const tl = Math.hypot(tx, ty) || 1;
  tx /= tl; ty /= tl;
  state.spawnX = a[0];
  state.spawnY = a[1];
  state.spawnAngle = Math.atan2(ty, tx);
  const px = -ty, py = tx; // perpendicular to the track
  const half = state.trackWidthPx * 0.6;
  state.finishLinePts = [[a[0] - px * half, a[1] - py * half], [a[0] + px * half, a[1] + py * half]];
}

export function resetPlayer() {
  // Spawn on the finish line, facing along the track (computed in buildTrackPath).
  player.x = state.spawnX;
  player.y = state.spawnY;
  player.angle = state.spawnAngle;
  player.speed = 0;
  player.steer = 0;
  player.warnings = 0;
  player.onTrack = true;
  player.warningCooldown = 4; // grace period on spawn

  // The timer does NOT start yet — it waits for the driver's first move.
  state.lapStart = null;
  state.lapTime = 0;
  state.lapCount = 1;
  state.lapInProgress = false;
  state.pendingStart = true;
  state.gameStarted = true;
  state.lastSide = null;
  state.lapArmed = false;

  // Clear any lingering warning banner from a previous run.
  clearWarnBanner();
  document.getElementById('warning-banner').style.display = 'none';
  document.getElementById('start-hint').style.display = 'block';
  document.getElementById('hud-warn').textContent = '0/1';
  document.getElementById('hud-lap').textContent = '1';
}

export function restartRace() {
  document.getElementById('dnf-overlay').style.display = 'none';
  document.getElementById('lap-overlay').style.display = 'none';
  state.navStack = ['select', 'game'];
  buildTrackPath();
  resetPlayer();
  updateHUD();
  state.gameRunning = true;
  state.lastTime = performance.now();
  state.animFrame = requestAnimationFrame(gameLoop);
}

export function continueLap() {
  document.getElementById('lap-overlay').style.display = 'none';
  // Normalize stack so the top is the game view.
  if (state.navStack[state.navStack.length - 1] === 'lap') state.navStack.pop();
  state.gameRunning = true;
  state.lastTime = performance.now();
  state.animFrame = requestAnimationFrame(gameLoop);
}

export function gameLoop(now) {
  if (!state.gameRunning) return;
  const dt = Math.min((now - state.lastTime) / 1000, 0.05);
  state.lastTime = now;

  handleInput(dt);

  // Start the timer the instant the car first moves.
  if (state.pendingStart && Math.abs(player.speed) > 0) {
    state.pendingStart = false;
    state.lapInProgress = true;
    state.lapStart = performance.now();
    document.getElementById('start-hint').style.display = 'none';
  }

  updatePlayer(dt);
  checkOffTrack();
  checkFinishLine();
  if (state.lapInProgress && state.lapStart) state.lapTime = performance.now() - state.lapStart;
  updateHUD();
  draw();

  state.animFrame = requestAnimationFrame(gameLoop);
}

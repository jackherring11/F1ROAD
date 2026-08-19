// ─── Shared game state ───────────────────────────────────────────────────────
// The single-file version used lots of top-level variables shared between
// functions. In a multi-file project we keep that shared, mutable state here so
// every module reads and writes the same objects.

import { TRACK_WIDTH_RATIO } from './config.js';
import { LIVERIES } from './liveries.js';

// The canvas is in index.html; main.js is a module (deferred), so the DOM is
// ready by the time this runs.
export const canvas = document.getElementById('gameCanvas');
export const ctx = canvas.getContext('2d');

// The player's helmet/car.
export const player = {
  x: 0,
  y: 0,
  angle: 0,
  speed: 0,
  steer: 0, // current steering rate (eases toward the target for resistance)
  warnings: 0,
  onTrack: true,
  warningCooldown: 0,
};

// Everything else the simulation needs to share, grouped in one object so that
// reassignments (state.foo = ...) are visible across all modules.
export const state = {
  gameRunning: false,
  animFrame: null,
  startRafId: null,
  currentTrackKey: null,
  track: null,
  trackPath: null,
  trackWidthPx: 0,
  trackWidthRatio: TRACK_WIDTH_RATIO,

  // Spawn point + heading, derived from the track each time it's built.
  spawnX: 0,
  spawnY: 0,
  spawnAngle: 0,

  lapStart: null,
  lapTime: 0,
  lapCount: 1,
  lapInProgress: false,
  pendingStart: false, // true after spawn until the first throttle input

  gameStarted: false,
  lapArmed: false,
  finishLinePts: null,
  lastSide: null,
  lastTime: 0,

  // Views: 'select' (menu), 'game' (racing), 'lap' (lap overlay), 'dnf' (dnf overlay)
  navStack: ['select'],

  // Currently-selected team livery (the menu picker updates this).
  livery: LIVERIES[0],
};

// Currently-held keys, keyed by KeyboardEvent.code.
export const keys = {};

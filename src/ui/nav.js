// ─── Navigation between views ────────────────────────────────────────────────
// Views: 'select' (menu), 'game' (racing), 'lap' (lap overlay), 'dnf' (dnf overlay).
// The current path is tracked in state.navStack.

import { state } from '../state.js';
import { stopGame } from '../game/engine.js';
import { buildGrid } from './menu.js';
import { refreshMenuLeaderboard } from './menuLeaderboard.js';

export function pushView(v) {
  state.navStack.push(v);
}

export function goToMenu() {
  stopGame();
  state.navStack = ['select'];
  document.getElementById('screen-game').style.display = 'none';
  document.getElementById('screen-select').style.display = 'flex';
  document.getElementById('dnf-overlay').style.display = 'none';
  document.getElementById('lap-overlay').style.display = 'none';
  document.getElementById('warning-banner').style.display = 'none';
  document.getElementById('start-hint').style.display = 'none';
  buildGrid();
  refreshMenuLeaderboard();
}

// Step back to the menu (there's no mid-race "continue" any more).
export function goBack() {
  goToMenu();
}

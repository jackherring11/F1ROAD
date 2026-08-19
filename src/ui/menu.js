// ─── Track-select menu ───────────────────────────────────────────────────────

import { TRACKS } from '../tracks/index.js';
import { formatTime } from '../utils.js';
import { startGame } from '../game/engine.js';

const grid = document.getElementById('track-grid');

// (Re)build the grid of track cards. Called on load and when returning to menu.
export function buildGrid() {
  grid.innerHTML = '';
  Object.entries(TRACKS).forEach(([key, t]) => {
    const card = document.createElement('div');
    card.className = 'track-card';
    card.innerHTML =
      `<h3>${t.name}</h3>` +
      `<div class="country">${t.country}</div>` +
      `<div class="record">Best: ${formatTime(t.lapRecord)}</div>`;
    card.onclick = () => startGame(key);
    grid.appendChild(card);
  });
}

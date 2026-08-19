// ─── Menu leaderboard ────────────────────────────────────────────────────────
// Shows the global Top 10 for a track on the home screen, with tabs to switch
// between tracks. Hidden entirely if the leaderboard isn't configured.

import { TRACKS } from '../tracks/index.js';
import { fetchTop, leaderboardEnabled } from '../leaderboard.js';
import { formatTime } from '../utils.js';
import { loadName } from '../storage.js';

const section = document.getElementById('menu-leaderboard');
const selectEl = document.getElementById('lb-select');
const listEl = document.getElementById('lb-list');
const keys = Object.keys(TRACKS);
let selectedKey = keys[0];

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

export function buildMenuLeaderboard() {
  if (!leaderboardEnabled) { section.style.display = 'none'; return; }
  section.style.display = 'flex';
  selectEl.innerHTML = keys.map((k) => `<option value="${k}">${escapeHtml(TRACKS[k].name)}</option>`).join('');
  selectEl.value = selectedKey;
  selectEl.onchange = () => { selectedKey = selectEl.value; render(); };
  render();
}

// Re-fetch the currently-shown track (called when returning to the menu).
export function refreshMenuLeaderboard() {
  if (leaderboardEnabled) render();
}

async function render() {
  listEl.innerHTML = '<div class="lb-empty">Loading…</div>';
  const wanted = selectedKey;
  const rows = await fetchTop(wanted, 10);
  if (wanted !== selectedKey) return; // a different tab was picked while loading
  if (!rows.length) {
    listEl.innerHTML = '<div class="lb-empty">No times yet — be the first!</div>';
    return;
  }
  const myName = loadName();
  listEl.innerHTML = rows.map((r, i) =>
    `<div class="lb-row${r.player_name === myName ? ' you' : ''}">`
    + `<span class="lb-pos">${i + 1}</span>`
    + `<span class="lb-name">${escapeHtml(r.player_name)}</span>`
    + `<span class="lb-time">${formatTime(r.time_ms)}</span></div>`
  ).join('');
}

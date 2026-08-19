// ─── Entry point ─────────────────────────────────────────────────────────────
// Wires the modules together and starts the app. Loaded by index.html.

import './style.css';
import { initInput } from './game/input.js';
import { initEngine, restartRace } from './game/engine.js';
import { buildGrid } from './ui/menu.js';
import { buildLiveryPicker } from './ui/liveries.js';
import { buildMenuLeaderboard } from './ui/menuLeaderboard.js';
import { goBack, goToMenu } from './ui/nav.js';
import { loadName, saveName } from './storage.js';

// One-time setup.
initInput();
initEngine();
buildLiveryPicker();
buildGrid();
buildMenuLeaderboard();

// Driver name (used for leaderboard submissions), remembered across sessions.
const nameInput = document.getElementById('driver-input');
nameInput.value = loadName();
nameInput.addEventListener('input', () => saveName(nameInput.value.trim()));

// Wire up the buttons that used inline onclick in the old single-file version.
document.getElementById('back-btn').addEventListener('click', goBack);
document.getElementById('dnf-retry').addEventListener('click', restartRace);
document.getElementById('dnf-menu').addEventListener('click', goToMenu);
document.getElementById('lap-next').addEventListener('click', restartRace);
document.getElementById('lap-menu').addEventListener('click', goToMenu);

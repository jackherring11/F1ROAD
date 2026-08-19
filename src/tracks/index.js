// ─── Track registry ──────────────────────────────────────────────────────────
// Collects every track into one map, keyed by a short id used in the URL/storage.
// To add a track: create a new file in this folder and import it here.

import monaco from './monaco.js';
import silverstone from './silverstone.js';
import spa from './spa.js';
import saopaulo from './saopaulo.js';
import monza from './monza.js';
import { loadBest } from '../storage.js';

export const TRACKS = {
  monaco,
  silverstone,
  spa,
  saopaulo,
  monza,
};

// Load any saved best lap times so the menu and HUD show them.
Object.keys(TRACKS).forEach((key) => {
  const saved = loadBest(key);
  if (saved != null) TRACKS[key].lapRecord = saved;
});

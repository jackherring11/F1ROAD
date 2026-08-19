// ─── Persistence for best lap times ──────────────────────────────────────────
// For now this uses the browser's localStorage (best times are saved on this
// device only). This is the single place to swap in a cloud leaderboard
// (e.g. Supabase) later — the rest of the game just calls loadBest / saveBest.
//
// All access is guarded: some sandboxed/embedded frames block localStorage and
// throw on access. If that happens we just skip persistence rather than let the
// whole game fail to start.

const PREFIX = 'f1road_best_';

// Return the saved best lap (ms) for a track, or null if none / unavailable.
export function loadBest(trackKey) {
  try {
    const saved = localStorage.getItem(PREFIX + trackKey);
    return saved != null ? parseFloat(saved) : null;
  } catch {
    return null;
  }
}

// Save a new best lap (ms) for a track. No-op if storage is unavailable.
export function saveBest(trackKey, ms) {
  try {
    localStorage.setItem(PREFIX + trackKey, ms);
  } catch {
    // storage blocked — ignore
  }
}

const LIVERY_KEY = 'f1road_livery';

// Return the saved livery id, or null.
export function loadLivery() {
  try {
    return localStorage.getItem(LIVERY_KEY);
  } catch {
    return null;
  }
}

// Remember the selected livery id.
export function saveLivery(id) {
  try {
    localStorage.setItem(LIVERY_KEY, id);
  } catch {
    // storage blocked — ignore
  }
}

const NAME_KEY = 'f1road_name';

// The driver name used for leaderboard submissions.
export function loadName() {
  try {
    return localStorage.getItem(NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function saveName(name) {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch {
    // storage blocked — ignore
  }
}

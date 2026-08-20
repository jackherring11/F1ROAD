// ─── Global leaderboard (Supabase) ───────────────────────────────────────────
// Submits completed laps and fetches the fastest times per track. Everything is
// wrapped so the game keeps working (with local best times) if Supabase isn't
// configured or is unreachable.

import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// True only when both env vars are present (see .env).
export const leaderboardEnabled = Boolean(url && key);

const supabase = leaderboardEnabled ? createClient(url, key) : null;

// Submit a lap time. Fire-and-forget; never throws.
export async function submitLap(playerName, track, timeMs) {
  if (!supabase) return;
  try {
    await supabase.from('lap_times').insert({
      player_name: (playerName || 'Anonymous').slice(0, 24),
      track,
      time_ms: Math.round(timeMs),
    });
  } catch (e) {
    console.warn('[leaderboard] submit failed:', e.message || e);
  }
}

// Fetch the fastest `limit` DRIVERS for a track (each driver's best lap only).
// Returns [] on any problem.
export async function fetchTop(track, limit = 5) {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('lap_times')
      .select('player_name, time_ms')
      .eq('track', track)
      .order('time_ms', { ascending: true })
      .limit(200);
    if (error) throw error;
    // Rows are fastest-first, so the first time we see a name is that driver's
    // best. Keep one row per driver.
    const seen = new Set();
    const unique = [];
    for (const r of data || []) {
      if (seen.has(r.player_name)) continue;
      seen.add(r.player_name);
      unique.push(r);
      if (unique.length >= limit) break;
    }
    return unique;
  } catch (e) {
    console.warn('[leaderboard] fetch failed:', e.message || e);
    return [];
  }
}

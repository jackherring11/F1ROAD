// ─── Small shared helpers ────────────────────────────────────────────────────

// Format a duration in milliseconds as M:SS.mmm (e.g. 83456 -> "1:23.456").
export function formatTime(ms) {
  if (!ms) return '--:--.---';
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const msec = ms % 1000;
  return `${m}:${String(s).padStart(2, '0')}.${String(Math.floor(msec)).padStart(3, '0')}`;
}

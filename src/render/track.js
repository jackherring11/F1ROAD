// ─── Track & kerb rendering ──────────────────────────────────────────────────

import { ctx, state } from '../state.js';

// Compute perpendicular offset points for one side of the track.
function getOffsetPath(pts, offset, closed) {
  const n = pts.length;
  const result = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];

    // Average of neighboring segment normals.
    let nx = 0, ny = 0, count = 0;
    if (closed || i > 0) {
      const dx = curr[0] - prev[0], dy = curr[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      nx -= dy / len; ny += dx / len; count++;
    }
    if (closed || i < n - 1) {
      const dx = next[0] - curr[0], dy = next[1] - curr[1];
      const len = Math.hypot(dx, dy) || 1;
      nx -= dy / len; ny += dx / len; count++;
    }
    if (count > 0) { nx /= count; ny /= count; }
    const nl = Math.hypot(nx, ny) || 1;
    result.push([curr[0] + (nx / nl) * offset, curr[1] + (ny / nl) * offset]);
  }
  return result;
}

export function drawTrack() {
  const pts = state.trackPath;
  const n = pts.length;
  const trackWidthPx = state.trackWidthPx;

  // Shadow/glow under track.
  ctx.save();
  ctx.strokeStyle = '#00000066';
  ctx.lineWidth = trackWidthPx + 14;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Asphalt surface.
  ctx.save();
  ctx.strokeStyle = '#383838';
  ctx.lineWidth = trackWidthPx;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Subtle tarmac grain texture (second pass slightly lighter).
  ctx.save();
  ctx.strokeStyle = '#3e3e3e';
  ctx.lineWidth = trackWidthPx - 6;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.setLineDash([8, 200]);
  ctx.lineDashOffset = 4;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

export function drawKerbs() {
  const pts = state.trackPath;
  const half = state.trackWidthPx / 2;
  const kerbWidth = Math.max(6, state.trackWidthPx * 0.18);

  // Get both edge offset paths.
  const outerPts = getOffsetPath(pts, half - kerbWidth / 2, true);
  const innerPts = getOffsetPath(pts, -(half - kerbWidth / 2), true);

  drawKerbStripes(outerPts, kerbWidth);
  drawKerbStripes(innerPts, kerbWidth);
}

function drawKerbStripes(edgePts, kerbWidth) {
  const n = edgePts.length;
  // Cumulative arc length determines when stripes switch colour.
  const stripeLen = Math.max(state.trackWidthPx * 0.55, 18);
  let dist = 0;

  for (let i = 0; i < n; i++) {
    const a = edgePts[i];
    const b = edgePts[(i + 1) % n];
    const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (segLen < 0.5) continue;

    // Draw sub-segments with alternating colours.
    let traveled = 0;
    while (traveled < segLen) {
      const remaining = segLen - traveled;
      const stripeRemaining = stripeLen - (dist % stripeLen);
      const segEnd = Math.min(remaining, stripeRemaining);
      const t0 = traveled / segLen;
      const t1 = (traveled + segEnd) / segLen;
      const x0 = a[0] + (b[0] - a[0]) * t0;
      const y0 = a[1] + (b[1] - a[1]) * t0;
      const x1 = a[0] + (b[0] - a[0]) * t1;
      const y1 = a[1] + (b[1] - a[1]) * t1;

      const stripeIndex = Math.floor(dist / stripeLen);
      ctx.save();
      ctx.strokeStyle = stripeIndex % 2 === 0 ? '#e10600' : '#ffffff';
      ctx.lineWidth = kerbWidth;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      ctx.restore();

      dist += segEnd;
      traveled += segEnd;
    }
  }
}

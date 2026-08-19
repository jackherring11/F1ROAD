// ─── Smooth curves through track points ──────────────────────────────────────
// Track files define a handful of control points. Drawing straight lines between
// them looks blocky, so we interpolate a Catmull-Rom spline THROUGH those points
// to get a dense, smooth path. Because the whole game (asphalt, kerbs, and
// collision) works off this one path, smoothing here smooths everything.

// One point on the Catmull-Rom curve between p1 and p2 (p0/p3 are the neighbours).
function catmullRomPoint(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  const x = 0.5 * (
    2 * p1[0] +
    (-p0[0] + p2[0]) * t +
    (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
    (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3
  );
  const y = 0.5 * (
    2 * p1[1] +
    (-p0[1] + p2[1]) * t +
    (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
    (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
  );
  return [x, y];
}

// Turn a closed loop of control points into a smooth, denser loop.
// `segments` = how many sub-points to insert between each pair (higher = smoother).
export function smoothClosedPath(points, segments = 14) {
  const n = points.length;
  if (n < 3) return points.slice();
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    for (let s = 0; s < segments; s++) {
      out.push(catmullRomPoint(p0, p1, p2, p3, s / segments));
    }
  }
  return out;
}

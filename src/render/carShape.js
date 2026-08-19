// ─── The F1 car shape ────────────────────────────────────────────────────────
// Draws the top-down F1 car in the caller's current transform, in local coords
// where +x points forward (the nose). Shared by the player car and the menu's
// team-picker swatches so they always match.
//
//   s        — scale (roughly the car's unit size)
//   livery   — { body, accent } colours
//   outline  — outline colour (the game passes a warning colour after a strike)

export function drawCarShape(ctx, s, livery, outline) {
  const body = livery.body;
  const accent = livery.accent;
  const lw = 0.13 * s;

  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const fillStroke = (fill, w) => {
    ctx.fillStyle = fill; ctx.fill();
    if (w) { ctx.lineWidth = w; ctx.strokeStyle = outline; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  };

  // Tires (all four the same size).
  const tire = (cx, cy, hw, hh) => { rr(cx - hw, cy - hh, hw * 2, hh * 2, 0.08 * s); fillStroke('#1c1c1c', 0.1 * s); };
  tire(0.95 * s, -0.72 * s, 0.32 * s, 0.2 * s);
  tire(0.95 * s, 0.72 * s, 0.32 * s, 0.2 * s);
  tire(-0.95 * s, -0.8 * s, 0.32 * s, 0.2 * s);
  tire(-0.95 * s, 0.8 * s, 0.32 * s, 0.2 * s);

  // Rear wing (wide accent bar with a body-colour centre).
  rr(-1.68 * s, -0.72 * s, 0.3 * s, 1.44 * s, 0.08 * s); fillStroke(accent, lw);
  ctx.fillStyle = body; ctx.fillRect(-1.66 * s, -0.2 * s, 0.26 * s, 0.4 * s);

  // Front wing.
  rr(1.5 * s, -0.84 * s, 0.28 * s, 1.68 * s, 0.08 * s); fillStroke(accent, lw);
  ctx.fillStyle = body; ctx.fillRect(1.52 * s, -0.24 * s, 0.24 * s, 0.48 * s);

  // Body (rounded nose -> sidepods -> rear).
  ctx.beginPath();
  ctx.moveTo(1.05 * s, -0.13 * s);
  ctx.lineTo(0.55 * s, -0.28 * s);
  ctx.lineTo(0.10 * s, -0.50 * s);
  ctx.lineTo(-0.5 * s, -0.56 * s);
  ctx.lineTo(-1.0 * s, -0.48 * s);
  ctx.lineTo(-1.28 * s, -0.32 * s);
  ctx.lineTo(-1.34 * s, 0);
  ctx.lineTo(-1.28 * s, 0.32 * s);
  ctx.lineTo(-1.0 * s, 0.48 * s);
  ctx.lineTo(-0.5 * s, 0.56 * s);
  ctx.lineTo(0.10 * s, 0.50 * s);
  ctx.lineTo(0.55 * s, 0.28 * s);
  ctx.lineTo(1.05 * s, 0.13 * s);
  ctx.lineTo(1.42 * s, 0.12 * s);
  ctx.quadraticCurveTo(1.74 * s, 0.12 * s, 1.74 * s, 0);
  ctx.quadraticCurveTo(1.74 * s, -0.12 * s, 1.42 * s, -0.12 * s);
  ctx.closePath();
  fillStroke(body, lw);

  // Engine-cover spine with a dark inner slot.
  ctx.beginPath();
  ctx.moveTo(0.55 * s, -0.17 * s);
  ctx.lineTo(-1.15 * s, -0.22 * s);
  ctx.lineTo(-1.15 * s, 0.22 * s);
  ctx.lineTo(0.55 * s, 0.17 * s);
  ctx.closePath();
  fillStroke(body, 0.09 * s);
  ctx.beginPath();
  ctx.moveTo(0.38 * s, -0.09 * s);
  ctx.lineTo(-1.05 * s, -0.13 * s);
  ctx.lineTo(-1.05 * s, 0.13 * s);
  ctx.lineTo(0.38 * s, 0.09 * s);
  ctx.closePath();
  fillStroke(accent, 0.07 * s);

  // Suspension arms — one horizontal + one diagonal per wheel.
  ctx.strokeStyle = outline; ctx.lineWidth = 0.08 * s; ctx.lineCap = 'round';
  const seg = (x0, y0, x1, y1) => { ctx.beginPath(); ctx.moveTo(x0 * s, y0 * s); ctx.lineTo(x1 * s, y1 * s); ctx.stroke(); };
  seg(1.02, -0.19, 1.02, -0.72); seg(0.55, -0.30, 0.90, -0.70);
  seg(1.02, 0.19, 1.02, 0.72); seg(0.55, 0.30, 0.90, 0.70);
  seg(-1.05, -0.47, -1.05, -0.80); seg(-0.62, -0.55, -0.90, -0.80);
  seg(-1.05, 0.47, -1.05, 0.80); seg(-0.62, 0.55, -0.90, 0.80);

  // Halo loop in front of the cockpit.
  ctx.strokeStyle = outline; ctx.lineWidth = 0.1 * s;
  ctx.beginPath(); ctx.arc(0.62 * s, 0, 0.26 * s, -Math.PI * 0.6, Math.PI * 0.6); ctx.stroke();

  // Cockpit opening.
  rr(0.1 * s, -0.24 * s, 0.5 * s, 0.48 * s, 0.16 * s); fillStroke('#161620', 0.08 * s);
}

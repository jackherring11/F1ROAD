// ─── Start/finish line rendering ─────────────────────────────────────────────

import { ctx, state } from '../state.js';

export function drawFinishLine() {
  if (!state.finishLinePts) return;
  const [a, b] = state.finishLinePts;

  // Chequered finish line.
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const nx = dx / len, ny = dy / len;
  const px = -ny, py = nx; // perpendicular

  const squares = 6;
  const sqSize = len / squares;
  const rows = 2;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < squares; col++) {
      const isWhite = (row + col) % 2 === 0;
      ctx.fillStyle = isWhite ? '#ffffff' : '#000000';
      const ox = a[0] + nx * col * sqSize + px * row * sqSize;
      const oy = a[1] + ny * col * sqSize + py * row * sqSize;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + nx * sqSize, oy + ny * sqSize);
      ctx.lineTo(ox + nx * sqSize + px * sqSize, oy + ny * sqSize + py * sqSize);
      ctx.lineTo(ox + px * sqSize, oy + py * sqSize);
      ctx.closePath();
      ctx.fill();
    }
  }

  // S/F label.
  ctx.fillStyle = '#ffffffcc';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('S/F', b[0] + 6, b[1] + 4);
}

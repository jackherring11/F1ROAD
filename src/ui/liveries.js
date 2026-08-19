// ─── Team (livery) picker ────────────────────────────────────────────────────
// Renders a row of swatches on the menu, each showing the car in that livery.
// Clicking one selects the team for the player's car and remembers the choice.

import { LIVERIES, getLivery } from '../liveries.js';
import { state } from '../state.js';
import { loadLivery, saveLivery } from '../storage.js';
import { drawCarShape } from '../render/carShape.js';

const row = document.getElementById('livery-row');

export function buildLiveryPicker() {
  // Restore the saved team (falls back to the first livery).
  state.livery = getLivery(loadLivery());

  row.innerHTML = '';
  LIVERIES.forEach((liv) => {
    const btn = document.createElement('button');
    btn.className = 'livery-swatch' + (liv.id === state.livery.id ? ' selected' : '');
    btn.type = 'button';
    btn.title = liv.name;

    const cv = document.createElement('canvas');
    cv.width = 72; cv.height = 72;
    const cctx = cv.getContext('2d');
    cctx.save();
    cctx.translate(36, 36);
    cctx.rotate(-Math.PI / 2); // point the car up
    drawCarShape(cctx, 14, liv, '#141414');
    cctx.restore();
    btn.appendChild(cv);

    const label = document.createElement('div');
    label.className = 'livery-name';
    label.textContent = liv.name;
    btn.appendChild(label);

    btn.onclick = () => selectLivery(liv);
    row.appendChild(btn);
  });
}

function selectLivery(liv) {
  state.livery = liv;
  saveLivery(liv.id);
  [...row.children].forEach((c, i) => c.classList.toggle('selected', LIVERIES[i].id === liv.id));
}

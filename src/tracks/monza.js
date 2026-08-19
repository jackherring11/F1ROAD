// Monza
//
// pathPoints trace the centre-line as a CLOSED LOOP in race direction.
// Coordinates are normalized 0–1:  x = left→right,  y = top→bottom.
// Traced by hand with the track tracer, scaled to fill the screen.

export default {
  name: 'Monza',
  country: '🇮🇹 Italy',
  color: '#008c45',
  pathPoints: [
    [0.158, 0.05], [0.05, 0.115], [0.075, 0.474], [0.117, 0.556],
    [0.133, 0.672], [0.177, 0.896], [0.408, 0.95], [0.88, 0.943],
    [0.95, 0.815], [0.614, 0.747], [0.52, 0.637], [0.387, 0.589],
    [0.225, 0.134],
  ],
  trackWidth: 0.04,
  startPos: [0.158, 0.05],
  startAngle: 2.6,
  finishLine: [[0.13, 0.003], [0.186, 0.097]],
  lapRecord: null,
};

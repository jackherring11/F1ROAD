// Monaco — Monte Carlo street circuit
//
// pathPoints trace the centre-line as a CLOSED LOOP in race direction.
// Coordinates are normalized 0–1:  x = left→right,  y = top→bottom.
// Traced by hand with the track tracer.

export default {
  name: 'Monaco',
  country: '🇲🇨 Monte Carlo',
  color: '#3399ff',
  pathPoints: [
    [0.119, 0.897], [0.025, 0.693], [0.1, 0.619], [0.271, 0.178],
    [0.586, 0.486], [0.665, 0.439], [0.695, 0.265], [0.879, 0.204],
    [0.828, 0.465], [0.939, 0.386], [0.959, 0.547], [0.799, 0.647],
    [0.524, 0.626], [0.298, 0.33], [0.28, 0.523], [0.233, 0.639],
    [0.16, 0.66],
  ],
  trackWidth: 0.028,
  startPos: [0.09, 0.855],
  startAngle: -2.003,
  finishLine: [[0.169, 0.874], [0.069, 0.92]],
  lapRecord: null,
};

// Silverstone — Great Britain
//
// pathPoints trace the centre-line as a CLOSED LOOP in race direction.
// Coordinates are normalized 0–1:  x = left→right,  y = top→bottom.
// Traced by hand on the real circuit outline, then scaled to fill the screen.

export default {
  name: 'Silverstone',
  country: '🇬🇧 Great Britain',
  color: '#ff4444',
  pathPoints: [
    [0.094, 0.657], [0.06, 0.258], [0.307, 0.065], [0.442, 0.119],
    [0.589, 0.06], [0.94, 0.363], [0.796, 0.891], [0.605, 0.525],
    [0.482, 0.481], [0.448, 0.274], [0.316, 0.292], [0.271, 0.642],
    [0.398, 0.762], [0.37, 0.94], [0.181, 0.866],
  ],
  trackWidth: 0.04,
  startPos: [0.094, 0.657],
  startAngle: -1.656,
  finishLine: [[0.154, 0.652], [0.034, 0.662]],
  lapRecord: null,
};

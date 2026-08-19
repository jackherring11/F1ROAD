// São Paulo
//
// pathPoints trace the centre-line as a CLOSED LOOP in race direction.
// Coordinates are normalized 0–1:  x = left→right,  y = top→bottom.
// Traced by hand with the track tracer, scaled to fill the screen.

export default {
  name: 'São Paulo',
  country: '🇧🇷 Brazil',
  color: '#00a859',
  pathPoints: [
    [0.465, 0.086], [0.05, 0.412], [0.097, 0.577], [0.061, 0.853],
    [0.215, 0.95], [0.817, 0.945], [0.86, 0.694], [0.558, 0.558],
    [0.482, 0.509], [0.476, 0.343], [0.582, 0.208], [0.609, 0.392],
    [0.657, 0.416], [0.716, 0.219], [0.792, 0.267], [0.763, 0.462],
    [0.894, 0.545], [0.95, 0.334], [0.819, 0.05],
  ],
  trackWidth: 0.04,
  startPos: [0.465, 0.086],
  startAngle: 2.476,
  finishLine: [[0.431, 0.043], [0.499, 0.129]],
  lapRecord: null,
};

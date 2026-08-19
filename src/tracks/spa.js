// Spa-Francorchamps — Belgium
//
// pathPoints trace the centre-line as a CLOSED LOOP in race direction.
// Coordinates are normalized 0–1:  x = left→right,  y = top→bottom.
// Traced/edited by hand with the track tracer.

export default {
  name: 'Spa-Francorchamps',
  country: '🇧🇪 Belgium',
  color: '#ffcc00',
  pathPoints: [
    [0.035, 0.669], [0.299, 0.404], [0.459, 0.389], [0.757, 0.176],
    [0.855, 0.243], [0.955, 0.249], [0.95, 0.491], [0.754, 0.413],
    [0.722, 0.524], [0.758, 0.669], [0.882, 0.806], [0.724, 0.924],
    [0.593, 0.68], [0.379, 0.704], [0.29, 0.645],
  ],
  trackWidth: 0.042,
  startPos: [0.17, 0.657],
  startAngle: 3.048,
  finishLine: [[0.164, 0.597], [0.176, 0.717]],
  lapRecord: null,
};

// ─── Keyboard input ──────────────────────────────────────────────────────────

import { keys, player } from '../state.js';
import { MAX_SPEED, ACCEL, DECEL, COAST, TURN_BASE, STEER_RESPONSE } from '../config.js';

// Start listening for key presses. Called once at startup.
function typingInField(e) {
  const t = e.target;
  return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT');
}

export function initInput() {
  window.addEventListener('keydown', (e) => {
    if (typingInField(e)) return; // don't hijack keys while typing in a text field
    keys[e.code] = true;
    e.preventDefault();
  });
  window.addEventListener('keyup', (e) => {
    if (typingInField(e)) return;
    keys[e.code] = false;
  });
}

// Apply throttle/brake/steering for this frame (dt = seconds since last frame).
export function handleInput(dt) {
  if (keys['ArrowUp'] || keys['KeyW']) {
    player.speed = Math.min(player.speed + ACCEL * dt, MAX_SPEED);
  } else if (keys['ArrowDown'] || keys['KeyS']) {
    player.speed = Math.max(player.speed - DECEL * dt, -MAX_SPEED * 0.3);
  } else {
    // Coast back toward a stop when off the throttle.
    if (player.speed > 0) player.speed = Math.max(player.speed - COAST * dt, 0);
    else if (player.speed < 0) player.speed = Math.min(player.speed + COAST * dt, 0);
  }

  // Steering with resistance.
  const absSpeed = Math.abs(player.speed);
  const speedRatio = absSpeed / MAX_SPEED;
  // The car barely steers at a standstill and gains authority as it moves,
  // so pressing a key doesn't turn a stationary car.
  const grip = Math.min(1, absSpeed / (MAX_SPEED * 0.22));
  const maxTurn = TURN_BASE * (0.7 + 0.3 * (1 - speedRatio)) * grip;

  // The target turn rate from the keys...
  let target = 0;
  if (keys['KeyA'] || keys['ArrowLeft']) target -= maxTurn;
  if (keys['KeyD'] || keys['ArrowRight']) target += maxTurn;

  // ...which the steering eases toward, so a turn builds up (and releases)
  // gradually instead of snapping on. This is the "resistance".
  player.steer += (target - player.steer) * Math.min(1, STEER_RESPONSE * dt);

  const dir = player.speed >= 0 ? 1 : -1;
  player.angle += player.steer * dt * dir;
}

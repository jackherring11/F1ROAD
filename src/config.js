// ─── Tunable gameplay constants ──────────────────────────────────────────────
// These are the knobs you'll most often want to adjust to change how the car
// feels. Change a value here and it takes effect everywhere.

export const MAX_SPEED = 300;   // top speed (also used to scale the speed bar)
export const ACCEL = 90;        // throttle acceleration
export const DECEL = 140;       // braking / reverse
export const COAST = 50;        // how quickly you slow when off the throttle
export const TURN_BASE = 4.5;      // base steering rate (how sharp a full turn is)
export const STEER_RESPONSE = 4.5; // how quickly steering builds/releases — LOWER = more resistance

export const HELMET_SIZE = 13;                 // helmet radius in px
export const CAR_WIDTH = HELMET_SIZE * 2;      // full car width (~26px)
export const TRACK_WIDTH_RATIO = 2.5;          // track is this many car-widths wide

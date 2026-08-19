# F1ROAD — Development Log

A running record of what we've built and where to pick up next.

---

## Session — 2026-08-17 / 18

### Starting point
The game existed as a single 887-line `index.html` (canvas-based, vanilla JS):
a working top-down time-trial racer with a track-select menu, three tracks
(Monaco, Silverstone, Spa), lap timing, best times saved in the browser, and
DNF-on-track-limits. It all lived in one file, which made editing painful.

### What we did today

1. **Refactored into a multi-file Vite project** (behavior kept identical).
   - Original backed up as `index.html.single-file.bak`.
   - Split into small, single-purpose modules under `src/` (see README for the
     full map): `tracks/` (one file per circuit), `game/` (engine, input,
     physics, collision, lap), `render/`, `ui/`, plus `config.js`, `state.js`,
     `storage.js`.
   - Now runs via a dev server (`npm run dev`) instead of double-clicking the
     file — required for a multi-file project and needed for Vercel later.
   - Verified: production build passes, game plays identically.

2. **Made tracks smooth instead of blocky.**
   - Added `src/spline.js` — a Catmull-Rom spline that draws smooth curves
     *through* each track's control points.
   - Wired into `buildTrackPath()` so the asphalt, kerbs, and collision all use
     the smoothed path. Benefits every track at once; no re-authoring needed.

3. **Re-traced the Spa-Francorchamps track from a reference photo.**
   - Updated `src/tracks/spa.js` with new `pathPoints` matching the real layout.
   - Moved the start/finish line onto the flat bottom straight before the
     La Source corner (car spawns on the line, facing left in race direction).
   - Workflow proven: user sends a top-down track image → traced into points →
     previewed → refined. Repeatable for Monaco and Silverstone.

4. **Timer now starts on the driver's first move** (not automatically).
   - Car spawns with the clock at 0:00.000 and a centered
     "▲ PRESS W or ↑ TO START" hint; the timer begins the instant the car moves.
   - Touches: `state.js` (`pendingStart` flag), `game/engine.js`
     (`resetPlayer` + `gameLoop`), `ui/nav.js`, `index.html`, `style.css`.

5. **Faster steering** — `TURN_BASE` in `src/config.js` raised `4.0 → 5.5`
   (~38% quicker). This is the single knob to tune turn responsiveness.

### How to run it
```bash
cd C:\Users\jackh\F1ROAD
npm install      # first time only
npm run dev      # then open http://localhost:5173
```
Controls: `W`/`↑` throttle, `S`/`↓` brake, `A`/`D` or `←`/`→` steer.
The dev server auto-reloads on every save.

---

## Where we left off / next steps

- [x] **Turn the helmet into a top-down F1 car** — done 2026-08-18 in
      `src/render/player.js`. Restyled to match a reference photo: white/silver
      body, red wing endplates + edge piping, big black tires, cockpit + halo,
      red centre stripe. Accents turn orange after a warning. Tunables:
      `HELMET_SIZE` (size) in `config.js`, `accent`/`white` in `player.js`.

5. **New car design + team picker** (2026-08-18).
   - Redrew the car as a bold flat-illustration F1 car (rounded nose, sidepods,
     engine-cover spine, front/rear wings, halo, cockpit, suspension arms with
     one horizontal + one diagonal link per wheel, four equal-size tires). The
     shared shape lives in `src/render/carShape.js`.
   - Added 5 team liveries in `src/liveries.js` (Papaya, Scuderia, Petronas,
     Gulf, Lotus Gold). Menu now has a "CHOOSE YOUR TEAM" picker
     (`src/ui/liveries.js`) with a car swatch per livery; selection persists
     (`f1road_livery` in localStorage) and colours the player car.
   - Warning cue: the car outline turns yellow after a track-limits strike.
   - Design was iterated in a standalone gallery: `demo/car-shapes.html`.

6. **Two new tracks + polish** (2026-08-18).
   - Added **São Paulo (Interlagos)** and **Monza** via the tracer
     (`src/tracks/saopaulo.js`, `monza.js`, registered in `tracks/index.js`).
     Menu now has 5 tracks. Generic gen script pattern in `/tmp/gen_track.cjs`.
   - Finish line reworked: the engine now derives it from the track (snaps to the
     racing line, squares across at track width, spawns the car on it facing
     forward) — see `buildTrackPath`/`resetPlayer` in engine.js. Fixes weird
     start angles and oversized lines on every track. Per-track S/F position is
     seeded by each track's `startPos`.
   - 8 liveries (Red, Orange, Green, Black & Gold, Dark Blue, Teal, Pink, White).
   - Restyled F1ROAD title + checkered side stripes on the menu.
   - Generic preview: demo/track-preview.html?track=NAME.

### Note on tooling
The in-app browser PREVIEW PANE can't screenshot/verify the game unless it's
displayed — when hidden, the browser pauses the canvas animation loop. Verify
changes by opening the demo file or localhost:5173 in a real browser.
A single-file demo is built via `npm run build` then the inliner script at
`scratchpad/inline.cjs` → `demo/f1road-demo.html`.
- [x] **Silverstone re-traced** (2026-08-18) using the new interactive tracer
      (`demo/tracer.html` — drop an image, click the centre-line, live overlap +
      tight-corner checks, outputs coordinates). Trace scaled to fill the screen.
      Reusable checker: `/tmp/trackcheck.cjs`-style geometry test.
- [x] **Monaco & Spa re-traced** (2026-08-18) via the tracer. All three tracks
      (Monaco, Silverstone, Spa) are now hand-traced. Tracer can Load an existing
      track to edit it. Per-track preview pages: demo/{spa,monaco,silverstone}-preview.html.
- [x] **Supabase leaderboard** (done 2026-08-19). `lap_times` table (player_name,
      track, time_ms, created_at) with public read/insert RLS. Client in
      `src/leaderboard.js` (`submitLap`/`fetchTop`, no-ops if env unset).
      Driver-name field on the menu (`f1road_name`); global Top 5 on the
      lap-complete overlay; new personal bests are submitted. Config in `.env`
      (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). Verified: a real lap landed.
      NOTE: for the Vercel deploy, set those two env vars in the Vercel project.
- [ ] **Deploy to Vercel** (GitHub already connected). `npm run build` → `dist/`.
- [ ] **Tune driving feel** (speed, grip, steering) once the look is settled.

### Security note
The Supabase access token is stored in plaintext in `C:\Users\jackh\.claude.json`
and was pasted in chat — it should be **rotated** at
supabase.com/dashboard/account/tokens when convenient.

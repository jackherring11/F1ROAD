# F1ROAD

A top-down time-trial racing game. You drive a helmet around F1-style circuits and try to set the fastest lap.

> 📓 See [DEVLOG.md](DEVLOG.md) for the history of what we've built and the list of next steps.

## Running it

```bash
npm install      # first time only
npm run dev      # start the local dev server, then open the URL it prints
```

To make a production build (what Vercel deploys):

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## Project layout

```
index.html            The page shell (HUD, menu, overlays). Loads src/main.js.
src/
  main.js             Entry point — wires everything together and starts the app.
  style.css           All styling.
  config.js           Tunable gameplay constants (speeds, sizes).
  state.js            Shared game state (the player, canvas, current lap, etc.).
  utils.js            Small helpers (e.g. time formatting).
  storage.js          Saving/loading best lap times (localStorage for now).

  tracks/             ONE FILE PER TRACK — edit these to reshape circuits.
    index.js          Collects all tracks into one list.
    monaco.js
    silverstone.js
    spa.js

  game/               The simulation.
    engine.js         Start/stop, the main game loop, canvas sizing.
    input.js          Keyboard handling.
    physics.js        Moving the car each frame.
    collision.js      Staying on track / track-limit warnings.
    lap.js            Finish-line crossing and lap timing.

  render/             Drawing to the canvas.
    draw.js           Orchestrates a frame (grass -> track -> car).
    track.js          The asphalt and red/white kerbs.
    finishLine.js     The chequered start/finish line.
    player.js         The helmet.

  ui/                 Everything outside the canvas.
    menu.js           The track-select screen.
    nav.js            Moving between menu / game / overlays.
    hud.js            The live lap/time/speed readout.
```

## Editing a track

Each track is a list of `pathPoints` — `[x, y]` coordinates from `0` to `1`
(x = left→right, y = top→bottom) that trace the centre-line as a closed loop.
Open e.g. `src/tracks/monaco.js` and adjust the points to reshape the circuit.

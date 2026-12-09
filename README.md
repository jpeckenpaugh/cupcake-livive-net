<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# cupcake-livive-net

**2048 Cupcakes** — an offline-first browser puzzle game. Slide and merge matching cupcakes across 11 calorie-counted tiers, from Vanilla Birthday to White Chocolate Peppermint.

[![CI](https://github.com/jpeckenpaugh/cupcake-livive-net/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/cupcake-livive-net/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-cupcake.livive.net-e56b8b)](https://cupcake.livive.net/)

**▶ [Play in the browser](https://cupcake.livive.net/)** — merge cupcakes, rack up kcal, and switch art styles mid-game.

<p align="center">
  <a href="https://cupcake.livive.net/">
    <img src="docs/assets/demos/latest/demo.gif" alt="2048 Cupcakes demo: sliding and merging cupcake tiles, a kcal score, and switchable illustrated and photorealistic themes" width="100%">
  </a>
</p>
<p align="center"><sub>Cupcake merging demo · <a href="https://cupcake.livive.net/">Play live</a> · <a href="https://www.livive.net/p/cupcake-livive-net/">Livive project page</a></sub></p>

## What it is

- **2048, but cupcakes.** Merge equal tiers to climb from Vanilla Birthday (2) to White Chocolate Peppermint (2048); each merge adds the new cupcake's calories to your score.
- **Six visual styles.** Illustrated and photorealistic sets for the classic, Halloween, and Christmas themes, switchable during play and remembered locally.
- **Runs anywhere, offline.** Plain HTML, CSS, and JavaScript with no build step, dependencies, or network calls — open `index.html` and play.
- **Keyboard and touch friendly.** Arrow keys or on-screen buttons, animated tile slides, reduced-motion support, and a game-over card with your final kcal score.
- **Tested and deployable.** Node's built-in test runner covers the merge logic, CI runs on every push, and an nginx image ships the static site via Docker.

## Quick start

No install or build step is required for local play:

```sh
open index.html          # macOS (or open the file in any modern browser)
```

Serve with Docker on `http://localhost:8080`:

```sh
docker compose -f docker/compose.yaml up --build
```

Run the test suite (Node 22+):

```sh
node --test tests/*.test.mjs
```

## Documentation

| Doc | Contents |
| --- | --- |
| [Gameplay & project structure](docs/gameplay.md) | controls, scoring, cupcake styles, and the static file layout |

## Project layout

```
index.html   page shell, board, controls, and style picker
game.js      slide/merge engine, calorie scoring, rendering, animations
style.css    layout plus all 11 illustrated and photorealistic cupcake tiers
assets/      photorealistic sprite sheets for classic, Halloween, and Christmas
config/      default board and server configuration
docker/      nginx Dockerfile and compose file
docs/        gameplay notes, Livive banner, and demo GIF
tests/       Node built-in test suite for the game engine
```

## License

No license file is included in this repository; all rights are reserved by the author.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/cupcake-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/cupcake-livive-net)

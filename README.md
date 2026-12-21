# TIDEGLASS

A mobile-first harbor routing puzzle. Rotate the harbor gates to bend the current around obstacles and guide a cargo boat into the dock.

## Play in a browser

The playable browser prototype is in `web/`. It uses HTML, CSS, JavaScript, and Canvas with no runtime dependencies. Controls support touch and mouse input.

For Vercel:
- Framework preset: **Other**
- Build command: leave empty
- Output directory: `web`
- Install command: leave empty

The repository includes `vercel.json` with the static output directory configured.

## Prototype scope

The first puzzle uses a 7 × 7 harbor grid:
- One current source and one destination dock.
- Four rotatable gates that turn the current by 90 degrees.
- One rock that blocks the route.
- A reset control and brief instructions.
- A cargo boat marker that reaches the dock when the current connects the route.

The prototype deliberately uses original Canvas drawing and no external assets or packages. The first milestone is to verify the puzzle logic and touch interaction before adding more levels, art, sound, or progression.

## Development and debugging

Use the evidence-first workflow in [AI-Game-Dev-Skill](https://github.com/yzaeofficial/AI-Game-Dev-Skill), especially its game-debugging skill:
- Reproduce the exact behavior before changing code.
- Trace the first state divergence and test one hypothesis at a time.
- Make the smallest root-cause fix and add a regression check.
- Report browser/device checks accurately.

## Verification status

The source is designed for modern mobile browsers and desktop browsers. Runtime behavior still requires a real browser playtest, including gate taps, reset, narrow-screen layout, and the win condition. Do not treat a successful Vercel build as proof that gameplay has been verified.

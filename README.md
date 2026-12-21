# Lantern Relay

An original 2D light-routing puzzle game, with a Godot project and a lightweight browser edition.

## Play in a browser

The browser edition lives in `web/` and is designed for touch screens and mouse input. It uses plain HTML, CSS, JavaScript, and Canvas with no runtime dependencies.

For Vercel, import this repository and use:
- Framework preset: **Other**
- Build command: leave empty
- Output directory: `web`
- Install command: leave empty

The repository also includes `vercel.json` with the static output directory configured.

## Godot project

The native project is in the repository root:
- `project.godot` — Godot configuration.
- `scenes/main.tscn` — main scene.
- `scripts/game.gd` — board, drawing, input, and beam simulation.
- `docs/PROTOTYPE-0.1.md` — mechanics and acceptance criteria.
- `docs/DEVELOPMENT-WORKFLOW.md` — applied engineering and debugging workflow.

Import the repository root as a Godot 4 project and run `scenes/main.tscn`.

## Current scope

The first playable puzzle is a 7 by 7 board. Rotate four mirrors to route light from the source to the receiver while avoiding a blocked tile. Reset restores the starting arrangement.

## Engineering references

Development workflows are informed by the separate [AI-Game-Dev-Skill](https://github.com/yzaeofficial/AI-Game-Dev-Skill) repository. See `docs/DEVELOPMENT-WORKFLOW.md`.

## Verification status

The beam-routing logic has been checked with a separate simulation: the initial arrangement does not reach the receiver, while the intended mirror arrangement does. The browser code has been committed but still needs browser testing. Godot import, scene execution, Android export, and PC builds remain unverified.

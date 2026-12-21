# Lantern Relay

A small, original 2D light-routing puzzle game prototype built with Godot and GDScript.

## Current status

**Prototype 0.1 — implementation started; runtime verification pending.**

The first build contains one 7 by 7 puzzle. Rotate four mirrors to route light from the source to the receiver. A blocked tile prevents the direct route.

## Controls

- Touch: tap a mirror to rotate it.
- Mouse: left-click a mirror to rotate it.
- Reset: tap or click the reset button.

## Run

1. Install a compatible Godot 4 editor.
2. Import this repository folder as a Godot project.
3. Open and run the main scene at scenes/main.tscn.

The Android editor is experimental. Test project import, responsiveness, and APK export on the target phone before treating this toolchain as verified.

## Project structure

- project.godot — project and renderer configuration.
- scenes/main.tscn — main scene.
- scripts/game.gd — board, drawing, input, and beam simulation.
- docs/PROTOTYPE-0.1.md — mechanics and acceptance criteria.
- docs/DEVELOPMENT-WORKFLOW.md — applied engineering and debugging workflow.

## Engineering references

This project uses the separate AI-Game-Dev-Skill repository as a source of development workflows. See docs/DEVELOPMENT-WORKFLOW.md.

## Verification

No Godot runtime is available in the current coding environment. The project has not yet been imported, executed, or exported on Android. Those checks remain open.

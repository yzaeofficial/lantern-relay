# Development workflow

This project uses the separate [AI-Game-Dev-Skill](https://github.com/yzaeofficial/AI-Game-Dev-Skill) repository as an engineering reference. The game repository keeps its own requirements and implementation.

## Applied principles

- Debugging: reproduce first, preserve evidence, locate the first state divergence, test one hypothesis at a time, make the smallest root-cause fix, and add regression checks.
- Engine selection: choose technology from game requirements and target-device constraints, not from whichever AI skill is available. This prototype uses browser Canvas to keep the first playable build lightweight on Android.
- Planning: keep the first playable scope small and define acceptance criteria before adding features.
- Integration: avoid third-party assets and dependencies until their value and licenses are checked.

## Development rules

1. Inspect the current files and latest commit before changing existing work.
2. Keep puzzle simulation deterministic and separate from drawing and input.
3. Route touch and mouse input through the same interaction handler.
4. Verify the browser game on the target phone before claiming mobile compatibility.
5. Do not add analytics, online services, ads, or monetization without explicit approval.
6. Do not claim a fix until the original issue and a regression check have been tested.

## Verification limits

Static source review is not a substitute for browser testing. Record the browser, device, and exact playtest steps when verifying the game.

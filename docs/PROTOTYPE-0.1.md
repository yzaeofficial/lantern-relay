# TIDEGLASS Prototype 0.1

## Goal

Validate one compact harbor-routing puzzle on a phone-sized screen before adding levels, progression, production art, audio, or menus.

## Rules

- The board is 7 × 7.
- The current enters from the left and begins moving east.
- Each gate bends the current by 90 degrees.
- The rock blocks the current.
- The puzzle is solved when the current reaches the dock.
- Tap or click a gate to rotate it.
- Reset restores the starting arrangement.

## Initial board

The gate cells are (2,3), (2,1), (5,1), and (5,3). The rock is at (4,3), the current source is at (0,3), and the dock is at (6,3).

## Acceptance checklist

- [ ] Initial arrangement is not solved.
- [ ] The intended gate arrangement reaches the dock.
- [ ] Each gate responds to touch and mouse.
- [ ] The current visibly changes direction after a gate rotates.
- [ ] The rock blocks the current.
- [ ] Reset restores the initial gate arrangement.
- [ ] The canvas remains legible and tappable on a narrow phone screen.
- [ ] No console errors occur during a complete playthrough.
- [ ] Vercel production deployment serves the updated game.

## Intended solution

The gate orientations in order from source to dock are:
1. First gate: slash.
2. Second gate: slash.
3. Third gate: backslash.
4. Fourth gate: backslash.

## Known limitations

One puzzle only. The game currently uses simple vector-style Canvas drawing and has no save data, audio, animation, level selection, or accessibility settings. Runtime verification must be completed in a browser on the target phone.

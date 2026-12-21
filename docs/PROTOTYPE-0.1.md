# Prototype 0.1

## Goal

Validate the light-routing mechanic with one small puzzle before adding progression, production art, audio, or menus.

## Rules

- The board is 7 by 7.
- Light starts at the left side and travels horizontally.
- Each mirror turns the beam by 90 degrees.
- A blocked tile stops the beam.
- The puzzle is solved when the beam reaches the receiver.
- Tap or click a mirror to rotate it.
- Reset restores the original arrangement.

## Intended solution

The required mirror orientations in order from source to receiver are:

1. First mirror: slash.
2. Second mirror: slash.
3. Third mirror: backslash.
4. Fourth mirror: backslash.

The starting board differs from the solution so the player must interact with the mirrors.

## Acceptance checklist

- [ ] Project imports in the selected Godot 4 version.
- [ ] Main scene starts without script errors.
- [ ] All four mirrors respond to touch and mouse.
- [ ] Beam changes direction after each mirror rotation.
- [ ] Initial board is not solved.
- [ ] Intended arrangement activates the receiver.
- [ ] Reset restores the initial arrangement.
- [ ] Board remains usable at the target phone resolution.
- [ ] Android export installs and launches on the target device.

## Known limitations

One level only; placeholder vector drawing; no save data, audio, animation, level selection, or accessibility settings. The project has not yet been run in Godot or on Android.

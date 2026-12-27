---
name: battle-marker-placement
description: Compute a battle marker's x/y on a location's map image from the game's event data (tile positions). Use when adding or recomputing Battle x/y while onboarding battles.
---

# Battle marker x/y

`Battle.x` and `Battle.y` are percentages of the map image's width and height, and the marker box is centered on `(x, y)`. The default box size is defined in the code (see `customWidth` and `customHeight` on `Battle`); a marker that doesn't fit it, like a pair of trainers, overrides them.

A marker is arithmetic from a position in the game's data, never a pixel guess. Round to two decimals from the exact pixel value, never from an already-rounded percentage.

## Process

1. **Find where this game stores object positions** (map event files, object tables) and how a trainer's object is tied to its trainer id or script. Work out the grid: tile size, which part of the tile a sprite sits on, and the coordinate system.
2. **Work out the image's origin.** Each map image maps onto the game's coordinates by some offset. Find it, don't assume it. Try candidates and keep the one where every marker lands on a sprite in the image. A single marker has nothing to cross-check against, so look at it by eye either way. A stitched image or a cropped interior may have an origin you can only recover from landmarks in the picture.
   Matching each trainer's decoded map sprite against the image at every candidate offset finds the origin automatically; the best score wins, and a score near zero means the sprites aren't in the image. For an image made of several rooms placed around a hub, solve each room's offset separately.
   When sprites are few or fail to match (captures often omit or move them), render the layout from the game's own tilesets and template-match the capture against it on grayscale, since captured palettes can differ slightly. Rooms sharing a layout are told apart by which sprites sit on each candidate.
3. **Derive the pixel formula for this game and check it on known sprites** before applying it. The offset between a tile and where its sprite is drawn is a property of the game's rendering, and it differs between games.
4. **Compute, render and look.** Render crops with the new boxes over the sprites for every moved, snapped or measured marker, and do it for every multi-room or stitched image whatever its score. Each box should be centered on its sprite.
5. **Keep a confirmation list.** Any marker from a weak match, an assumed offset or a default tile (a scripted battle absent from the image) goes on the "Markers to confirm" list in the working notes, for the user to check at a checkpoint.

## When tile math doesn't apply

Treat these as signs to measure from the image instead, or to ask:

- Cameras that aren't top-down, so vertical scale isn't the tile height.
- Elevation, multi-level rooms and rooms stitched into one image, where rows aren't uniform.
- NPCs placed by script, with no static object or one parked off-map. The image is the truth.
- Sprites drawn off their tile. Derive any offset from several existing markers of that kind and apply it only if they agree.
- Event files that hold several floors in one file.
- Doubles, tags and any marker covering several sprites: use the midpoint of their positions and a box size that fits.

## Checks and process

- Every marker matched an object, or was deliberately snapped or measured. An unmatched marker or a large jump from the existing value means a wrong match or a bad existing value; investigate.
- Work in the batches the user asks for, let them check each visually, and adjust only from their feedback. Don't bulk-apply unprompted.
- Which trainer stands where, and how the battle is structured, comes from the user or the trainer data, never from position data.
- Record the derived formula and each image-origin finding in the working notes (`ONBOARDING.md`, deleted at the end of onboarding).

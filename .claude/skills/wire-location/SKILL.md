---
name: wire-location
description: Add one Location (map, anchor, registration) to an already-onboarded game. Use when asked to wire, add or create a location, or when onboarding a game's locations.
---

# Wire a location

Wire one `Location` fully before starting the next. `<slug>` is the game's data folder (e.g. `renegade-platinum`).

1. The user puts the location's screenshots on the Desktop, named `<map-slug>.png`, `<map-slug>-<col>.png` or `<map-slug>-<row>-<col>.png`. A location with several floors or areas uses one map slug each, e.g. `<location>-1f`. Ask for captures that show item pickups, plants and NPCs, since markers sit on them.
2. Run `npm run stitch-map -- <slug> <map-slug>` for every map, never a manual copy. Read the result only to check for dead space. Never inspect seams.
3. Export each map from `maps/index.ts`, alphabetically, and create `locations/<name>.ts` with the map (or `subareas`, one per map slug) and a provisional `MapAnchor.Center`. Never ask about the anchor before the location is registered and rendering. `Location.name` must equal the met-table name exactly.
4. Add the location to `locations.ts`, alphabetically; `check:data` fails on an unlisted file. In a variant group, shared locations go in the shared `locations.ts`, and a version-exclusive one is appended in that variant's file (`locations: [...LOCATIONS, VERSION_ONLY]`).
5. If the place has no met-table entry (gyms, Elite Four rooms, Rotom's Room and the like), add its name to `unmappedLocations` in the game's `GAME_CHECK_CONFIGS` entry in `src/lib/scripts/validation/game-configs.ts`. Prefer a game-specific list over a shared one when only that game has the place.
6. Set the real `mapAnchor`. Ask the user only when the map is larger than the map viewport on either axis; otherwise keep `MapAnchor.Center` without asking. The viewport is exact, derived from `LocationMap.tsx`/`.module.scss`, `RunPage.module.scss`, `SplitLocation.module.scss`, `LocationsTab.module.scss` and `_mixins.scss` (`toc`): height 420 px (the 420 px cap, after the 2rem edge buffer on each side), width = min(window, `$max-content-width` 1260) - 372 px (run-page padding 48, TOC 192 + gap 32, split-location and map borders 4, content padding 32, edge buffer 64) = 888 px at full width, 749 px at the narrowest supported window (1121). So a map taller than 420 px or wider than 888 px always asks; one wider than 749 px but at most 888 px pans only on narrower windows, so ask too. Recompute these numbers from the files if any of them changed. Ask after the location is wired, and update the file from the answer. If the user states the anchor, use it.
7. Delete the Desktop screenshots in the same turn the location is wired, without asking and without leaving it as a to-do. If a deletion is blocked, retry it rather than deferring.
8. Run `npm run check:data`.

- Never add a location to a split's `locations` unless the user says to.
- Gyms and Elite Four and champion rooms are added automatically (step 5). Any other place with no met entry becomes a Location only when the user directs.
- Battles, encounters, method splits, items and map transitions are separate steps; don't write them here. Items and transitions are placed after every location is wired (see `item-marker-placement` and `map-transition-placement`).

---
name: map-transition-placement
description: Place a game's map transitions (the clickable boxes and edge strips on a map that navigate to another Location or Subarea). Use when onboarding a game's locations, backfilling or redoing a game's transitions, or adding any door, stair, cave or route-edge link.
---

# Map transitions

A map transition is a clickable marker on a map image that navigates to another `Location` (or `Subarea`). Every game needs a complete, consistent set. The marker kinds, sizes and display rules below are the app's. Which links exist and how the game stores them are the new game's, and you find them in its own data.

Transitions live in `transitions: MapTransition[]` on a `Location` (when it has one map) or on each `Subarea` (`src/lib/static/types.ts`). They are data only; never change a component for a game.

## Data model

```ts
{
    direction?: 'up' | 'down' | 'left' | 'right', // border strips only
    game?: string,       // restricts the marker to one version of a variant group
    height: number,      // px of the map image
    location: string,    // destination Location.name, exactly
    subarea?: string,    // destination Subarea.name; set exactly when the destination has subareas
    width: number,       // px of the map image
    x: number,           // center, percent of image width, 2 decimals
    y: number,           // center, percent of image height, 2 decimals
}
```

- `x`/`y` are the box's **center** as a percentage of the image. Round from exact pixels, to two decimals.
- A destination that has subareas must name one; a destination that has none must not. `check:data` enforces both.
- `game` is only for an exit that exists in one version of a variant group (e.g. a rival-team hideout door). When both versions use the same graphic, give both entries the same `x`/`y`.

## The two kinds of marker

Every transition is exactly one of these. Decide by **how the player moves**, not by where the marker sits on the map.

| Kind             | Use for                                                                                                                                                       | Look                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Box**          | A door, doorway, staircase, ladder, hole, cave mouth, warp pad or exit mat: any point the player steps onto to enter or leave an area.                        | **32×32** box centered on the entrance or exit graphic.                                   |
| **Border strip** | A crossing that is not a door or stair: a seamless town/route edge, a gatehouse between two outdoor maps, an open gap or passage through trees, a water edge. | **20 px thick** strip just outside the map edge, full length of that side, with an arrow. |

Rules for each:

- **Box size is uniform: 32×32.** Never scale a box by the door's width, its tile count, or the size the data used before. The only exceptions are (a) the two stacked halves of a shared spot (below) and (b) a size the user explicitly approved. After editing a file, grep it for any other size.
- **Border strips** sit **outside** the image, centered 10 px beyond the edge (`x = -10 / width * 100` for a left strip, `100 + 10 / width * 100` for a right one, and likewise for top and bottom), so two sides never overlap. They run the **full length of the side** (`height` or `width` equals the image's) and set `direction` to the way the player travels. Their `x`/`y` may fall outside 0 to 100%; `check:data` skips the bounds check when `direction` is set. The map viewport leaves 32 px of slack around the image so they are visible.
- **When one side has several destinations** (two neighbours share an edge), use partial strips that match each neighbour's extent instead of one full-length strip.
- A strip is never used for a door, and a box is never used for a seamless edge. A gatehouse is not a door: the link through it is a strip.
- **Subareas of one location link to each other like any other area.** Split halves of a route, or the floors and rooms of a place, are usually connected by a warp (a box) or a seamless edge (a strip); mark them from the game's data. Some halves do not connect in the game and some links look wrong in the app, so ask the user when the data is unclear, and follow what they say for that route.
- **Do not mark links between rooms that are drawn in the same map image** (side rooms of one floor, same-floor teleport pads, warps within one area). The validator rejects a transition that points at its own area, and a same-image link adds nothing to navigation. Mark cross-floor links.
- **Skip doors with no app location** behind them (houses, shops, centres the game never models). Never invent a location to receive a link.

### A shared spot

When two warps share one spot (two destinations from the same dock or pair of doors), do not give one marker two destinations (the model cannot). Split the spot into two adjacent boxes that together read as one 32×32 marker, each half 32×16 (or 16×32) and aligned to the same center. Center the pair on the visible object.

## Placement is visual

Place every box from the image, never from a tile coordinate alone. Decomp warp tiles are the right tile but often several pixels off the visible graphic (a door tile is one tile of a wider doorway; a cave mouth is drawn above or below its tile).

1. **Know which links exist and where they lead** from the game's data (below). That tells you the set of boxes and their destinations. It does not give final positions.
2. **Get a candidate pixel** from the tile and the image origin, using the tile size and offsets you derived for this game (origins and calibration are as in the `battle-marker-placement` skill). For an image stitched from several rooms, find each piece's origin from a landmark you can match (a mat, a door) instead of assuming one.
3. **Render a zoomed crop around every candidate** (about 80×80 px at 5×) with the box outline and a crosshair at its center.
4. **Center the box on the graphic.** The target is the whole doorway, arch, stair, ladder, hole, mat or mouth, not one part of it. Measure instead of eyeballing when it is close: find the dark mouth's bounding box, the mat's lip, the door frame, and use their center. Beware measurements that pick up neighbouring pixels (windows, roofs, sand) and sanity-check them against the crop.
5. **Re-render and look again.** Adjust only by measured amounts; large nudges overshoot. If the user says one is a little high or low, move it by a fraction of the last move, not another full step.
6. **Cover the whole set, not only the headline doors.** Ladders, holes, mats, cave mouths and stairs all get the same crop check. A door that is hard to see (a hatch, a mat at the image edge, a mouth drawn as a notch) still gets a box on its visible graphic. When no door is visible at all in a cropped interior, fall back to a strip at the edge the player leaves through, and tell the user.

## Source data, and how games differ

Onboard from the game's own warp and connection data, never from memory or another game. Work out from this game's data:

- **What a link looks like.** Games store warps (doors, stairs, ladders, holes, cave mouths) and seamless edges differently: per-map warp lists, event files, or an overworld matrix. Find out which this game uses, how a warp names its destination, and how to find the matching entrance on the other side. Seamless edges become strips; warps become boxes.
- **Pairs that stand for one crossing.** Some games model a gatehouse or tunnel as two warps through a small interior. Decide from the data whether two warps are one crossing between two outdoor maps.
- **No source, or a hack:** use the hack's own tracker or map data, then the images and the user. Ask before inferring any link.
- Map each source map name to an app `Location` or `Subarea` once (a table in your scratch notes), including places drawn across several maps or one map split into several images (pre/post-event pairs, levels).
- **Variant maps** (before and after an event, or one image per rival or gender): a link from elsewhere points at one of them (normally the earlier). The later variant can link out but cannot be linked back to; that single `check:data` warning is expected.
- **Per-game differences inside a variant group:** give a marker a `game` field only when the destination or position truly differs; otherwise keep one marker.
- A cropped interior image has no recoverable tile origin: place from the image, not the tile.
- Record the sources and the format you found in the working notes (`ONBOARDING.md`, deleted at the end of onboarding).

## Reciprocals

- Every transition gets its reverse on the destination, even when the destination location has not been worked yet. Add the reverse there as soon as you add the forward link; skip it only when it cannot be placed in the destination's image (and say so).
- When the user changes one side of a link, change only that side unless told otherwise. A side they name is that side.
- `check:data` warns `X -> Y: no transition back` for a one-way link. The only acceptable warnings are real one-way warps and links to a later variant (above); fix or explain every other one.

## Workflow

1. Work in **location order** (`locations.ts` order), in batches the user sets (5 or 10). Author the data by hand; never script transitions. A throwaway script is fine for measuring crops or reformatting; never for generating the data.
2. Per location: list its links from the game data, decide box or strip for each, place visually, add reciprocals on neighbours, and note anything you could not place.
3. After a batch: run `npx prettier --write` and `npx eslint` on the changed files, then `npm run check:data`. Render overlays of the whole location (all boxes and strips over the image) and look at them. Fix only what the user asks, and report guesses (a door you could not see, an assumed arrow direction, an ambiguous pairing) plainly.
4. Never start a dev server. Ask the user to check the result in the app.
5. Do not commit unless told. Before a commit, follow the repository's review-and-commit rules.

## Completeness audit

A location is done only when every link its game data implies is present or deliberately skipped. Before calling a game finished:

1. For every location, list the destination locations implied by its warps and its seamless neighbours, mapped to app locations (skipping unmodeled buildings), and diff that against the destinations in its `transitions`. Every gap must be a link you cannot place (no map for the other side) or a same-image link.
2. Every `Subarea` has transitions, unless it truly has no exit the app can show.
3. No box is the old or a non-uniform size (grep each data file).
4. `npm run check:data` shows only the expected warnings.

## Pitfalls seen so far

- Matching data with a regex: location names may contain apostrophes, and some entries carry a `game` field before `height`. Check such entries by hand after any bulk edit, or the old size survives.
- Interiors reached from an outdoor map need their return box too (a hideout's exit back to the city), and it needs the same size and visual centering as everything else.
- Centering on a measured sub-part of a door (the glass, the dark opening) can leave the box off the doorway the player sees. Center the whole doorway.
- Seamless neighbours do not always align: one map may border only part of another's side. Use a full-length strip for a single destination and partial strips only when a side has several.

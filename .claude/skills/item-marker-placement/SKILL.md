---
name: item-marker-placement
description: Mark a game's obtainable items on its location maps (ground and hidden items, plants, NPC gifts, battle rewards) from the game's own data. Use when onboarding a game's items, backfilling or redoing a game's items, or adding or moving any item marker.
---

# Item markers

Every item the player can get without paying a currency is a marker on a map. This skill covers what to mark, which kind it is, where it goes and how to check it. The data model and the display rules are the app's; what counts as an item source, and how the game stores it, are properties of the game you're onboarding. Find them in its own data instead of assuming another game's.

Items live in `items: LocationItem[]` on a `Location` (when it has one map) or on each `Subarea` (`src/lib/static/types.ts`). They are data only; never change a component for a game. They carry no split.

## Data model

| Kind               | Shape                              | Shows as                                | Use for                                 |
| ------------------ | ---------------------------------- | --------------------------------------- | --------------------------------------- |
| `FieldItem`        | `{ count, hidden, slug, x, y }`    | A round chip (dashed when `hidden`)     | An item picked up from the map          |
| `NpcItem`          | `{ count, npc: true, slug, x, y }` | A box over the NPC with an item tag     | An item an NPC hands over               |
| `BattleRewardItem` | `{ battleKey, count, slug }`       | An item tag on that battle's own marker | An item awarded for winning that battle |

- `x`/`y` are the marker's **center** as a percentage of the image, rounded from exact pixels to two decimals.
- `count` is how many the player receives at once.
- `hidden` is `true` only for an item with nothing drawn on the map (found with a detector item or by facing the spot).
- `game` restricts a marker to one version of a variant group, and `gender` to one player gender. Set them only when the item, spot or battle truly differs; otherwise keep one marker. Add the field to a kind that lacks it only when the game needs it.
- NPC items with the same `x`/`y` share one box with stacked tags.
- A reward's battle must be placed in the same location or subarea. Its tag only shows while the battle's marker does, so a split view that hides the battle hides the item: tell the user when that happens.

## What to mark

Starting policy, from earlier games. Check each row against this game's mechanics (it may have item sources that fit no row, or none of some), propose the policy to the user, and follow their decision.

| Source in the game's data                    | Marker                                                                                                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visible item pickups (map objects)           | `FieldItem`, `hidden: false`                                                                                                                                  |
| Hidden items (background or signpost events) | `FieldItem`, `hidden: true`                                                                                                                                   |
| Plants or growables the player harvests      | One `FieldItem` per plant that exists at a new game, `count` = what it yields without care. Find how the game stocks them, and scan every map, not just a few |
| One-time NPC gifts                           | `NpcItem`                                                                                                                                                     |
| Items given for winning a battle             | `BattleRewardItem`                                                                                                                                            |

Find how this game scripts gifts and where those scripts live; they may be per map, shared by several maps, or both. Search all of them.

**Who hands a gift over.** Never pick the NPC from where the gift sits in the game's data: an entry can jump into code stored elsewhere. Follow the script's jumps and calls from each object's entry to find the ones that reach the gift, and read the dialogue to confirm the speaker. A gift reached only from a scene triggered by a map event belongs to the object the scene moves or addresses. A gift given right after a placed trainer's battle is a `BattleRewardItem`, not an `NpcItem`. When more than one NPC could be the giver, list the candidates and ask.

**Left out** in earlier games, which is a precedent to propose and not a rule:

- Daily, random or repeatable free gifts, including NPCs who hand out a new plant item each day.
- Empty planting plots.
- Contest, minigame and record-breaking prizes.
- Decorations and cosmetics.
- Anything bought with a currency. That is shop data (see below).
- Fake pickups that are really Pokémon.
- Items an NPC hands over only after you show or trade them a particular Pokémon.

Ask about anything that fits neither list, and about an item that only appears after later progress in a spot that cannot show that condition. Tell the user what you skipped. Typical skips to name: entries with a quantity of zero, gifts with no NPC or object in the data, items on unused maps, and items the user has said do not exist in this game.

## Shops and trades

What the player pays with decides where it goes.

- **A currency** (money, coins, or a gathered resource that the game counts like one): `{ currency, items: [{ cost, slug }], name }` in `shops` on that `Location` or `Subarea`, never a marker. Add the unit to `ShopCurrency` if it is new.
- **Other items:** a marker like any gift, one for every item on offer, even when only one can be picked or it repeats.
- A free gift from a shop NPC (such as the container that holds a resource) is still a marker.

## Where it goes

Positions come from the game's event data (the tile of the object, event or NPC), never from a guess on the image.

- **Ground, hidden and plant items:** the center of the tile.
- **The map image is the final check on a tile.** A capture can draw a scripted NPC away from its data tile, or not draw it at all (see below). Calibrate the tile grid from fixed features in the image (mats, pots, doorways, other sprites that sit on their data tiles), take the NPC's tile from that grid, and then do the tile arithmetic. Do not trust either source alone, and do not measure a sprite when the grid gives the answer.
- **A door marker sits on the door graphic the player sees,** not on the warp tile in the data, which can be off by a tile or more.
- **NPC items:** positioned exactly like a battle marker (the formulas in the `battle-marker-placement` skill).
- **Image origin and awkward maps** (cropped interiors, stitched rooms, tilted cameras, elevation): follow `battle-marker-placement`.
- **Images whose size isn't a multiple of the tile size** have a partial top row or left column, so the tile formula lands a few pixels off. Measure the item sprites on that image, take the offset from them, and check it on every item. Measure per game: never carry one game's offset to another.
- **An interior with no map** (a house, a shop): a `FieldItem` on that building's door, whatever kind it would otherwise be. Keep `hidden: true` for an item that is hidden in the game, since hidden items are never ordinary. Space the items behind one door 24 px apart in a row centered on the door. Only a door holds several items. On the ground two items never share a spot, except a hidden item on the tile of a visible one; any other repeat means the data is wrong.
- **An unmapped part of a place that is already mapped** (a missing floor or room of a modeled building or cave): don't use a door. Ask the user for that map and add it as a subarea.
- **An item goes on the area whose image shows its spot.** When one source map is cut into several subareas, check which image holds the tile. When one area has several images (before and after an event, high and low water, per version or gender), put the item on each state it can be collected in, and ask when that isn't clear.

A script that finds the tile's surroundings in the app's image (render the game's own map layout, then pixel-match) saves time on large or cropped maps. Treat its answer as a candidate: repeating terrain (water, tiled floors) matches the wrong spot or lands a tile off, and weather or lighting tints defeat it. Confirm with tile arithmetic and a zoomed crop.

## Maps that don't show an item

Captures often lack a pickup already collected, a plant not yet grown or an NPC who has left.

- Keep the correct kind and position anyway. Never turn an undrawn NPC into a ground chip. When the giver is spawned by a script and has no object in the map data, take the position from a recapture that draws them, or ask; never guess a tile.
- **A growable's spot may look empty on the map** (bare soil, an empty pot). It still gets its marker if the game stocks it. Don't flag it for recapture or skip it because nothing is drawn; confirm with the user if you're unsure how this game renders them.
- List every undrawn NPC, pickup and plant for the user so they can recapture the map.
- A recapture must come from the same game, not a sister version that draws the place differently.
- When a recaptured image changes size or crop, every `x`/`y` on it is stale: recompute its items, battles and transitions, and check them on the image. Re-render every marker over the new image, even when the size did not change.
- Add new captures with the `wire-location` skill's stitch step.

## New items

Every slug needs all three, added by hand:

1. The slug in `ItemSlug` (`types.ts`).
2. An entry in `src/lib/data/items.ts` (and its slug in the `ItemSlug` union), shaped like its neighbours. `introducedInGeneration` and `valuesByGeneration` must cover the game's generation. The `category` decides whether it is listed in the Items tab (`ItemHelpers.HIDDEN_CATEGORIES`).
3. A 30×30 sprite at `public/items/<slug>.png`, made from the game's own item icons. Tell the user about any you can't source.

Before adding one, check whether the item already exists under another name, since games rename items.

**TMs and HMs** use the move's slug. Their sprite path decides both the disc color and the "TM" or "HM" label, so check each machine against this game, since which moves are machines, whether each is a TM or an HM, and each move's type all vary between games (and whether the game has them at all). `src/lib/data/items.ts` is shared and vanilla. A difference between generations goes in `valuesByGeneration[].sprite`; a hack's difference goes in its own `items.ts` overrides, wired into its data source.

## Source data

Use the game's own data, never memory or another game.

- **A decomp or dump:** find where it keeps map objects and hidden events, the scripts that give items, the item pickup definitions, and whatever stocks plants. Locations and formats differ per game.
- **No decomp, or a hack:** the hack's own map data or documentation. The base game's items don't apply to a hack. Ask the user for whatever the source doesn't give, including positions and subareas.
- **Variant group:** check every version's data before sharing a marker, and don't miss version-exclusive locations, which aren't in the shared `locations.ts`.
- **Reusing another game's coordinates:** only when the images share size and origin, which you must verify by back-solving the origin from known markers and diffing the images. Similar maps often differ by a few sprites or a row, so re-measure each game's markers.
- **Placeholder values:** data can hold values the game never uses. Never take them as real; ask the user for the true value.

## Workflow

1. Work in `locations.ts` order, in batches of the size the user sets. Battles must already be placed, so rewards have a marker to attach to.
2. Per location: list every item source from the game data, decide the kind or skip it, place it, and add any new item.
3. After a batch: run `npx prettier --write` and `npx eslint` on the changed files, then `npm run check:data` and `npx tsc --noEmit`. Render the markers over each map and look at them. When a marker kind has a display limit (many tags on one marker), look at the rendered result, not just the data.
4. Report skips, undrawn sprites, missing maps and guesses plainly, then wait for the user to check the batch in the app. Never start a dev server.

## Completeness audit

Before calling a game finished, list every pickup, hidden item, stocked plant and gift script in the game's data, including every version of a variant group, and diff it against the app's items. Every gap must be a deliberate skip or a map the app doesn't have. Name both to the user. Include gifts from unmapped interiors in the list: their door chips match no pickup, and are correct.

## Wiring a location into a split

A `Location` belongs in a `Split`'s `locations` (`src/lib/static/types.ts`) only if the player is **required** to go through it during that split (for example, it has a non-Optional battle, or the story forces them through it). The user curates each split's list by hand. A location that is optional or reference-only is not wired into any split: the Locations tab lists every location in `Game.locations` regardless of split membership.

`npm run check:data` enforces the other direction: every Required, Boss or Choice battle must be placed in at least one location that some split lists. It only reports; it never wires a location itself.

A battle's own `split` (`BattleData.split`) is separate from every split's `locations`. A battle can sit in a location that no split lists, or that lists a different split, and that is fine; never treat it as a mismatch. In `battle-order.ts`, battles are ordered by their own `split` first, then by the user's location order within that split.

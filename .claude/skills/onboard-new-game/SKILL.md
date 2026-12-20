---
name: onboard-new-game
description: Add a new playable game (or a set of same-generation variant games like Diamond & Pearl) to the tracker. Use when asked to add a new game, add a game variant, or scaffold game data.
---

# Onboarding a new game

A game is a `Game` object (`src/lib/static/types.ts`) registered in `GAMES` (`src/lib/data/games.ts`). Onboarding is data authoring plus registration, never a component change.

If onboarding requires something no step covers, do it, then add it to the matching step in this skill (or a new step) before finishing.

## Conventions

- **Ask, never infer.** Wherever a step says to ask the user, never fill the value from source text, geography, split order or another game's data.
- **No trusted source** (a hack, or a game without a decomp): ask the user for the data source or the values instead of reaching for another game's.
- **Per-location steps** (8, 11, 12 and 14) run one location at a time, in alphabetical order, and finish each location before the next.

## 1. Game metadata

Ask these in one plain-text list before creating anything. Never answer one from the game's name or another game's data.

Then create `src/lib/data/<slug>/ONBOARDING.md` and record every answer in it. Later steps add to it; edit in place, never as a log.

| Question                                                                                                              | Decides                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Is it a ROM hack, or a vanilla game?                                                                                  | Data sources for trainers and encounters. A hack's tracker is the source, since PokeAPI and the decomp reflect the unpatched base game.              |
| Does it change Pokémon or moves from its base game?                                                                   | Whether it needs `DataOverrides` (a sparse diff over vanilla) or an independent dataset, instead of `VANILLA_DATA_SOURCE`.                           |
| (ROM hacks only) Does it use the Gen 6+ type chart (Fairy, Steel resisting less) despite its generation predating it? | `GameDataSource.usesGen6TypeChart`, which the damage calc builds its type chart from. A vanilla game never asks: it uses its own generation's chart. |
| Is there a trusted decomp of this exact game?                                                                         | Trainer data, badge bits and flags come from the decomp. Without one, they come from a tracker or a real save.                                       |
| Does it change the trainer AI (scripts, flags or per-trainer flag assignments) from its base game?                    | Whether `battle-ai-flags` and `move-ai-rules` can reuse the base game's data, or need the hack's own `trdata` flags and AI script diff.              |
| Is it one of a set of variants that differ only in wild encounters (like Diamond and Pearl)?                          | One shared data folder plus a subfolder per variant.                                                                                                 |
| What generation and PokeAPI version-group slug does it use? (For a hack, that of the base game it patches.)           | `Game.generation`, `Game.version`, and the PokeAPI version slug used for encounters.                                                                 |
| Which sprite and badge art does it use?                                                                               | Whether `badgeAssetFolder` and `pokemonAssetFolder` reuse an existing folder, or need new art.                                                       |
| What is its accent color?                                                                                             | `Game.accentColor`.                                                                                                                                  |
| Does it need a text contrast color? (Optional.)                                                                       | `Game.textContrastColor`, omitted when not needed.                                                                                                   |

## 2. Data folder scaffold

Create `src/lib/data/<slug>/` (reference: `platinum/`). For a variant group, create the shared folder with one subfolder per variant (reference: `diamond-pearl/`). Every game gets:

- `ONBOARDING.md`: created in step 1.
- `<slug>.ts`: assembles and default-exports the `Game`.
- `index.ts`: `export { default } from './<slug>';`
- `met-locations.ts`: `MET_LOCATIONS: Record<number, string>`, met index to location name.
- `encounters.ts`: `ENCOUNTERS: Record<string, Encounter[]>`.
- `battles.ts`: `BATTLES: Record<string, BattleData>`.
- `battle-order.ts`: `BATTLE_ORDER: string[]`, battle keys in canonical order (step 16).
- `locations.ts`: `LOCATIONS: Location[]`, every location in the game.
- `locations/`: one `Location` per file.
- `maps/`: map PNGs plus `index.ts`, one alphabetical export per image.
- `splits/`: one `Split` per file.

Per-move AI notes are not in the game folder: they live in `src/lib/data/move-ai/<name>.ts` (step 17), shared by games with the same AI script.

In a variant group, `encounters.ts` and `<slug>.ts` live in each variant's subfolder, and everything else is shared.

Start each data file as an empty typed export. Don't register the game yet. Add an entry to `GAME_CHECK_CONFIGS` in `src/lib/scripts/validation/game-configs.ts` for each game, with `dataFolder`, `unmappedLocations: []` and `isEnabled: false`, so `check:data` skips the game until onboarding is done.

## 3. Gather assets

Tell the user which assets are needed and where to place them, then wait for confirmation. Skip any folder that step 1 said is shared with an existing game.

- `public/logos/<slug>.png`: the game logo.
- `public/trainers/<folder>/`: each protagonist's front and (if they can be a tag partner) back sprite, named per step 9, e.g. `lucas/front.dp.png`. Every other trainer class's sprites are gathered in step 9.

Badges and trainer class sprites are requested later, once the splits and trainer classes are known. Overworld sprites, protagonists' included, are not provided by the user: step 9 extracts them from the game's own data.

## 4. Data source

- **Vanilla, or no Pokémon/move changes:** `dataSource: VANILLA_DATA_SOURCE` (`data-sources.ts`). Nothing to build. The type chart follows the game's generation (`usesGen6TypeChart: false`). A hack that answered yes to the Gen 6+ chart question needs its own `<SLUG>_DATA_SOURCE` below even without other changes.
- **A hack with changes (overrides):**
    - Ask the user for the source of the changes.
    - Write sparse `DataOverrides` JSON to `<slug>/raw/pokemon-overrides.json` and `moves-overrides.json`, diffed against vanilla as resolved for the hack's generation.
    - Create `<slug>/pokemon.ts` and `<slug>/moves.ts` in the shape of `renegade-platinum/`. They export `POKEMON_OVERRIDES` and `POKEMON`, and `MOVE_OVERRIDES` and `MOVES`, built with `DataOverrideHelpers.applyOverrides` (plus `removeEntries` for retired moves).
    - Add a `<SLUG>_DATA_SOURCE` to `data-sources.ts` with `overrides` set and `usesGen6TypeChart` set to the user's answer from step 1, reusing `ITEMS` unless items changed.
    - Set `Game.pokemonAssetFolder` to the version group whose Pokémon sprites the hack uses.
- **A hack with a wholly independent dataset:** ask the user.

Then check `public/pokemon/` for the sprite folder (`Game.pokemonAssetFolder ?? Game.version`). If it's missing, or you're unsure, ask the user to supply the sprites.

## 5. Encounters

- **Vanilla:** Source encounters from PokeAPI (`https://pokeapi.co/api/v2/`), filtering each location area's `pokemon_encounters` to the game's exact PokeAPI version slug (e.g. `diamond`). Write `encounters.ts` with a throwaway script that pulls and converts the data, mapping each method to `EncounterMethod.<PascalCase>`. Never hand-transcribe. Delete the script afterwards.
- **A hack:** PokeAPI doesn't cover it. Ask the user for the encounter source, record it in `ONBOARDING.md`, and author `encounters.ts` from it.
- **Variants:** do this once per variant, each with its own PokeAPI version slug, writing to that variant's `encounters.ts`.

Once `encounters.ts` is populated:

1. Tell the user to manually filter out any `encountersKey` entries the game doesn't need, and wait for them to finish.
2. Find the roaming Pokémon in the encounter data and set `Game.roamers` (`{ species, level }` per roamer). Omit the field when there are none. Never ask the user for roamers.

## 6. Make the game displayable

1. Find which `encountersKey` holds the `Starter` encounters in `encounters.ts`, work out which location it is, and suggest it to the user. Wait for confirmation.
2. Wire only that location: a `Location` whose map is the inline placeholder `{ src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', height: 1, width: 1 }` (no file), with `mapAnchor: MapAnchor.Center` and its `encountersKey`. Add it to `locations.ts` and to one split. Ask the user for the split's name. Set the split's `saveCondition` to the placeholder `{ type: 'badge', bit: -1 }`; step 10 replaces it. Set `Game.starters` to the species of the `Starter` encounters.
3. Ask the user for `wipeMessages` (`[]` is valid). Assemble the `Game` in `<slug>.ts` with every required field. Set `moveAi` to the empty `{ moves: {}, rules: {} }`; step 17 fills it. Set `battleOrder` to `BATTLE_ORDER` from `battle-order.ts`, empty until step 16. `genders` is `{ male: '<male protagonist class slug>', female: '<female protagonist class slug>' }`: the `TRAINER_CLASSES` slugs of the two protagonists, added in step 9 with a `front` and an `overworld` sprite from the step 3 files (e.g. `pkmn-trainer-lucas`).
4. Register the game. For a variant group, do this for each variant:
    - Add a member to `GameName`, and to `GameVersionGroup` and `BadgeAssetFolder` when the value is new.
    - Add the game to `GAMES` and its slug to `GAME_LOADERS` in `RunPageLoader.tsx`.

## 7. Met-locations table

Fill `met-locations.ts` before creating any other location. It decides which places become Locations.

1. **Source:** a trusted static list. Vanilla: Bulbapedia's met-location index for the generation (raw wikitext, fetched with `curl --compressed web.archive.org/web/2026id_/<bulbapedia url>`), or the decomp's location table for Gen 3.
2. **Trim:** always show the user the full list and ask which entries to drop. Suggest places that can't be reached in the main game and indices this game can't produce; shops and interiors are kept. A save that carries a dropped index imports as `Unknown Location`.
3. **Merge:** always ask the user which indices are one place and should become a single name.
4. Every remaining name must equal the `Location.name` it will get; if the list's name differs from what the app calls the place, ask the user which to use. Write the result as `MET_LOCATIONS: Record<number, string>`, index to name.

## 8. Locations and maps

Create one `Location` per met-table name, following the `wire-location` skill and prompting the user for the next name only after the current location is fully wired. The starter location from step 6 gets its real map the same way, replacing the placeholder.

## 9. Trainer classes

1. From the trainer source (see step 11), list every trainer class the game uses.
2. `src/lib/data/trainer-classes.ts` is keyed by class slug, then by game (`GameVersionGroup`). Every game that has a class defines its own `displayName` and full sprite paths, so a game's label can differ (Cooltrainer in Gen 3 is Ace Trainer in Gen 4, one `ace-trainer` class). A class drawn differently by gender is one class with `male` and `female` sprites; every other class has a single `default` sprite. A class fielded by one named person gets one class per person.
3. Every class the game uses needs a `front` sprite and an `overworld` sprite, and a tag partner also needs `back`. Ask the user for the front and back sprites (battle art, e.g. from Pokémon Showdown) and tell them which are missing. Overworld sprites are not asked for: get them from the game itself, per step 5.
4. Add each class by hand in `trainer-classes.ts`: a new class, or a new entry for this game under an existing class. Sprite files go at `public/trainers/<folder>/<role>[-<gender>].<games>.png`, where `<folder>` is the class slug, or just the person's name for a class fielded by one named person (`aaron`, not `elite-four-aaron`; two classes for the same person share one folder), `<role>` is `front`, `back` or `overworld`, and `<games>` is the codes of every base game using that exact art in release order (`rs`, `e`, `dp`, `pt`, `hgss`; a file shared by Diamond/Pearl and Platinum is `dppt`). Compare the new art to the existing files by decoded pixels: identical art reuses the existing file, so add this game's code to its name and update every catalog path to it. A ROM hack has no code and never adds files; its entries point at the base game's files. `check:data` verifies every path exists and that every sprite a battle, tag partner or protagonist needs is defined.
5. **Overworld sprites.** Do this once step 11 has written `battles.ts`; until then entries have no `overworld`, and a protagonist's comes from the decomp's player graphic (e.g. `OBJ_EVENT_GFX_BRENDAN_NORMAL`). A trainer class has no overworld sprite of its own: each trainer's map object sets its graphic, so derive it from the game's data.
    - Join each battle in `battles.ts` to its map object: match the battle's trainer name to the decomp's trainer constant, find the object event whose script runs that trainer (following `goto`/`call` a few labels deep when the battle is triggered from a dialogue script), and read its graphics id. Vote per class and gender. Accept a graphic only when at least 75% of the votes agree, and a class with no matching object (script-set graphics such as `VAR_OBJ_GFX_ID`, or none at all) gets its graphic from the decomp's own constants, never from the class name alone.
    - Ask the user about every class left unresolved: ties, split votes, classes with no placed battle, and duo classes (Twins, Young Couple, Sis and Bro, Interviewers, Old Couple, Sr. and Jr., Tate and Liza), whose single catalog entry is two people.
    - Render each sprite as the standing, south-facing frame (frame 0 of the sheet): palette index 0 transparent, cropped to the figure, then centered in a 32×32 transparent canvas. This matches the protagonist sprites already in `public/trainers/`. Name and share files per step 4 and add `overworld` to the class's sprite entry for this game.
    - A game whose overworld sprites are not in its decomp as images (Gen 4: they are packed in the ROM's overworld sprite NARC) needs them extracted from the ROM first (e.g. with DSPRE), then joined the same way using the zone event files' object sprite ids.

## 10. Splits

1. Ask the user for the ordered list of splits (name per split). The step 6 split is the first.
2. Write one `splits/<name>.ts` per split and list them in order in `Game.splits`. A split's `locations` stays empty unless the user says to add a location.
3. Set each split's `saveCondition`, replacing the step 6 placeholder:
    - A split ending at a gym is `{ type: 'badge', bit: N }`. The champion split is `{ type: 'gameClear' }`. For any other split, ask the user.
    - Derive `N` from the game's own decomp in two steps, never from split order or gym number: (a) the badge's bit index from the constants file (the line position is the bit, e.g. `include/constants/badge.h`); (b) which badge that gym's leader grants, from a source naming the gym (its gym-features file, or a badge-gated field-move check cross-referenced with Bulbapedia's HM table). Never guess the gym from the badge name.
    - If the decomp has no gym-specific source, ask the user.
4. Tell the user which badge files are needed, `public/badges/<badgeAssetFolder>/<split-slug>.png` per split, and wait for them.

## 11. Battles

1. Fetch the location's trainers in order from the trainer source. Vanilla: Bulbapedia's raw wikitext for that game's section, via the Wayback URL (`curl --compressed web.archive.org/web/2026id_/<url>`). Pages stack several games' tables, so confirm which section you're reading. Hack: its own battle source. If a floor or room label is missing, ask the user instead of guessing.
2. Ask the user for each battle's `BattleMetadata`. Report what the source says about battle structure (Tag, Double, BackToBack) and ask how to model it.
3. Look each trainer up in the game's trainer data and read team, species, level, moves, held item, ability, nature and gender. IVs follow the `battle-ivs` skill. State exactly what you parsed and get the user's confirmation before writing. Never guess a value; a missing or ambiguous one is a question for the user. `gender` is never omitted for a species that has one.
4. Add each battle to `battles.ts` under its `battleKey`: `<trainer-class-slug>-<name>` for a named trainer, or `<trainer-class-slug>-<number>` (with `name` set to the number as a string) for repeated anonymous trainers. Set `trainerClass` to the class slug, plus `trainerGender: 'male' | 'female'` exactly when the class has male and female sprites (`check:data` enforces both directions). The `battleKey` doesn't change with the class. Ask the user for each battle's `split`.
5. Set every team's required `aiFlags` following the `battle-ai-flags` skill, from the game's own trainer data (never from the user for a vanilla game). Report every team that cannot be matched to a trainer. The skill also covers the `Double`/`TrueDouble`/`Tag` implied flag, which comes from the metadata the user gave in step 2.
6. Add the battle to the location's `battles: []` with its `battleKey` and `x`/`y`, following the `battle-marker-placement` skill. Keep the array in the order the player fights them (each subarea's own array), since the battle order in step 16 relies on it. Ask the user when the source order is unclear.
7. A roster that varies by run state (starter-dependent) is one battle with several `teams`, each with a `condition`. A different trainer or position by gender or game is a separate `Battle` entry with `gender` or `game` set.
8. Once the game's `isEnabled` is `true`, a new battle also needs a `battleOrder` entry. Ask the user where it goes.

## 12. Method splits

1. Ask the user for each subarea's base split.
2. Ask the user for the exceptions: encounter methods that first become available in a later split than the base (for example, surf).
3. Write `methodSplits` on the `Location` or `Subarea`: one `{ method, split }` per encounter method the area has. Never leave a placeholder.
4. A gating rule the user states for the game (for example, a move or item that unlocks surf or fishing) applies to every location afterward without asking again.

## 13. Items

Run as its own pass, once every location's maps and battles are in. Follow the `item-marker-placement` skill, which covers sources, marker kinds, placement, new items, batching and the final completeness audit. Ask the user for the batch size.

## 14. Shops and tutors

Run after the location's method splits. Shops (`Location.shops` or `Subarea.shops`) list what can be bought; tutors (`tutorMoves`) list the moves a tutor teaches. Both render as panels in the location view.

1. **Source.** Read stock, prices and tutor costs from the game's own data (decomp tables and scripts, or the ROM for a hack). Copy another game's values only when the tables are verified identical. For a hack, diff its tables against its base game's and read its docs for changed or added sellers. Binary scripts hide stock and prices; fill those from Bulbapedia (Wayback), cross-checked against the item table. Never ask the user where a source is.
2. **Which shops.** Include marts, specialty vendors (medicine, vitamins, TMs, held or evolution items, berries), coin or point prize exchanges that sell items or TMs, department store counters and vending machines. Skip decorations, seals and accessories, facility point shops, Pokémon prizes and cooked or crafted goods. Ask when a vendor type is unclear.
3. **Stock rule.** List only items guaranteed in stock when the location is reached, and never render the gate. Find the gate (a badge count, a story flag) in the game's own shop code, then read it at the earliest split in `Game.splits` that lists the location. Splits earlier in the order are complete by then. Show the user a table of location, gate and resulting stock before writing, and correct it from their answer. A vendor with no gate lists its full stock.
4. **Grouping.** A town's extra stock lists served by the same clerk merge into that town's one "Poké Mart" shop. A separate vendor (own building, counter or NPC) is its own shop, with the name the source gives it (Bulbapedia's table headings). Never invent a name; ask when the source has none. When one location holds several floors or counters, prefix the floor.
5. **Items and prices.** `cost` comes from the game's item table, in `currency: 'money'` or `'coins'` (coin costs in coins). Every slug needs an `ItemSlug`, an `items.json` entry and a sprite, added by hand per the "New items" section of `item-marker-placement`. TM slugs are the move's slug. Pick a hidden category so a shop-only item stays out of the Items tab.
6. **Tutors.** Add `tutorMoves` only for tutors whose location exists in the data. `shards` holds the four shard-type costs. A free tutor is all zeros and shows no cost and no condition. Tutors paid in anything else (points, items, money) or limited to one use can't be modeled: tell the user which were skipped.
7. **Placement.** An interior that is part of a location's data goes on that `Location`, or on the `Subarea` whose map holds the entrance. Ask when it's unclear which.
8. **Variants.** For a variant group, verify each variant's tables before sharing data.

Then run `npm run check:data` and `npx tsc --noEmit`, check every slug has a sprite, and summarise the assumptions (gates, name sources, skipped vendor types) to the user.

## 15. Map transitions

Run after step 13 is finished for every location, so every map exists. Follow the `map-transition-placement` skill, which covers box and strip placement, reciprocals, batching and the final completeness audit. Onboarding adds:

1. Ask the user for the batch size, and work in `locations.ts` order. Subareas of one location (route halves, floors, rooms) link like any other area; ask when the data is unclear about whether two of them connect.
2. Get the game's warp and seamless-connection data (decomp warp lists, zone event files and the overworld matrix, or the hack's own map data).
3. After each batch, let the user check the result in the app and adjust only from their feedback.

## 16. Split assignment and battle order

Run only after steps 13 to 15 are finished for every location. Work split by split, in `Game.splits` order:

1. Ask the user which locations belong in the split's `locations`. List the game's locations so they can choose.
2. Write exactly the list the user gives, then move to the next split.

Never add a location to a split unprompted. Per `.claude/docs/split-location-wiring.md`, a split lists only locations the player is required to go through.

### Battle order

`battle-order.ts` lists every battle placed in a location, earliest first: by split (the battle's `BattleData.split`), then by location within that split, then by the battle's position in its location's `battles` array (each subarea's array in turn). Step 11 already put each array in fight order, so the only thing to ask is the order of the locations.

For each split, in `Game.splits` order:

1. List the locations that have battles of this split, with their battle counts. Use `Split.locations` order, with locations the split doesn't list after them as a default only.
2. Ask the user for the order of those locations and apply it exactly.
3. Append the split's battles to `battle-order.ts` under a `// <Split>` comment: each location's battles of this split, in array order.

Then `npm run check:data` must show the missing count drop by the split's size. To change the order within a location later, reorder its `battles` array and the list together.

A tag partner's battle isn't placed in a location, so it isn't listed. In a variant group the list is shared, so list a version-exclusive battle once.

## 17. Move AI

Fill `Game.moveAi` following the `move-ai-rules` skill, after every battle's `aiFlags` are set. Reuse an existing rules set when the game shares its AI script; only a new or changed script needs new rule prose. Run `npm run check:data`: it rejects unknown moves, unknown rule keys, flags from the wrong generation and unused rules.

If the game's generation has no AI reference tab yet (`src/components/references/AiTab/`), a new `Gen<N>AiFlag` enum and `Gen<N>Ai` tab are needed; ask the user before building them.

## 18. Resources

Write each resource as `{ text, description, url }` in `Game.resources`. Every game gets these two, in addition to anything the user supplies:

- **Catch rate calculator** — DragonFlyCave's calculator for the game's generation: `https://www.dragonflycave.com/calculators/<gen>-catch-rate/`, where `<gen>` is `gen-i`, `gen-ii`, `gen-iii-iv`, `gen-v`, `gen-vi-vii`, `gen-viii` or `gen-ix` (Gen III and IV share one page; Gen VI and VII share one). Use `text: 'Catch Rate Calculator'`. Confirm the URL resolves.
- **AI documentation** — the trainer AI doc for the game's generation. Gen IV uses `https://pokemow.com/Gen4/TrainerAI/` (`text: 'Gen IV AI'`). Gen III's doc is a Google Doc that differs per game, so copy the entry from the closest existing Gen III game (`text: 'Gen 3 AI'`). For any other generation, ask the user for the doc.

Then ask the user for any further external resources (guides, resource packs, downloads, wikis) and add those too.

## 19. Save parsing

Save import is per game, keyed by `Game.version`. Derive every offset from the game's decomp, and copy another game's values only when the user confirms the layouts are identical. Without a decomp, ask the user.

1. Add the game's `Game.version` as a `case` in `SaveFileParser.parse` (`src/lib/parsers/SaveFileParser.ts`), under its generation's parsers. If the generation has no parsers in `src/lib/parsers/`, ask the user.
2. Gen 4: add a `GEN4_SAVE_LAYOUTS` entry in `gen4-save-layouts.ts`, keyed by `Game.version`, with `generalBlockSize`, `storageBlockSize`, `partyOffset`, `genderOffset`, `badgeMaskOffset` and `mainStoryClearedOffset`.
3. Gen 3: add the game's `GameVersionGroup` to `FLAG_LAYOUT_BY_VERSION` in `Gen3SplitParser.ts` with `flagsOffset` (`SaveBlock1.flags` in the decomp's `include/global.h`) and `gameClearFlag` (`FLAG_SYS_GAME_CLEAR`, `SYSTEM_FLAGS + 0x04`, in `include/constants/flags.h`). Also check the shared `PARTY_OFFSET`, `GENDER_OFFSET`, `GEN3_ITEM_INDEX`, `GEN3_NATIONAL_DEX_BY_SPECIES` and the move IDs against the decomp.
4. Ask the user to import a save for the game and report the result. Never start a dev server.

## 20. Cleanup

Delete everything onboarding brought in that the app doesn't use: cloned decomps, downloaded source files, raw JSON, throwaway scripts, and leftover screenshots on the Desktop. Keep `ONBOARDING.md`. Run `git status` and show the user any untracked path you are unsure about instead of deleting it.

## 21. Final validation

1. Set the game's `isEnabled` to `true` in `GAME_CHECK_CONFIGS`.
2. Run `npm run check:data` and `npx tsc --noEmit`. Fix every violation (transition warnings must be only the expected one-way and later-variant links); a violation that needs a decision is a question for the user.
3. Update the game's row in the README's Supported Games table (a variant group is one row). Set its status to `Complete`; never ask.

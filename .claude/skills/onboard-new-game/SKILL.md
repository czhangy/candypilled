---
name: onboard-new-game
description: Add a new playable game (or a set of same-generation variant games like Diamond & Pearl) to the tracker. Use when asked to add a new game, add a game variant, or scaffold game data.
---

# Onboarding a new game

A game is a `Game` object (`src/lib/static/types.ts`) registered in `GAMES` (`src/lib/data/games.ts`). Onboarding is data authoring plus registration, never a component change.

## The stance

The game you are onboarding is new. Nothing about it is guaranteed to match the games already in the app: its data formats, tooling, mechanics, source material and even the shape of its data may differ. The existing games show what the finished result looks like and which app contracts the data must meet. They say nothing about how this game's data is found, read or interpreted.

- **The app's contracts are fixed; everything upstream of them is not.** The types, `check:data`, file layout and the other skills define what the app needs. How you get a value into that shape is yours to discover per game.
- **Never carry a method over.** A decoding approach, an offset, a threshold, a source, a naming rule or a frame index that worked for another game is a hypothesis for this one. Verify it against this game's own data before relying on it, and say so when it doesn't hold.
- **Existing games are precedent, not instruction.** Where a step needs a policy (what to list, how to group, what to skip), propose one based on this game, show your reasoning, and let the user decide. Don't apply another game's decision silently.
- **Ask instead of inferring.** When a value is the user's decision, or the data doesn't settle it, ask in plain text. Never fill it from geography, naming, ordering or another game.
- **Find your own sources.** Look for the game's decomp, disassembly, ROM, tooling or community documentation yourself before asking where data lives. Ask the user only for what you cannot obtain: files they own, access, or a judgment call.
- **When something is missing, build or find it.** If onboarding needs a tool, decoder, parser or step this skill doesn't cover, do it, then record what you learned (see below).
- **Check your work against ground truth.** Any extraction or decoder is only trusted after it reproduces something known: a value you can verify independently, a sprite already in the repo, a figure from a reliable source.

## Working notes

Create `src/lib/data/<slug>/ONBOARDING.md` at the start as working notes for this onboarding only: the answers to the opening questions, every source used and how it was read (formats, tools, offsets, caveats), and every decision the user made. Edit it in place so it describes the current state, not a log. It exists only while onboarding is in progress and is deleted in cleanup (step 18). It never stays in the repo.

Keep a "Skill gaps and improvements" list in `ONBOARDING.md`. Whenever you hit something no step covers, a step that was wrong, missing or out of order, or a rule that's really a choice, add a line to it as you go instead of editing the skill on the spot; the next checkpoint applies it. Only general principles belong there. Game-specific mechanics stay in the working notes and are discarded with them.

Also keep a "Markers to confirm" list there: every marker placed from a weak image match, a default tile or an assumed offset, so the user can check them together at a checkpoint.

## Checkpoints

Some steps end in a checkpoint. Reaching one means stopping new work to bank what exists and fix the skill while the lessons are fresh:

1. Run `npm run check:data -- --include-disabled` and `npx tsc --noEmit`. Every remaining violation must belong to a later step; fix the rest.
2. If any app code changed (anything outside `src/lib/data/` and `public/`), run the `code-quality-review` skill.
3. Refresh `ONBOARDING.md` so it describes what's true now, and show the user the "Markers to confirm" list.
4. Go through the "Skill gaps and improvements" list with the user, apply the ones they approve to the skills, and clear them from the list.
5. When the user says so, commit and push, and give them the PR or compare link.

This is the only point in onboarding where the skills are edited, apart from changes the user directs.

## Keeping this skill current

This skill and the skills it uses (`wire-location`, `battle-ivs`, `battle-ai-flags`, `battle-marker-placement`, `item-marker-placement`, `map-transition-placement`, `move-ai-rules`) are part of the codebase and change with it. Update them as part of the work, in the same change, without being asked and without asking permission. While onboarding a game, collect the updates in the working notes and apply them at the next checkpoint. Update when:

- **Onboarding teaches you something general.** A step was wrong, missing, in the wrong order, or assumed something that didn't hold. Fix the step, or add one, as a principle that applies to any game. Game-specific facts never go in a skill: they live in the working notes and are discarded.
- **The app gains something that needs per-game data.** A new `Game` field, data type, marker kind, `check:data` rule, registration point or tab that a game must supply. Add or change the step that produces it, and the check that proves it's done.
- **The app changes a contract a step relies on.** A renamed or removed type, field, script, file layout or validation rule. Fix every skill that names it.
- **A step turns out to be a rule dressed as a method.** If something written as a requirement is really a choice another game could make differently, reword it as a question to investigate or a decision for the user.
- **A feature is removed or a step becomes a no-op.** Delete it. Dead steps and stale references do harm.

Keep edits small and in the voice of the surrounding text. Don't append dated notes, "learned" logs or per-game examples; rewrite the step so it reads correctly now. Keep the ordering honest: a step comes after everything it depends on. If a change affects the numbering, fix every cross-reference. When you're not onboarding (for example, adding a feature), do the same check: search the skills for what you changed.

## 1. Understand the game

Before creating anything, work out what this game is and ask the user what you can't determine. Ask in one plain-text list.

- Is it vanilla or a ROM hack, and of what base?
- What generation is it? If it's a hack, what does it change from its base (Pokémon, moves, items, trainers, AI, type chart, mechanics)?
- Is it one of a set of variants that differ only slightly, like Diamond and Pearl?
- What sources exist for its data: a decomp, a ROM, a tracker, community docs, a real save? How trustworthy is each?
- Its accent color (one per variant).

Don't ask which existing game it resembles or whether art matches one; sources and art are found for this game on its own. Write the answers to `ONBOARDING.md`.

## 2. Scaffold

Create `src/lib/data/<slug>/`, using an existing game's folder as the shape reference (for a variant group, a shared folder with a subfolder per variant). A game's folder holds its `Game` assembly, `index.ts`, met locations, encounters, battles, battle order, locations (an index plus one file per location), maps and splits. Per-move AI notes live in `move-ai.ts` in that folder, shared by the variants of a group.

Start each file as an empty typed export. Don't register the game yet. Add it to `GAME_CHECK_CONFIGS` (`src/lib/scripts/validation/game-configs.ts`) with `isEnabled: false`, so `check:data` skips it until onboarding is complete. Run it on the game meanwhile with `npm run check:data -- --include-disabled`.

## 3. Data source

Decide where Pokémon, moves, items and abilities come from. If the game doesn't change them, reuse the vanilla source for its generation. If it does, express the changes in the shape the existing hack data sources use (sparse overrides over the base, or an independent dataset), after the user confirms what the source of those changes is. Make sure the type chart and any other mechanics the app derives from the game's generation are what this game actually uses, not what its generation's default would suggest.

Check that sprite art exists for the game's Pokémon, and ask the user for what's missing.

## 4. Encounters

Find the best source for wild encounters for this exact game (and each variant). A vanilla game may be covered by an API or data dump; a hack usually isn't. Convert it programmatically rather than transcribing by hand, and delete the throwaway script afterwards.

When `encounters.ts` is populated, have the user prune entries the game doesn't need, and derive roaming Pokémon from the data for `Game.roamers`.

## 5. A displayable game

The app needs a minimal playable slice to render at all. Get the starter encounter's location and confirm it with the user, then wire that one location with a placeholder map, put it in one split (the user names it) and set the starters. Assemble the `Game` with every required field, with empty placeholders for what later steps fill in, and register it (`GameName`, `GameVersionGroup`, `BadgeAssetFolder`, `GAMES`, and the run page loader) for every variant. The user supplies the wipe messages, the logo and the protagonists' trainer art. `Game.genders` names the two protagonist classes, so add those two catalog entries now (step 9 describes the catalog); every other class waits for the battles.

Checkpoint: the game renders and is registered, so this is the first safe point to push.

## 6. Met locations

The met-location table decides which places become Locations. Source the game's own table from the most trustworthy static source available, show the user the full list, and ask which entries to drop and which are the same place. Every final name must equal the `Location.name` it will get. Also find the game's gyms and Elite Four and champion rooms from its own map data and add them to `unmappedLocations` automatically, without asking; they become Locations in step 7 like any other place.

## 7. Locations and maps

Create one Location per place, following the `wire-location` skill, and take the next one only after the current one is fully wired. Always go in the order the Locations tab sorts them (`LocationsTab.tsx`: alphabetical by name, with numbers in numeric order), never a different order. Map images come from the user. The `wire-location` skill covers how they're processed.

## 8. Splits

Ask the user for the ordered list of splits and what ends each one. A split's `saveCondition` says how the save importer recognizes it as finished, so work out what this game offers (flags, badge bits, story-clear state) and derive it from the game's own data, never from split order or the gym's position. The user supplies badge art per split.

A split's `locations` stays empty until the user lists locations (step 14).

Checkpoint: the met table, locations, maps and splits are the full location layer.

## 9. Battles

Battles are the core of the data, and the part most likely to differ between games.

- Find the game's authoritative trainer data and read each trainer's team, levels, moves, items, abilities, natures, genders and IVs directly from it. Never guess a value; ask when something is ambiguous or missing. IVs follow the `battle-ivs` skill, AI flags the `battle-ai-flags` skill, and marker positions the `battle-marker-placement` skill. Each of those skills is a process to follow, not a recipe: apply it to this game's own data.
- The trainer order within a location, and any floor or room label, comes from a source you identify. Prefer the order a community wiki's trainer table lists; when that table can't be parsed, fall back to the game data's order and say so. Ask when it's unclear.
- Never rewrite the battles file wholesale. Append or edit in place, and when a script must regenerate it, write to a temporary file, check it, then move it into place; opening the real file for writing before reading it empties it. Keep the generator until the step is done so a lost file can be rebuilt.
- Work through locations in groups the user picks. For each group: pull the data and report it in one format (each trainer's class, team and position), then ask one plain-text list covering metadata, split, structure and every missing sprite. Write the battles, run the checks in the Checkpoints section, and delete the user's sprite files that were filed.
- An anonymous numbered trainer (a grunt) is named by the game's own number. Fix the numbering only once every such trainer is known, or a late insertion renumbers the rest.
- `BattleMetadata` and each battle's structure (doubles, tags, back-to-back, random teams, choice trainers) are the user's decisions, not something to infer from source text. Report what the source says and ask how to model it. The one standing exception is role: every Gym Leader, Elite Four member and champion is `Boss` (Elite Four members and the champion are also `Gauntlet`) and every rival is `Miniboss` without asking, and a battle whose name is a pair joined by "&" (Joy & Meg, Gia & Jes) is `TrueDouble` without asking (Required, Optional, Choice and the rest still come from the user).
- Back-to-back fights against different named trainers are one battle with a team per fight; a team whose trainer looks different sets `trainerOverride`, and the battle sets `plainName` when its name isn't one trainer's.
- A scripted battle (a rival, a boss, an ambush) often has no object in the map image and moves during its scene. Take its default tile from the map data, say it's a default, add it to "Markers to confirm", and let the user give offsets.
- Teams that vary by player state (starter, gender, game version) follow the data model in `types.ts`; ask the user if this game has a variation that model can't express.
- Each battle's `split` is the user's answer.
- Each battle names the trainer class it uses (and gender, when the class is gendered). Register every class a battle uses in `src/lib/data/trainer-classes.ts` in the same change that adds the battle, before moving on: the app can't load a battle whose class has no entry for the game. See Trainer classes below.
- Keep each location's `battles` array in the order the player fights them.
- Never model rematches (post-game second teams, rematch-item or phone-call battles). Skip them without asking, and don't list them as a question.

### Trainer classes

The app shows each trainer through its class: a display name and sprites that can differ per game and per gender. Every sprite entry needs a front (battle art) and an overworld sprite (shown beside the trainer's name on the battle card and for protagonists), and a tag partner also needs a back. `src/lib/data/trainer-classes.ts` and its header comment define the catalog's structure and the sprite file layout. Follow them, and read `check:data` for what a battle and a protagonist need.

- Reuse an existing class when it is the same class under another name, and add the game's own entry with the name and art this game uses. Before adding one, search the catalog by display name, by what other games call it and by decoded art; a class added by mistake is a duplicate to merge later. Insert a new key in alphabetical position, and add this game's entry to an existing key rather than a second key.
- For each class, list the distinct map graphics its trainers use before registering it, so a class with several (a swimmer in water or on land) is known up front.
- Compare sprites by decoded pixels, not file bytes, to find which games genuinely share art. Whether this game's art matches an existing one is something you determine, not assume.
- Front and back sprites come from the user; tell them exactly which are missing. Overworld sprites usually can't come from the user: find where this game stores them and work out the format, how a trainer's map object picks its graphic, and which frame is the standing pose. Verify your decoder reproduces a known sprite before using its output. Where the data doesn't pin a class to a single sprite, or a class is several people, ask the user. When one class uses several map graphics (a swimmer drawn in water or on land), the catalog holds the common one and a battle sets `overworldSprite` to the other's path.
- Note where sprites came from and how they were decoded in `ONBOARDING.md`.

Checkpoint: battles and classes are the largest body of data, and the rules learned here are the most reusable.

## 10. Method splits

Go through the places in the order the Locations tab sorts them, ten locations at a time. For each location, ask the user the earliest split it is reachable in (its base split) and any method that differs from it. Any gating rule the user states (for example, a move that unlocks a method, which makes a method's floor) applies from then on without being asked again: a gated method's split is the later of the location's base split and the method's floor, in split order. Methods no rule gates (grass, cave, static, gift, trade, fossil, starter) take the base split unless the user says otherwise. Write an entry for every method the check lists and show the user the results. Never leave a placeholder.

## 11. Items

Mark obtainable items on the maps using the `item-marker-placement` skill, once every location is in. Find this game's own item sources, and note any item categories that behave differently here. Ask the user for the batch size.

Checkpoint.

## 12. Shops and tutors

Find how this game defines what's for sale and what tutors teach, and read it from the game's own data, not another game's. Which vendors to include, how to group them and how to handle conditional stock are decisions for this game: propose a policy based on what you find and have the user confirm it before writing. Tell the user what the app can't represent and was skipped.

## 13. Map transitions

Place transitions with the `map-transition-placement` skill after every map exists. Find this game's warp and connection data, work in a batch size the user picks, and have the user check results in the app and adjust from their feedback.

Checkpoint: every step that depends on the map images is done.

## 14. Split assignment and battle order

Only after the earlier steps are done for every location. Work one split at a time, in split order.

**Split lists.** For each split, ask the user which locations it lists and in what play order, and write exactly that. A split lists only the locations the player must go through (`.claude/docs/split-location-wiring.md`). It never lists every location, and a battle's `split` (set in step 9) is independent of it: a battle may sit in a location no split lists, or one that lists a different split. That is never a mismatch, so never compare `battle.split` to the split lists, flag it, or offer to rewrite either.

**`battle-order.ts`.** It must cover every placed battle, and it obeys one rule above all: battles are ordered by their own `split` first, so every battle of the first split comes before every battle of the second, and so on. Within a split's block, order battles by the user's location order for that split, taking each location's battles in its array order (subareas in subarea order). Never build the order from the split location lists alone, and verify the finished file is monotonic by `battle.split`.

Then ask the user about everything the rule can't place:

- A split's battles that sit in locations its list doesn't include have no position yet. List them per split and ask where each goes. Don't append them at the end.
- A location can wrap another: the player visits part of it, goes through a second location, then returns to the rest (separate subareas, or one map with the second location's entrance in the middle). Find these from the transitions (subareas that only connect through another location, or two separate doors to the same destination) and report every one that has battles on both sides. Ask how to order each; don't assume the order of the location list.
- "Location order" always means the Locations tab's order, never file or story order.

Checkpoint: enable the game in `GAME_CHECK_CONFIGS` here if `check:data` now passes for the data steps.

## 15. Move AI

Fill `Game.moveAi` following the `move-ai-rules` skill once every team's AI flags are set. First find out whether this game's AI script matches an existing one; reuse only what is demonstrably identical. If its generation has no AI reference tab yet, ask the user before building one.

## 16. Resources

Ask the user for the external resources for this game (guides, tools, documentation, calculators). For each, confirm the link loads and describes this game, not another generation's. Don't assume the resources another game uses apply.

## 17. Save import

Save import is per game and its layout is the most likely thing to differ. Work out the save format for this game: where the party, badges, flags and clear state live, and how they're stored. Derive it from the game's own source rather than another game's offsets; reuse an existing parser only when the layouts are verified identical. Per-game values (checksum lengths, struct offsets, flag numbers) belong in per-version tables. Take sizes from the source's own size comments or asserts, since compiling its structs on another toolchain can give different sizes. Ask the user to import a real save and report what happened. Never start a dev server.

Checkpoint: everything is functional, so this is the last skill refinement before cleanup.

## 18. Cleanup

Delete everything onboarding brought in that the app doesn't use: cloned sources, extracted dumps, raw JSON, throwaway scripts and stray files outside the repo. Before deleting `ONBOARDING.md`, go through whatever is left on its "Skill gaps and improvements" list with the user, apply the ones that should change the skill (see "Keeping this skill current"), then delete it. Show the user any untracked path you are unsure about instead of deleting it.

## 19. Finish

1. Enable the game in `GAME_CHECK_CONFIGS`.
2. Run `npm run check:data` and `npx tsc --noEmit`, and fix every violation. A violation that needs a decision is a question for the user.
3. Mark the game `Complete` in the README's supported games table.
4. Reread this skill. Anything you learned that applies to onboarding any game goes here as a general principle, not a game-specific fact. Confirm `ONBOARDING.md` is gone.

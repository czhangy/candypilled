---
name: move-ai-rules
description: Author a game's per-move AI notes (Game.moveAi) from the game's AI source, including a hack's AI changes. Use when onboarding a game, or when a hack changes moves or the AI script.
---

# Move AI notes

`Game.moveAi` is `MoveAiData` (`src/lib/static/types.ts`): `rules` (rule key to `{ flag, details }`) and `moves` (move slug to the rule keys that apply, in the flag's run order). Each rule is written once and shared by every move it applies to. The Data tab's Moves subtab and the calc's AI routine modal read it through `MoveHelpers.getMoveAi`. Data lives in `src/lib/data/move-ai/<name>.ts`; `rules` holds only keys some move uses. Rule keys trace to the AI source's own labels, plus a few flag-wide keys you define, so every rule can be traced back to its source.

## 1. Reuse only what is proven identical

Games sharing an AI script can share a rules object, but only if you've confirmed the scripts are identical by comparing the actual data. Never trust "nearly identical". A hack that differs gets the shared rules plus overrides for exactly what differs. Only a new or changed script needs new rule prose.

## 2. Understand this game's AI engine

Before writing anything, work out how this game's AI scores moves: what the scripts or code are, how they are dispatched, what commands exist and what they mean, how flags run in order, and which tables the logic consults. Never assume another game's engine, flag set, command semantics or tables.

- Key moves by their numeric id, not by slug spelling, if the game and the app agree on ids; verify that they do.
- Use the game's own move data (effect, power, type), not a base game's. For a hack, parse its move table; moves a hack retires or repurposes may sit in reused slots, so match them by data.
- Verify command semantics in the source code, not its comments. Comments in these codebases can be wrong or inverted. Check a few commands against the code that implements them.
- Check tables for entries whose loaded value doesn't match the table's kind, since logic that can never trigger shouldn't be described as if it does.
- For a hack's script differences, diff its AI data against the base and map every differing byte to the routine it affects.

## 3. Which rules a move gets

For each move, work out from the scripts which routines it can reach in each flag, in flag order. Types of routine you will usually need to cover (check which exist in this game): dispatch on a move's effect, effect-list flags that apply to listed effects, how the AI ranks damaging moves against each other and what happens to moves it doesn't rank, and flag-wide checks (immunities, ability interactions, KO checks, baton pass, double-battle behaviour). Look for per-game differences from the engine before reusing a rule across games. Don't attach a rule to every move when it does nothing for most.

## 4. Writing rule prose

Gameplay only. Never mention bugs, glitches, code or labels in `details`; put suspected oddities in a maintainer note and describe exactly what the code does. Lead with the score change. One sentence per bullet, 1-5 bullets. "Its" is the AI Pokémon, "the target" the one the move is aimed at.

Convert the engine's mechanics to the player's terms, and work out the conversions from this game's data: random-check thresholds to probabilities, stat stage encodings to stages, HP thresholds (are they exclusive?), fall-through into later labels and shared tails, and tie behaviour for speed comparisons. Get these from the code, not another game's conversion table.

Large jobs work well as write-then-verify: writers take batches of routines, then an independent verifier re-traces every number and fixes errors in place. Verifiers have caught real mistakes, so don't skip that pass. Only start a multi-agent workflow when the user asks for one.

## 5. Assemble and check

Emit the TypeScript (`rules` pruned to used keys, `moves` keyed by slug), run Prettier, register the file as the game's `moveAi`, and run `npm run check:data`: it rejects unknown moves, unknown rule keys, flags from the wrong generation and unused rules. Spot-check a few moves through `MoveHelpers.getMoveAi` (a setup move, a damaging move, a status move). Record the sources and engine findings in the working notes (`ONBOARDING.md`, deleted at the end of onboarding).

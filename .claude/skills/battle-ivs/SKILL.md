---
name: battle-ivs
description: Derive a trainer Pokémon's IVs for battles.ts from the game's own data. Use when authoring BattlePokemon.ivs while onboarding battles.
---

# Trainer IVs

Each `BattlePokemon` carries its own `ivs`. They come only from the game's own primary source (its trainer data and the code that turns that data into IVs), or from a hack's tracker.

- Find where this game stores per-Pokémon IV information and the code that converts it into actual IVs. Read the formula, its constants and its rounding from the source. How games encode IVs differs, even between games of one generation and between a game and its hack.
- Never take IVs from the user for a game with a source, never back-solve them from stats (ambiguous at low levels), and never copy them from another game.
- Derive per Pokémon, never per trainer class.
- A tracker that doesn't clearly cover a team member is a question for the user.
- Verify the derivation on a few Pokémon whose real IVs you can confirm independently before writing the rest.
- Record the source and formula in the working notes (`ONBOARDING.md`, deleted at the end of onboarding).

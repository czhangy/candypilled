---
name: battle-ai-flags
description: Derive each trainer team's AI flags (BattleTeam.aiFlags) from the game's own data. Use when authoring battles.ts while onboarding battles.
---

# Trainer AI flags

Every `BattleTeam` carries a required `aiFlags: AiFlag[]`: the AI behaviours that team's trainer **actually runs with in that battle**. Flags belong to a team, not a battle (a rival's starter variants can differ). They are stored by enum member name, never as raw numbers, because a raw value can mean different flags in different games. `check:data` validates them against the game's generation.

## Process

1. **Understand this game's AI.** Find the trainer AI scripts or code, and work out what each flag is called, what it does, and which bit or field selects it. Don't assume another game's flag set, order, meaning or count. If this game's generation has no `AiFlag` enum yet, it also needs one, plus the validation in `check-game-data.ts` and a references tab (`src/components/references/AiTab/`). Ask the user before adding those.
2. **Find the flags in the game's own trainer data**, never from the user for a game with a source. A hack's flags come from its data or tracker; ask if the right source is unclear.
3. **Determine the effective flags.** What the data lists is not always what the AI runs with. Read the game's battle code for anything that changes flags at runtime: battle type (double, tag, multi-opponent), who is partnered, special modes. Work out from the code how multiple opposing trainers combine and whether a partner trainer has its own flags. Whether a battle is a double or a tag is the user's `BattleMetadata` answer, never inferred from source text.
4. **Special battle modes** that aren't trainer flags (roaming, safari, tutorials) are modes, not flags: don't store them.
5. **Match source trainers to teams** per team, not per battle, so conditional variants each resolve to their own trainer. Compare the trainer's name and its ordered party. Anonymous or numbered trainers may only match by party, and only if every trainer with that party has the same flags. Disambiguate other cases from the data (a trainer class field, for instance) or ask the user. Species whose forms are slugs may need hand matching.
6. **Write flags in the game's own execution order**, so every team reads consistently.
7. **Report** every unmatched or ambiguous team, and every team whose party differs from the source's (a tracker listing fewer Pokémon than the ROM is a data error to flag). Never guess and never leave a placeholder.

Record the source, flag order and any runtime rule in the working notes (`ONBOARDING.md`, deleted at the end of onboarding).

## Validation

`npm run check:data` rejects flags from the wrong generation and a missing or surplus implied flag for doubles and tags in games whose AI adds one (tag partners are exempt). Flags appear on the battle card and in the calc's AI routine modal.

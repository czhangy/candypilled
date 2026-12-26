# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Note: If I repeat an instruction more than once, suggest adding it to this file.

> If a code style change is requested multiple times, recommend writing a new ESLint rule in `.eslint-rules/` to enforce the convention automatically, if appropriate.

> Build verification is not necessary for any change.

> Never start a dev server (`npm run dev`) to perform end-to-end verification, especially when implementing or changing API routes. Rely on type-checking, linting, and static review instead. If live/browser verification is genuinely needed, ask the user to run it themselves rather than starting a server directly.

> Only run `git add` / `git commit` when the user explicitly tells you to. Otherwise leave changes unstaged and let the user stage and commit them.

> Always push right after every commit.

> After every push, present the GitHub link to the PR to the user (the PR URL if one exists, otherwise the branch's compare/new-PR link).

> Leave pull request descriptions empty. Don't write a body or add attribution lines to PRs.

> ALWAYS ALWAYS ALWAYS prefer making props or params required. NEVER assume future use cases for making something optional. Only make something optional if it needs to be optional right now.

> Comments can only be a maximum of 250 characters long.

> Whenever a change affects what a new game must supply or how it is onboarded (a new `Game` field, data type, `check:data` rule, registration point, or changed contract), update `.claude/skills/onboard-new-game/SKILL.md` and any other onboarding skill it affects in the same change, without being asked. See "Keeping this skill current" in that skill.

> "Location order" (or "in location order", "next batch" over locations, etc.) means EXACTLY one thing: the order locations appear in the Locations tab (`LocationsTab.tsx` sorts by `name.localeCompare(..., { numeric: true })`, so Route 2 comes before Route 10). Never file order, geography, or story order, and never ask what it means. Keep each game's `locations.ts` `LOCATIONS` array sorted this way.

> Never account for backwards compatibility (e.g. old localStorage data missing a newly added field) unless explicitly told to do so.

> A constant, type, or helper used by only one file belongs in that file (module-level for scripts, inside the component function for components per the rule below). Only promote it to a shared location (`constants.ts`, `types.ts`, `src/lib/utils/`) once a second file actually needs it — don't pre-emptively centralize.

@.claude/docs/architecture.md

@.claude/docs/code-style.md

@.claude/docs/battle-metadata.md

@.claude/docs/split-location-wiring.md

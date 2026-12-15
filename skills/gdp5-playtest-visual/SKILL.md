---
name: gdp5-playtest-visual
description: Judge polish and publishable visual quality from playtest video and images, or during play. Treat the game as a published game. Find all problems and weaknesses. Judge strictly. Use for /gdp5-playtest-visual, a visual polish check, or when a viewable playtest flow includes it. Does not replace feature, system, or feel-fun.
---

# playtest visual

Run this in the game project, not in the gdpstack plugin folder. This skill judges publishable visual quality from video and images captured in play, or by reading those artifacts during play. Treat the game as a published game. Find all problems and weaknesses. Judge strictly. Do not soft-pass a prototype that would fail as a published game. Name every visible weakness in scope. It does not replace `/gdp5-playtest-feature`, `/gdp5-playtest-system`, or `/gdp5-evalp-feel-fun`. Headless is not visual proof. Do not invent a video-reading API. Use only tools and artifacts this environment already has.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Playtest loop [number]`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Spawn `playtester` as the owning eval-and-fix subagent, including headless. Do not fix named issues on main.

## callers

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`.

- **When run alone.** Use the full map / full project unless the user declared a scope. A declared scope wins. This skill owns the outer eval-and-fix loop until the visual gate passes, or until unfixable, cannot playtest, or a declared cap. Leave the game working.
- **Containing flows.** Included in every viewable playtest flow: `/gdp6-evalp-medium`, `/gdp6-evalp-full`, `/gdp6-evalp-ultimate`, and `/game-dev-mode` when that hook is medium or above. In ultimate's sequential playtest-edit order, run it after feel-fun and before logic. If feel-fun is off, run it after system and before logic. In the medium and full playtest sets, run it in the same round as the other playtests. Light is headless-only, and headless is not visual proof, so light skips this skill.

## what to judge

Judge only what a real renderer shows in the required artifact. Use a published-game bar:

1. Clarity: can the player read the scene, UI, and important targets without guessing.
2. Consistency: lighting, scale, and style hold across the path you played.
3. Polish: no obvious glitches, clipping, missing textures, or broken cameras that a publishable build would still show.
4. Presentation: first moments and key transitions look intentional, not placeholder.
5. Weaknesses: name every visible problem or weakness in scope. Do not soft-pass a prototype look that would fail as a published game.

You may not skip this, and you may not pass with no evidence. A compile, a unit-test green, and headless logs are not a pass. Inconclusive is not a pass.

## each round: two stages

Spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the one installed debug driver and plan, shortcuts, caps, and the eval-and-fix loop. Do not restate those rules or the agent's rules. A direct pass is when that subagent passes on its first eval and fixed nothing.

If the visual gate fails and this skill owns the loop (run alone), the owning `playtester` edits the named visual issues in the same run and re-evals. After that subagent finishes, spawn a new `playtester`. The loop ends on a direct pass with no fix. After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names which playtest the table belongs to.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. The visual gate is not a pass.

## evidence

Need testing notes plus video or images from a real renderer. Headless captures are not visual proof. Append disposable paths to `.cursor/gdpstack/trash-holding/run-cleanup.md`. Delete each disposable when this test is done, unless the user said to keep it. Keep fewer than 30 files for this test. Treat evidence as temporary unless the user said to keep it. In a shared set, do not delete a shared artifact before the last metric that needs it.

---
name: gdp5-playtest-feel-fun
description: Evaluate feel and fun on a game project from a playtest. Use for /gdp5-playtest-feel-fun, a feel or fun-only check, or when the main-thread playtest set, /gdp5-playtest-eval-full, or /gdp6-eval-edit-ultimate calls this skill.
---

# playtest feel and fun

Run this in the game project, not in the gdpstack plugin folder. This skill is the feel and fun eval. The project rule runs this as part of the main-thread playtest set (all `/gdp5-playtest-*` except `/gdp5-playtest-eval-full`), together, on the blast radius. `/gdp5-playtest-eval-full` calls it in the same playtest round as feature, system, and perf. `/gdp6-eval-edit-ultimate` also calls it in the playtest-edit stage after `/gdp5-playtest-system` has finished, then `/gdp5-playtest-eval-full` follows as the full test. A user can also run it alone.

When the caller is the main thread or `/gdp5-playtest-eval-full`, run this skill in the same playtest round as the other playtests in that group; do not wait for the feature playtest to have already passed. When the caller is `/gdp6-eval-edit-ultimate` in the playtest-edit stage, start this skill after `/gdp5-playtest-system` has finished, even if `/gdp5-playtest-feature` or `/gdp5-playtest-system` was unfixable or hit a declared cap; do not start it if the run already exited for cannot playtest. When run alone, do not require another playtest skill to have finished first.

Evaluate continuous feel (visual, response, and the rest) and evaluate fun. Feel and fun have no fixed rubric yet; judge those from the playtest. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests. A compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. When this skill is inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay.

- **When run alone.** This skill owns the loop: loop until both feel and fun pass, or until unfixable, cannot playtest, or a declared cap. Leave the game working and report; do not start `/gdp5-playtest-eval-full`. If the loop left the game broken, fix that first so it launches and is playable.
- **Main thread (the project `.mdc`, after a `/poteto-mode` task).** Part of the shared playtest set (feature, system, feel-fun, and perf), on the blast radius. Follow the shared play in `docs/for-agent/verify-playtest.md`. Return the verdict so the project rule can collect issues and re-run the set together. The project rule owns the loop and go-on. If feel or fun fails, that caller runs `/gdp4-more-fun` and named feel or fun fixes.
- **`/gdp5-playtest-eval-full`.** Run one round on the scope that caller named (full map on a direct call or when ultimate uses this skill as part of the full test). Shared play when this is the simultaneous playtest group. Do not start the other playtest skills. Return the verdict so that caller can collect issues and re-run the playtest group together. If feel or fun fails, that caller runs `/gdp4-more-fun` and named feel or fun fixes. If cannot playtest, return that exit to that caller.
- **`/gdp6-eval-edit-ultimate` (playtest-edit stage).** Loop until both feel and fun pass. Do not return to the pstack playbook. If the user declared a cap when they called `/gdp6-eval-edit-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so `/gdp5-playtest-eval-full` can start; that is not a feel or fun pass, and not a release pass. If either check fails, use `/gdp4-more-fun` and named feel or fun fixes, then retry.

## each round: two stages

The main agent runs the feel and fun eval: play and write notes first, then eval from the notes and the video(s). Hands and feel go in the notes. Then spawn `Task` with `subagent_type: "playtester"`, unless this is a shared set and `playtester` was already spawned for the set. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the call, and how verdicts combine. Do not restate those rules or the agent's rules. Feel and fun still need a real-time sample, or those judgments are not a pass.

If either check fails and this skill owns the loop (run alone), fix the named feel or fun issues. One juice pass in that round if fun is weak (make it a lot more fun). That fix starts the next round. Playtest again, and both stages run again, with a new `playtester`. When the caller is `/gdp6-eval-edit-ultimate` in the playtest-edit stage, use `/gdp4-more-fun` and named feel or fun fixes, then retry. When the caller is the project rule or `/gdp5-playtest-eval-full`, do not loop or auto-run `/gdp4-more-fun` here; return the verdict so that caller can fix and re-run the playtest group together.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. Feel and fun are not a pass. Do not loop it as a feel fail. Leave the game working if you can. If this skill was run alone in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If the project rule, `/gdp5-playtest-eval-full`, or `/gdp6-eval-edit-ultimate` called this skill, return that exit to that caller.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid to reach a moment. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Feel and fun still need a real-time sample, or those judgments are not a pass.

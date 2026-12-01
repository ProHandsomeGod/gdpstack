---
name: gdp5-playtest-feel-fun
description: Evaluate feel and fun on a game project from a playtest. Use for /gdp5-playtest-feel-fun, a feel or fun-only check, or when /gdp5-playtest-eval-full or /gdp6-eval-edit-ultimate calls this skill.
---

# playtest feel and fun

Run this in the game project, not in the gdpstack plugin folder. This skill is the feel and fun eval. The project rule does not auto-run this as a sibling step after every task; `/gdp5-playtest-eval-full` calls it in the same playtest round as `/gdp5-playtest-feature` and `/gdp5-playtest-system`. `/gdp6-eval-edit-ultimate` also calls it in the playtest-edit stage after `/gdp5-playtest-system` has finished, then `/gdp5-playtest-eval-full` follows as the full test. A user can also run it alone.

When the caller is `/gdp5-playtest-eval-full`, run this skill in the same playtest round as the other two playtests; do not wait for the feature playtest to have already passed. When the caller is `/gdp6-eval-edit-ultimate` in the playtest-edit stage, start this skill after `/gdp5-playtest-system` has finished, even if `/gdp5-playtest-feature` or `/gdp5-playtest-system` was unfixable or hit a declared cap; do not start it if the run already exited for cannot playtest. When run alone, do not require another playtest skill to have finished first.

Evaluate continuous feel (visual, response, and the rest) and evaluate fun. Feel and fun have no fixed rubric yet; judge those from the playtest. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests. A compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

## Callers

- **When run alone:** loop until both feel and fun pass. Cap this loop at three rounds. Do not start a fourth round. If both have not passed by then, feel and fun are not a pass, and that is not a soft pass. Leave the game working and report; do not start `/gdp5-playtest-eval-full`. If the loop left the game broken, fix that first so it launches and is playable.
- **`/gdp5-playtest-eval-full`:** run one two-stage round on the scope that caller named (blast radius on the main thread; full map on a direct call or when ultimate uses this skill as part of the full test). Do not apply this skill's three-round cap, and do not start the other playtest skills. Return the verdict so that caller can collect issues from the simultaneous playtest round and re-run the three together. If feel or fun fails, that caller runs `/gdp4-more-fun` and named feel or fun fixes. If cannot playtest, return that exit to that caller.
- **`/gdp6-eval-edit-ultimate` (playtest-edit stage):** loop until both feel and fun pass. Do not apply the three-round cap, and do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called `/gdp6-eval-edit-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so `/gdp5-playtest-eval-full` can start; that is not a feel or fun pass, and not a release pass. If either check fails, use `/gdp4-more-fun` and named feel or fun fixes, then retry.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent. In each round, both stages run, even if Stage 1's feel or fun verdict is a fail.

The main agent runs the feel and fun eval. Then a new sub-agent that did not do this work must run the same feel and fun eval, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, and `verify-<game>`. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass feel and fun. A pass from only one side is not a pass.

If either check fails and this skill owns the loop (run alone), fix the named feel or fun issues — one juice pass in that round if fun is weak (make it a lot more fun). That fix starts the next round. Playtest again, and both stages run again, with a new sub-agent. When the caller is `/gdp6-eval-edit-ultimate` in the playtest-edit stage, use `/gdp4-more-fun` and named feel or fun fixes, then retry. When the caller is `/gdp5-playtest-eval-full`, do not loop or auto-run `/gdp4-more-fun` here; return the verdict so that caller can fix and re-run the three playtests together.

If the failure is cannot playtest, that is an exit gate: no playable surface can be launched or observed, so you cannot judge. Feel and fun are not a pass. Do not loop it as a feel fail, and do not run the sub-agent stage. Leave the game working if you can. If this skill was run alone in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` called this skill, return that exit to that caller. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed. Do not wait for a human to play. A missing drive path is not cannot playtest. If a playtest is possible, do it. A skip or missing notes is not an exit.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid to reach a moment. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Feel and fun still need a real-time sample, or those judgments are not a pass.

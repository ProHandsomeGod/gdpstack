---
name: gdp2-feel-fun
description: Evaluate feel and fun on a game project from a playtest. Use for /gdp2-feel-fun, a feel or fun-only check, or when the gdpstack project rule or /gdp3-ultimate-check calls this skill after /gdp2-feature-check has finished.
---

# feel and fun

Run this in the game project, not in the gdpstack plugin folder. This skill is the feel and fun eval. The project rule and `/gdp3-ultimate-check` call it after `/gdp2-feature-check` has finished, then `/gdp2-full-check` follows. A user can also run it alone.

Start this eval after `/gdp2-feature-check` has finished this run (a pass, or unfixable), unless the user explicitly asked to run `/gdp2-feel-fun` alone. If `/gdp2-feature-check` was unfixable, say so, and still run this eval; that is not a feature pass. When the caller is the project rule, do not start this skill until `/gdp2-feature-check` has finished, and do not start it if the run already exited for cannot playtest. When the caller is `/gdp3-ultimate-check`, start this skill after `/gdp2-feature-check` has finished, even if it was unfixable or hit a declared cap; do not start it if the run already exited for cannot playtest.

Evaluate continuous feel (visual, response, and the rest) and evaluate fun. Feel and fun have no fixed rubric yet; judge those from the playtest. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests. A compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

## Callers

- **After a task, or when run alone:** loop until both feel and fun pass. Cap this loop at three rounds. Do not start a fourth round. If both have not passed by then, feel and fun are not a pass, and that is not a soft pass. If this ran after a task, return that verdict to the caller so `/gdp2-full-check` can start; do not return to the playbook yet, and do not start `/gdp2-full-check` from this skill. If the loop left the game broken, fix that first so it launches and is playable. If a prior feature pass exists, do not throw that away, and do not treat feel or fun as a pass. If this skill was run alone, leave the game working and report; do not start `/gdp2-full-check`.
- **`/gdp3-ultimate-check`:** loop until both feel and fun pass. Do not apply the three-round cap, and do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called `/gdp3-ultimate-check`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so `/gdp2-full-check` can start; that is not a feel or fun pass, and not a release pass.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent. In each round, both stages run, even if Stage 1's feel or fun verdict is a fail.

The main agent runs the feel and fun eval. Then a new sub-agent that did not do this work must run the same feel and fun eval, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, and `verify-<game>`. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass feel and fun. A pass from only one side is not a pass.

If either check fails and this skill owns the loop (after a task, or run alone), fix the named feel or fun issues — one juice pass in that round if fun is weak (make it a lot more fun). That fix starts the next round. Playtest again, and both stages run again, with a new sub-agent.

If the failure is cannot playtest, that is an exit gate: no playable surface can be launched or observed, so you cannot judge. Feel and fun are not a pass. Do not loop it as a feel fail, and do not run the sub-agent stage. Leave the game working if you can. If this ran after a task in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If `/gdp3-ultimate-check` called this skill, return that exit to that caller. A missing drive path is not cannot playtest. If a playtest is possible, do it. A skip or missing notes is not an exit.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid to reach a moment. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Feel and fun still need a real-time sample, or those judgments are not a pass.

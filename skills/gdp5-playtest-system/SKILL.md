---
name: gdp5-playtest-system
description: Playtest all playable, visible, hearable, and otherwise observable systems in the game project. Use for /gdp5-playtest-system, a systems playtest, or when /gdp5-playtest-eval-full or /gdp6-eval-edit-ultimate calls this skill.
---

# playtest system

Run this in the game project, not in the gdpstack plugin folder. This skill playtests all playable, visible, hearable, and otherwise observable systems. The project rule does not auto-run this as a sibling step after every task; `/gdp5-playtest-eval-full` calls it. `/gdp6-eval-edit-ultimate` also calls it in the playtest-edit stage. A user can also run it alone. This skill playtests whether systems work in play. Systems architecture consistency is `/gdp5-eval-system`.

Use `verify-<game>` as the bind and launch path, the same way the other playtest skills do.

The systems playtest is a playtest pass or fail, not a compile or unit-test green, and not an architecture-only read. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass. Headless is not visual proof. Visible systems need a visible surface. Hearable systems need a surface where audio can be observed.

## Callers

- **When run alone:** playtest all playable, visible, hearable, and otherwise observable systems on the full systems map, not a blast radius. Loop until the systems playtest passes. Cap this loop at three rounds. Do not start a fourth round. If it has not passed by then, name the leftovers. That is unfixable for this run, not a systems playtest pass, and not a soft pass. Leave the game working: it launches and is playable. If the loop left it broken, fix that first. Do not start `/gdp5-playtest-feel-fun` or `/gdp5-playtest-eval-full` from this skill.
- **`/gdp5-playtest-eval-full`:** run one two-stage round on the scope that caller named (systems in the blast radius on the main thread; full map on a direct call or when ultimate uses this skill as part of the full test). Playtest every playable, visible, hearable, and otherwise observable system in that scope. Do not apply this skill's three-round cap, and do not start the other playtest skills. Return the verdict so that caller can collect issues from the simultaneous playtest round and re-run the three together. If cannot playtest, return that exit to that caller.
- **`/gdp6-eval-edit-ultimate` (playtest-edit stage):** this is a full-map systems playtest, not a blast radius, on every playable surface that caller already named. Playtest all playable, visible, hearable, and otherwise observable systems. Loop until the systems playtest passes. Do not apply the three-round cap, and do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called `/gdp6-eval-edit-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so the next skill can start; that is not a systems playtest pass, and not a release pass.

## Scope

Call `/gdp2-view-system-map` to read the current index at `.cursor/gdpstack/systems-map.md`. Understand both the single-file and the split-folder shapes. Start at the index; open only the leaves in this scope. A full-map playtest or a completeness repair may read the whole tree. The systems map must list every system in the project, not a sample. A missing or incomplete systems map is a named fail, not cannot playtest: complete it with the same procedure as `/gdp3-update-system-map`, then continue the playtest.

Playtest every system in this skill's scope that is playable, visible, hearable, or otherwise observable. On a full map, that is every such system. On a blast radius, that is every such system in the radius; systems outside the radius stay untested this run: name them, and do not treat them as passes. Use `verify-<game>` to launch and drive. Re-drive each of those systems that has a proved drive path, and check that it behaves as the map and the game say it should, including that a shared system change would be visible on its users.

A missing drive path is not a silent pass: name that system as unproved. Do not treat an unproved observable system as a pass. A full-map pass may not claim a full unattended pass if any shipped observable system is unproved.

If this playtest also touches feel or fun, those judgments still need a real-time sample, or they are not a pass. This skill is not itself a feel or fun pass.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent.

The main agent runs the systems playtest. Then a new sub-agent that did not do this work must run the same systems playtest, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, `verify-<game>`, and the systems map. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass. A pass from only one side, or a pass that skips an observable system, is not a pass. Only both verdicts together are a pass.

If the systems playtest fails and this skill owns the loop (run alone), fix the named issues. That fix starts the next round. Playtest again, and both stages run again, with a new sub-agent.

If the failure is cannot playtest, that is an exit gate: no playable surface can be launched or observed, so you cannot judge. The systems playtest is not a pass. Do not loop it as a systems fail, and do not run the sub-agent stage. Leave the game working if you can. If this skill was run alone in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` called this skill, return that exit to that caller. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed. Do not wait for a human to play. A missing drive path is not cannot playtest: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. If a playtest is possible, do it. A skip, missing notes, incomplete map, or consistency fail is not an exit. Do not claim an unattended playtest pass when there is no proved drive path.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Feel and fun still need a real-time sample if this skill touches those, or those judgments are not a pass.

---
name: gdp5-playtest-eval-full
description: After feel and fun, recompute the blast radius and check those features, plus feel and fun. Use for /gdp5-playtest-eval-full, or when the gdpstack project rule or /gdp6-eval-edit-ultimate calls this skill after /gdp5-playtest-feel-fun.
---

# playtest eval full

Run this in the game project, not in the gdpstack plugin folder. This skill is the post-juice check. It evals feature, feel, and fun — feel, not only fun. The project rule and `/gdp6-eval-edit-ultimate` call it after `/gdp5-playtest-feel-fun`. A user can also run it alone.

Start this check after `/gdp5-playtest-feel-fun` has finished this run, unless the user explicitly asked to run `/gdp5-playtest-eval-full` alone. If feel and fun did not pass, still run this skill: feel and fun may have changed the game. When the caller is the project rule or `/gdp6-eval-edit-ultimate`, do not start this skill until `/gdp5-playtest-feel-fun` has finished, and do not start it if the run already exited for cannot playtest.

The feature part is a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet; judge those from the playtest. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass.

## Callers

- **After a task, or when run alone:** recompute the blast radius from the original task changes plus the feel and fun edits. Check all in-radius features, plus feel and fun. Loop. Cap this loop at three rounds. Do not start a fourth round. If feature, feel, and fun all pass before or on the last round, that is a full eval pass. If the cap is hit and the features pass but feel or fun does not, return to the already-running pstack playbook if this ran after a task in `/poteto-mode`, and leave the game working: it launches and is playable. That is not a feel or fun pass, and not a full eval pass. If the cap is hit and the features also fail, that is not a pass; leave the game working, and return the same way. Do not stop `/poteto-mode`. Return at the next step; do not restart `/poteto-mode` or the playbook from the first step. If this skill was run alone, report the same verdicts and leave the game working.
- **`/gdp6-eval-edit-ultimate`:** use the whole game flow and the full feature map, not a blast radius, on every playable surface that caller already named. Loop until feature, feel, and fun all pass. Do not apply the three-round cap, and do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called `/gdp6-eval-edit-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict; that is not a pass, and not a release pass.

## Scope

Recompute the radius from the changed scenes, scripts, autoloads, and resources, including edits made during `/gdp5-playtest-feel-fun`, plus the new or changed features themselves. Re-drive every mapped feature in that radius that has a proved drive path. If the change hits a shared primitive (input, the player, a save path, or a scene change), or the radius is uncertain, or the mapped set is small, use the full map instead. Features outside the radius stay untested this run: name them, and do not treat them as passes. Play the game flow on this set, not only isolated probes.

When `/gdp6-eval-edit-ultimate` calls this skill, use the whole game flow and the full map, not a blast radius. Re-drive every mapped feature that has a proved drive path, and check its observable end state.

If this task or the feel and fun edits add or change a feature, write or update that map entry and its observable end state before the feature can pass. If they add or change a system, write or update `.cursor/gdpstack/systems-map.md` before the feature can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes. The inventory, the feature map, and the systems map must all be complete on this check: every reusable object, every feature, and every distinct system, on the relevant radius, or the full map when the full map is required. If any index is missing or incomplete, that is a named fail, not cannot playtest; complete it with the same procedure as `/gdp3-update-inventory`, `/gdp3-update-feature-map`, or `/gdp3-update-system-map`, then continue the gate. The systems map must list every system in the project, including every new one. The inventory must list every reusable object. The feature map must list every feature the project has, with an observable end state. Completeness and consistency are part of this check: one implementation per system, all related users use it, and an edit, add, or remove applies to all users unless the map documents an exception. A missing system, a missing reusable object, a missing feature, a fork, or an object-tied feature is a named fail, not cannot playtest. Completeness of all three indexes is always required. For whether a change reached all users, check the systems this run touched, or every system when the full map is required.

A missing drive path is not a silent pass: name that feature as unproved. Do not treat an unproved feature as a pass. A missing or incomplete inventory, feature map, or systems map is not a silent pass.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent.

The main agent runs the feature, feel, and fun checks on this scope. Then a new sub-agent that did not do this work must run the same checks, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, the blast radius and why it was chosen (or that the full map was required), `verify-<game>`, the systems map, the inventory, and the feature map. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. If a blast radius was used, it must recompute or check the radius; it must not only accept the author's list. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass for an all-pass. A pass from only one side is not a pass.

If this skill owns the loop (after a task, or run alone) and the check has not fully passed, fix the named issues — one juice pass in that round if fun is weak (make it a lot more fun). That fix starts the next round. Playtest again, and both stages run again, with a new sub-agent. Recalculate the radius if the fix changed the game.

## Cannot playtest

Cannot playtest is an exit gate: no playable surface can be launched or observed, so you cannot judge. This check is not a pass. Do not loop it as a feature or feel fail, and do not run the sub-agent stage. Leave the game working if you can. If this ran after a task in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If `/gdp6-eval-edit-ultimate` called this skill, return that exit to that caller. A missing drive path is not cannot playtest: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. If a playtest is possible, do it. A skip or missing notes is not an exit.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature part may use bullet-time when it has to. Feel and fun still need a real-time sample, or those judgments are not a pass.

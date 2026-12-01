---
name: gdp5-playtest-feature
description: Run the feature gate on a game project; the checkable goal plus a blast-radius regression, or the full feature map when asked or required. Use for /gdp5-playtest-feature, a feature-only check, or when /gdp5-playtest-eval-full or /gdp6-eval-edit-ultimate calls this skill.
---

# playtest feature

Run this in the game project, not in the gdpstack plugin folder. This skill is the feature gate. The project rule does not auto-run this after every task; `/gdp5-playtest-eval-full` calls it. `/gdp6-eval-edit-ultimate` also calls it in the playtest-edit stage, then later playtest skills, then `/gdp5-playtest-eval-full` as the full test. A user can also run it alone.

The feature check is a playtest pass or fail, not a compile or unit-test green. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

## Callers

- **When run alone:** use the blast-radius scope below, unless a rule there expands it to the full map. If there is no current task goal, check the features the user named; if they named none, use the full map. Loop until the feature gate passes. Cap this loop at three rounds. Do not start a fourth feature round. If it has not passed by then, name the leftovers. That is unfixable for this run, not a feature pass, and not a soft pass. Unfixable also means something outside the task that cannot be fixed without a scope change: name it, and do not stall the checkable goal. Leave the game working: it launches and is playable. If the loop left it broken, fix that first. Do not start `/gdp5-playtest-feel-fun` or `/gdp5-playtest-eval-full` from this skill.
- **`/gdp5-playtest-eval-full`:** run one two-stage round on the scope that caller named (blast radius on the main thread; full map on a direct call or when ultimate uses this skill as part of the full test). Do not apply this skill's three-round cap, and do not start the other playtest skills. Return the verdict so that caller can collect issues from the simultaneous playtest round and re-run the three together. If cannot playtest, return that exit to that caller.
- **`/gdp6-eval-edit-ultimate` (playtest-edit stage):** use the full map, not a blast radius, on every playable surface that caller already named. Loop until the feature gate passes. Do not apply the three-round cap, and do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called `/gdp6-eval-edit-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so the next skill can start; that is not a feature pass, and not a release pass.

## Scope

For a task, the gate has three parts, and all must pass:

1. The task's checkable feature goal holds on a playable surface. If `verify-<game>` has a mapped observable end state for this feature, use that. If this task adds or changes a feature, write or update that map entry and its observable end state before the feature can pass.
2. A regression pass over the blast radius. Compute the radius from the changed scenes, scripts, autoloads, and resources, plus the new or changed feature itself. Re-drive every mapped feature in that radius that has a proved drive path. If the change hits a shared primitive (input, the player, a save path, or a scene change), or the radius is uncertain, or the mapped set is small, use the full map instead. Features outside the radius stay untested this run: name them, and do not treat them as passes.
3. Feature map completeness for this scope. Call `/gdp2-view-feature-map` to read the current index in `verify-<game>`. Understand both shapes (a single index with entries, or an index plus one file per feature, including typed subfolders). Start at the index; open only the feature files in this scope. A full-map playtest or a completeness repair may read the whole tree. The feature map must list every feature in this scope, with an observable end state. Do not move the map to `.cursor/gdpstack/feature-map/`. If this task adds or changes a feature, write or update that map entry and its observable end state before the feature can pass. If the feature map is missing or incomplete for this scope, that is a named fail, not cannot playtest; complete it with the same procedure as `/gdp3-update-feature-map`, then continue the gate. Do not treat this skill as the systems architecture consistency gate: a missing system, a fork, an object-tied system, or a change that does not apply to all users is `/gdp5-eval-system`. Inventory completeness is `/gdp5-eval-inventory`.

When `/gdp6-eval-edit-ultimate` or `/gdp5-playtest-eval-full` asks for the full map, or when the user asks for a full-map or release check, use the full map, not a blast radius. Re-drive every mapped feature that has a proved drive path, and check its observable end state. Also check feature map completeness for every feature.

A missing drive path is not a silent pass: name that feature as unproved. Do not treat an unproved feature as a pass. A full-map pass may not claim a full unattended pass if any shipped feature is unproved. A missing or incomplete feature map is not a silent pass.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent.

The main agent runs the feature gate. Then a new sub-agent that did not do this work must run the same feature gate, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, the blast radius and why it was chosen (or that the full map was required), `verify-<game>`, and the feature map. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. If a blast radius was used, it must recompute or check the radius; it must not only accept the author's list. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass all three parts of the feature gate. A pass from only one side, or a pass that skips the feature, the regression set, or feature map completeness, is not a pass.

If the feature gate fails and this skill owns the loop (run alone), fix the named feature or regression issues. That fix starts the next feature-gate round. Playtest again, and both stages run again, with a new sub-agent.

If the failure is cannot playtest, that is an exit gate: no playable surface can be launched or observed, so you cannot judge. The feature gate is not a pass. Do not loop it as a feature fail, and do not run the sub-agent stage. Do not start `/gdp5-playtest-feel-fun`. Leave the game working if you can. If this skill was run alone in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` called this skill, return that exit to that caller. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed. Do not wait for a human to play. A missing drive path is not cannot playtest: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. If a playtest is possible, do it. A skip or missing notes is not an exit. Do not claim an unattended playtest pass when there is no proved drive path.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature gate may use bullet-time when it has to.

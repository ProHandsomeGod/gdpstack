---
name: gdp2-feature-check
description: Run the feature gate on a game project; the checkable goal plus a blast-radius regression, or the full feature map when asked or required. Use for /gdp2-feature-check, a feature-only check, or when the gdpstack project rule or /gdp3-ultimate-check calls this skill.
---

# feature check

Run this in the game project, not in the gdpstack plugin folder. This skill is the feature gate. The project rule and `/gdp3-ultimate-check` call it, then the later eval skills. A user can also run it alone.

The feature check is a playtest pass or fail, not a compile or unit-test green. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

## Callers

- **After a task, or when run alone:** use the blast-radius scope below, unless a rule there expands it to the full map. If there is no current task goal, check the features the user named; if they named none, use the full map. Loop until the feature gate passes. Cap this loop at three rounds. Do not start a fourth feature round. If it has not passed by then, name the leftovers. That is unfixable for this run, not a feature pass, and not a soft pass. Unfixable also means something outside the task that cannot be fixed without a scope change: name it, and do not stall the checkable goal. If this ran after a task, return the unfixable verdict to the caller so `/gdp2-feel-fun` can start; do not start `/gdp2-feel-fun` from this skill, and do not return to the playbook yet. If this skill was run alone, leave the game working: it launches and is playable. If the loop left it broken, fix that first. Do not start `/gdp2-feel-fun`.
- **`/gdp3-ultimate-check`:** use the full map, not a blast radius, on every playable surface that caller already named. Loop until the feature gate passes. Do not apply the three-round cap, and do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called `/gdp3-ultimate-check`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so the next skill can start; that is not a feature pass, and not a release pass.

## Scope

For a task, the gate has two parts, and both must pass:

1. The task's checkable feature goal holds on a playable surface. If `verify-<game>` has a mapped observable end state for this feature, use that. If this task adds or changes a feature, write or update that map entry and its observable end state before the feature can pass.
2. A regression pass over the blast radius. Compute the radius from the changed scenes, scripts, autoloads, and resources, plus the new or changed feature itself. Re-drive every mapped feature in that radius that has a proved drive path. If the change hits a shared primitive (input, the player, a save path, or a scene change), or the radius is uncertain, or the mapped set is small, use the full map instead. Features outside the radius stay untested this run: name them, and do not treat them as passes.

When `/gdp3-ultimate-check` calls this skill, or when the user asks for a full-map or release check, use the full map, not a blast radius. Re-drive every mapped feature that has a proved drive path, and check its observable end state.

A missing drive path is not a silent pass: name that feature as unproved. Do not treat an unproved feature as a pass. A full-map pass may not claim a full unattended pass if any shipped feature is unproved.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent.

The main agent runs the feature gate. Then a new sub-agent that did not do this work must run the same feature gate, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, the blast radius and why it was chosen (or that the full map was required), and `verify-<game>`. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. If a blast radius was used, it must recompute or check the radius; it must not only accept the author's list. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass both parts of the feature gate. A pass from only one side, or a pass that skips the feature or the regression set, is not a pass.

If the feature gate fails and this skill owns the loop (after a task, or run alone), fix the named feature or regression issues. That fix starts the next feature-gate round. Playtest again, and both stages run again, with a new sub-agent.

If the failure is cannot playtest, that is an exit gate: no playable surface can be launched or observed, so you cannot judge. The feature gate is not a pass. Do not loop it as a feature fail, and do not run the sub-agent stage. Do not start `/gdp2-feel-fun`. Leave the game working if you can. If this ran after a task in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If `/gdp3-ultimate-check` called this skill, return that exit to that caller. A missing drive path is not cannot playtest: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. If a playtest is possible, do it. A skip or missing notes is not an exit. Do not claim an unattended playtest pass when there is no proved drive path.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature gate may use bullet-time when it has to.

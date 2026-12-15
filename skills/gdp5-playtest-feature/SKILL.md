---
name: gdp5-playtest-feature
description: Run the feature gate on a game project; the checkable goal plus a blast-radius regression, or the full feature map when asked or required. Use for /gdp5-playtest-feature, a feature-only check, or when the main-thread playtest set, /gdp6-evalp-medium, /gdp6-evalp-full, or /gdp6-evalp-ultimate calls this skill.
---

# playtest feature

Run this in the game project, not in the gdpstack plugin folder. This skill is the feature gate. Containing flows include this in the shared playtest set when main-thread effort is light or medium, on the blast radius. `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` also call it. Follow `docs/for-agent/settings.md`. A user can also run it alone.

The feature check is a playtest pass or fail, not a compile or unit-test green. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Playtest loop [number]`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Spawn `playtester` as the owning eval-and-fix subagent, including headless. Do not fix named issues on main.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. When this skill is inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay.

- **When run alone.** Use the full map / full project unless the user declared a scope. A declared scope wins. This skill owns the outer eval-and-fix loop until the feature gate passes, or until unfixable, cannot playtest, or a declared cap. Leave the game working: it launches and is playable. If the loop left it broken, spawn an owning eval-and-fix subagent to fix that first. Do not start `/gdp5-evalp-feel-fun` or `/gdp6-evalp-full` from this skill.
- **Main thread at light effort, or `/gdp6-evalp-light`.** Part of the shared headless-only playtest set on the blast radius when `/game-dev-mode` called it, or full map on a direct `/gdp6-evalp-light` call. Follow the headless loop in `docs/for-agent/verify-playtest.md`. Return the verdict so the caller can collect issues and re-run the set together.
- **Main thread at medium effort, or `/gdp6-evalp-medium`.** Part of the shared playtest set (feature, system, perf, and logic; plus feel-fun only if that setting is true). Scope is the blast radius (same expansion rules as in scope below) when `/game-dev-mode` at medium called this set after a task; full map on a direct `/gdp6-evalp-medium` call. Follow the shared play in `docs/for-agent/verify-playtest.md`. Return the verdict so the caller can collect issues and re-run the set together. That caller owns the loop and go-on.
- **`/gdp6-evalp-full`.** Run one round on the scope that caller named (full map on a direct call; blast radius when `/game-dev-mode` at full calls it; full map or blast radius when ultimate uses this skill as part of the full test, matching that caller). Shared play when this is the one playtest set. Do not start the other playtest skills. Return the verdict so that caller can collect issues and re-run the playtest group together. If cannot playtest, return that exit to that caller.
- **`/gdp6-evalp-ultimate` (playtest-edit stage).** Use the scope that caller named (full map on a distinct ultimate call; blast radius when `/game-dev-mode` at ultimate called `/gdp6-evalp-ultimate`), on every playable surface that caller already named. Loop until the feature gate passes. Do not finish the outer wrap-up from this section; return the verdict to `/gdp6-evalp-ultimate`. If the user declared a cap when they called `/gdp6-evalp-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so the next skill can start; that is not a feature pass, and not a release pass.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

For a task, the gate has three parts, and all must pass:

1. The task's checkable feature goal holds on a playable surface. If `verify-<game>` has a mapped observable end state for this feature, use that. If this task adds or changes a feature, write or update that map entry and its observable end state before the feature can pass.
2. A regression pass over the blast radius. Compute the radius from the changed scenes, scripts, autoloads, and resources, plus the new or changed feature itself. Re-drive every mapped feature in that radius that has a proved drive path. If the change hits input, the player, a save path, or a scene change, use the full map instead. If the radius is uncertain, or the mapped set is small, use the full map instead. Features outside the radius stay untested this run: name them, and do not treat them as passes.
3. Feature map completeness for this scope. Call `/gdp2-view-feature-map` to read the current index in `verify-<game>`. Understand both shapes. Start at the index; open only the path you need in this scope (mid-indexes in that folder, then feature files in `leaves/`). A full-map playtest or a completeness repair may read the whole tree including `leaves/`. Layout is in `docs/for-agent/map-storage.md`. The feature map must list every feature in this scope, with an observable end state. Do not move the map to `.cursor/gdpstack/feature-map/`. If this task adds or changes a feature, write or update that map entry and its observable end state before the feature can pass. If the feature map is missing or incomplete for this scope, that is a named fail, not cannot playtest; complete it with the same procedure as `/gdp3-update-feature-map`, then continue the gate. Do not treat this skill as the systems architecture consistency gate: a missing system, a fork, an object-tied system, or a change that does not apply to all users is `/gdp5-eval-system`. Inventory completeness is `/gdp5-eval-inventory`.

When `/gdp6-evalp-ultimate`, `/gdp6-evalp-full`, or a direct `/gdp6-evalp-medium` call asks for the full map, or when the user asks for a full-map or release check, use the full map, not a blast radius. Re-drive every mapped feature that has a proved drive path, and check its observable end state. Also check feature map completeness for every feature.

A missing drive path is not a silent pass: name that feature as unproved. Do not treat an unproved feature as a pass. A full-map pass may not claim a full unattended pass if any shipped feature is unproved. A missing or incomplete feature map is not a silent pass.

## each round: two stages

Spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent for the feature gate. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the control chain, the call, and how verdicts combine. Do not restate those rules or the agent's rules. The feature gate's three parts stay in this skill; both verdicts must pass all three.

If the feature gate fails and this skill owns the loop (run alone), the owning subagent edits the named feature or regression issues. After that subagent finishes, spawn a new `playtester`. The loop ends on a direct pass with no fix. After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names which playtest the table belongs to. Recompute blast radius after every edit when the caller is blast-radius scoped. After that subagent finishes, spawn a new `playtester`. The loop ends on a direct pass with no fix.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. The feature gate is not a pass. Do not loop it as a feature fail. Do not start `/gdp5-evalp-feel-fun`. Leave the game working if you can. If this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook. Return to it with that result, at the next step. If `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, return that exit to that caller. Do not claim an unattended playtest pass when there is no proved drive path.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature gate may use bullet-time when it has to.

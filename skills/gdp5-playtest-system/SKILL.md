---
name: gdp5-playtest-system
description: Playtest all playable, visible, hearable, and otherwise observable systems in the game project. Use for /gdp5-playtest-system, a systems playtest, or when the main-thread playtest set, /gdp6-evalp-medium, /gdp6-evalp-full, or /gdp6-evalp-ultimate calls this skill.
---

# playtest system

Run this in the game project, not in the gdpstack plugin folder. This skill playtests all playable, visible, hearable, and otherwise observable systems. Containing flows include this in the shared playtest set when main-thread effort is light or medium, on the blast radius. `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` also call it. Follow `docs/for-agent/settings.md`. A user can also run it alone. This skill playtests whether systems work in play. Systems architecture consistency is `/gdp5-eval-system`.

Use `verify-<game>` as the bind and launch path, the same way the other playtest skills do.

The systems playtest is a playtest pass or fail, not a compile or unit-test green, and not an architecture-only read. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass. Headless is not visual proof. Visible systems need a visible surface. Hearable systems need a surface where audio can be observed.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Playtest loop [number]`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Spawn `playtester` as the owning eval-and-fix subagent, including headless. Do not fix named issues on main.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. When this skill is inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay.

- **When run alone.** Playtest all playable, visible, hearable, and otherwise observable systems on the full systems map unless the user declared a scope. A declared scope wins. This skill owns the outer eval-and-fix loop until the systems playtest passes, or until unfixable, cannot playtest, or a declared cap. Leave the game working: it launches and is playable. If the loop left it broken, spawn an owning eval-and-fix subagent to fix that first. Do not start `/gdp5-evalp-feel-fun` or `/gdp6-evalp-full` from this skill.
- **Main thread at light effort, or `/gdp6-evalp-light`.** Part of the shared headless-only playtest set on the blast radius when `/game-dev-mode` called it, or full map on a direct `/gdp6-evalp-light` call. Follow the headless loop in `docs/for-agent/verify-playtest.md`. Return the verdict so the caller can collect issues and re-run the set together.
- **Main thread at medium effort, or `/gdp6-evalp-medium`.** Part of the shared playtest set (feature, system, perf, and logic; plus feel-fun only if that setting is true). Scope is systems in the blast radius (same expansion rules as `/gdp5-playtest-feature`) when `/game-dev-mode` at medium called this set after a task; full map on a direct `/gdp6-evalp-medium` call. Follow the shared play in `docs/for-agent/verify-playtest.md`. Return the verdict so the caller can collect issues and re-run the set together. That caller owns the loop and go-on.
- **`/gdp6-evalp-full`.** Run one round on the scope that caller named (full map on a direct call; blast radius when `/game-dev-mode` at full calls it; full map or blast radius when ultimate uses this skill as part of the full test, matching that caller). Playtest every playable, visible, hearable, and otherwise observable system in that scope. Shared play when this is the one playtest set. Do not start the other playtest skills. Return the verdict so that caller can collect issues and re-run the playtest group together. If cannot playtest, return that exit to that caller.
- **`/gdp6-evalp-ultimate` (playtest-edit stage).** Use the scope that caller named (full map on a distinct ultimate call; blast radius when `/game-dev-mode` at ultimate called `/gdp6-evalp-ultimate`), on every playable surface that caller already named. Playtest all playable, visible, hearable, and otherwise observable systems. Loop until the systems playtest passes. Do not finish the outer wrap-up from this section; return the verdict to `/gdp6-evalp-ultimate`. If the user declared a cap when they called `/gdp6-evalp-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so the next skill can start; that is not a systems playtest pass, and not a release pass.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Call `/gdp2-view-system-map` to read the current index at `.cursor/gdpstack/systems-map/systems-map.md`. Understand both the single-file and the type-tree shapes. Start at the index; open only the path you need in this scope (mid-indexes in that folder, then leaves in `leaves/`). A full-map playtest or a completeness repair may read the whole tree including `leaves/`. Layout is in `docs/for-agent/map-storage.md`. The systems map must list every system in the project, not a sample. A missing or incomplete systems map is a named fail, not cannot playtest: complete it with the same procedure as `/gdp3-update-system-map`, then continue the playtest.

Playtest every system in this skill's scope that is playable, visible, hearable, or otherwise observable. On a full map, that is every such system. On a blast radius, that is every such system in the radius. Systems outside the radius stay untested this run: name them, and do not treat them as passes. Use `verify-<game>` to launch and drive. Re-drive each of those systems that has a proved drive path. Check that it behaves as the map and the game say it should, including that a shared system change would be visible on its users.

A missing drive path is not a silent pass: name that system as unproved. Do not treat an unproved observable system as a pass. A full-map pass may not claim a full unattended pass if any shipped observable system is unproved.

If this playtest also touches feel or fun, those judgments still need a real-time sample, or they are not a pass. This skill is not itself a feel or fun pass.

## each round: two stages

Spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent for the systems playtest. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the control chain, the call, and how verdicts combine. Do not restate those rules or the agent's rules. Skipping an observable system is still not a pass.

If the systems playtest fails and this skill owns the loop (run alone), the owning subagent edits the named issues. After that subagent finishes, spawn a new owning subagent. The loop ends on a direct pass with no fix. After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names which playtest the table belongs to. Recompute blast radius after every edit when the caller is blast-radius scoped. After that subagent finishes, spawn a new `playtester`. The loop ends on a direct pass with no fix.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. The systems playtest is not a pass. Do not loop it as a systems fail. Leave the game working if you can. If this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook. Return to it with that result, at the next step. If `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, return that exit to that caller. Do not claim an unattended playtest pass when there is no proved drive path.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Feel and fun still need a real-time sample if this skill touches those, or those judgments are not a pass.

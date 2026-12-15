---
name: gdp5-playtest-perf
description: Playtest frame time, hitches, and load spikes on a real renderer. Use for /gdp5-playtest-perf, a performance-only check, or when the main-thread playtest set, /gdp6-evalp-medium, /gdp6-evalp-full, or /gdp6-evalp-ultimate calls this skill.
---

# playtest perf

Run this in the game project, not in the gdpstack plugin folder. This skill measures frame time, hitches, and load spikes. Containing flows include this in the shared playtest set when main-thread effort is medium, on the blast radius. Light skips perf. `/gdp6-evalp-medium` and `/gdp6-evalp-full` call it in the same playtest round as `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-logic`, and `/gdp5-evalp-feel-fun` when that skill is in the set. `/gdp6-evalp-ultimate` also calls it as its own playtest-edit section immediately before the final `/gdp6-evalp-full`, and again through that full test. Follow `docs/for-agent/settings.md`. A user can also run it alone.

It needs a real renderer and real time. Headless is not proof. Perf is one windowed run only (driver or real-time), not the three-step control chain. Bullet-time is not a valid measurement. You may not skip this, and you may not pass with no evidence. A compile, an editor play click, a unit-test green, and a logic or assertion pass are not a pass. Inconclusive is not a pass.

Do not invent a hard fps cap. Fail on unplayable hitches or sustained drops, or against a project budget if one is declared.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Playtest loop [number]`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Spawn `playtester` as the owning eval-and-fix subagent, including headless. Do not fix named issues on main.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. When this skill is inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay.

- **When run alone.** Measure on the full map unless the user declared a scope. A declared scope wins. This skill owns the outer eval-and-fix loop until the perf gate passes, or until unfixable, cannot playtest, or a declared cap. Leave the game working: it launches and is playable. If the loop left it broken, spawn an owning eval-and-fix subagent to fix that first. Do not start `/gdp6-evalp-full` from this skill.
- **Main thread at light effort, or `/gdp6-evalp-light`.** Skip this skill. Perf has no headless run.
- **Main thread at medium effort, or `/gdp6-evalp-medium`.** Part of the shared playtest set (feature, system, perf, and logic; plus feel-fun only if that setting is true). Scope is the blast radius when `/game-dev-mode` at medium called this set after a task; full map on a direct `/gdp6-evalp-medium` call. Follow the shared play in `docs/for-agent/verify-playtest.md`. Return the verdict so the caller can collect issues and re-run the set together. That caller owns the loop and go-on.
- **`/gdp6-evalp-full`.** Run one round on the scope that caller named (full map on a direct call; blast radius when `/game-dev-mode` at full calls it; full map or blast radius when ultimate uses this skill as part of the full test, matching that caller). Shared play when this is the one playtest set. Do not start the other playtest skills. Return the verdict so that caller can collect issues and re-run the playtest group together. If cannot playtest, return that exit to that caller.
- **`/gdp6-evalp-ultimate` (playtest-edit stage).** Use the full map, not a blast radius, on every playable surface that caller already named. Loop until the perf gate passes. Do not finish the outer wrap-up from this section; return the verdict to `/gdp6-evalp-ultimate`. If the user declared a cap when they called `/gdp6-evalp-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so `/gdp6-evalp-full` can start; that is not a perf pass, and not a release pass.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Use `verify-<game>` to launch a real renderer and drive. On a full map, measure the playable surfaces in that map. On a blast radius, measure the surfaces in the radius; surfaces outside the radius stay untested this run: name them, and do not treat them as passes.

Measure frame time, hitches, and load spikes in real time. Capture an in-engine timing log on the same run; do not invent a logger API. Evidence is the testing notes plus that log, not a video. The log is the instrument; the notes say what was going on when a hitch or spike showed up. If the project declares a budget, use that budget. If it does not, do not invent a numeric cap. Fail only on unplayable hitches or sustained drops. A short spike that stays playable is not a fail against an undeclared budget.

## each round: two stages

The calling skill measures: play and write notes first, and capture an in-engine timing log (no video). Then eval from the notes and the log. Then spawn `Task` with `subagent_type: "playtester"`, unless this is a shared set and `playtester` was already spawned for the set. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the control chain, the call, and how verdicts combine. Do not restate those rules or the agent's rules. Frame time, hitches, and load spikes still need a real renderer and real time.

If the perf gate fails and this skill owns the loop (run alone), the owning subagent edits the named issues. After that subagent finishes, spawn a new owning subagent. The loop ends on a direct pass with no fix. After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names which playtest the table belongs to. Recompute blast radius after every edit when the caller is blast-radius scoped. Measure again, and both stages run again, with a new `playtester`. When the caller is `/game-dev-mode`, `/gdp6-evalp-medium`, or `/gdp6-evalp-full`, do not loop here; return the verdict so that caller can run the eval-and-fix loop and re-run the playtest group together.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. For this skill, no playable surface with a real renderer can be launched or observed, so you cannot judge. The perf gate is not a pass. Do not loop it as a perf fail. Leave the game working if you can. If this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook. Return to it with that result, at the next step. If `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, return that exit to that caller.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid to reach a moment. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Do not take perf measurements under bullet-time. Restore normal time first, or those measurements are not a pass.

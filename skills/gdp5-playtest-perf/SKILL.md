---
name: gdp5-playtest-perf
description: Playtest frame time, hitches, and load spikes on a real renderer. Use for /gdp5-playtest-perf, a performance-only check, or when the main-thread playtest set or /gdp5-playtest-eval-full calls this skill.
---

# playtest perf

Run this in the game project, not in the gdpstack plugin folder. This skill measures frame time, hitches, and load spikes. The project rule runs this as part of the main-thread playtest set (all `/gdp5-playtest-*` except `/gdp5-playtest-eval-full`), together, on the blast radius. `/gdp5-playtest-eval-full` calls it in the same playtest round as `/gdp5-playtest-feature`, `/gdp5-playtest-system`, and `/gdp5-playtest-feel-fun`. `/gdp6-eval-edit-ultimate` includes it only through that final full test, not as its own section. A user can also run it alone.

It needs a real renderer and real time. Headless is not proof. Bullet-time is not a valid measurement. You may not skip this, and you may not pass with no evidence. A compile, an editor play click, a unit-test green, and a logic or assertion pass are not a pass. Inconclusive is not a pass.

Do not invent a hard fps cap. Fail on unplayable hitches or sustained drops, or against a project budget if one is declared.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. When this skill is inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay.

- **When run alone.** Measure on the full map, not a blast radius. This skill owns the loop: loop until the perf gate passes, or until unfixable, cannot playtest, or a declared cap. Leave the game working: it launches and is playable. If the loop left it broken, fix that first. Do not start `/gdp5-playtest-eval-full` from this skill.
- **Main thread (the project `.mdc`, after a `/poteto-mode` task).** Part of the shared playtest set (feature, system, feel-fun, and perf), on the blast radius. Follow the shared play in `docs/for-agent/verify-playtest.md`. Return the verdict so the project rule can collect issues and re-run the set together. The project rule owns the loop and go-on.
- **`/gdp5-playtest-eval-full`.** Run one round on the scope that caller named (full map on a direct call or when ultimate uses this skill as part of the full test). Shared play when this is the simultaneous playtest group. Do not start the other playtest skills. Return the verdict so that caller can collect issues and re-run the playtest group together. If cannot playtest, return that exit to that caller.

## scope

Use `verify-<game>` to launch a real renderer and drive. On a full map, measure the playable surfaces in that map. On a blast radius, measure the surfaces in the radius; surfaces outside the radius stay untested this run: name them, and do not treat them as passes.

Measure frame time, hitches, and load spikes in real time. Capture an in-engine timing log on the same run; do not invent a logger API. Evidence is the testing notes plus that log, not a video. The log is the instrument; the notes say what was going on when a hitch or spike showed up. If the project declares a budget, use that budget. If it does not, do not invent a numeric cap; fail only on unplayable hitches or sustained drops. A short spike that stays playable is not a fail against an undeclared budget.

## each round: two stages

The main agent measures: play and write notes first, and capture an in-engine timing log (no video). Then eval from the notes and the log. Then spawn `Task` with `subagent_type: "playtester"`, unless this is a shared set and `playtester` was already spawned for the set. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the call, and how verdicts combine. Do not restate those rules or the agent's rules. Frame time, hitches, and load spikes still need a real renderer and real time.

If the perf gate fails and this skill owns the loop (run alone), fix the named issues. That fix starts the next round. Measure again, and both stages run again, with a new `playtester`. When the caller is the project rule or `/gdp5-playtest-eval-full`, do not loop here; return the verdict so that caller can fix and re-run the playtest group together.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. For this skill, no playable surface with a real renderer can be launched or observed, so you cannot judge. The perf gate is not a pass. Do not loop it as a perf fail. Leave the game working if you can. If this skill was run alone in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step. If the project rule or `/gdp5-playtest-eval-full` called this skill, return that exit to that caller.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid to reach a moment. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Do not take perf measurements under bullet-time. Restore normal time first, or those measurements are not a pass.

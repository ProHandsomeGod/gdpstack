---
name: gdp6-evalp-medium
description: Run all playtests at the same time in a game project; feature, system, perf, and logic, plus feel-fun only when that setting is true. Use for /gdp6-evalp-medium, or when the main thread at medium effort runs this set. No inventory or systems eval.
---

# evalp medium

Run this in the game project, not in the gdpstack plugin folder. This skill runs the playtest skills together, like `/gdp6-evalp-full` but only the playtests: no `/gdp5-eval-inventory`, no `/gdp5-eval-system`. A user can also run it alone. `/game-dev-mode` at medium effort uses this set after a task.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Fixes spawn `worker`. The calling skill runs author play and scan evals. Fresh play goes to `playtester`.

## headings

Write these headings before each state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Playtest [what]`
- `# Final todo & conclusion`

`# Playtest set` is the stage this skill already has: feature, system, perf, and logic, plus feel-fun when that setting is true. Skip `# Playtest feel & fun` when feel-fun is false. When `# Comment sicko` runs, place it after the eval and playtest work, and before the final check.

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then write the `# Todo` list.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet. Judge those from the playtest. Perf measures frame time, hitches, and load spikes on a real renderer; follow `/gdp5-playtest-perf`. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof, and is not perf proof.

## callers and scope

- **Direct call (the user invokes this skill).** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at medium effort (after the outer task).** **Blast radius**, with the existing expansion rules: recompute the radius from the original task changes plus edits made during this hook. If the change hits input, the player, a save path, or a scene change, or the radius is uncertain, or the mapped set is small, use the full map instead. Items outside the radius stay untested this run: name them, and do not treat them as passes.

Tell each called skill which scope to use.

## the set

Scan-only prep may run in parallel. Before the shared live play, take the `playtest-busy.md` gate in `docs/for-agent/verify-playtest.md` once for that play, then release it when the play finishes.

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` together on this skill's scope, and `/gdp5-playtest-feel-fun` only if the feel-fun setting is true. Use the same round, not a sequential "feature must pass before system starts" order. The code-logic eval in `/gdp5-evalp-logic` still runs as part of that skill, then the logic playtest evals from the shared play. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, the `playtester` call, caps, checkpoints, and how verdicts combine. Do not restate those rules or the agent's rules. Do not let a called skill start the next playtest skill. Inconclusive is not a pass. Headless is not visual or perf proof.

Collect named issues from the set. Spawn `worker` to fix them. Do not fix named issues in-thread. Then re-run the set together. After a feel-fun fail, and only if feel-fun is in the set, spawn `worker` to run `/gdp4-more-fun`, then re-run the set. The set passes only when every skill in the set passes. After a fix that edited the game or the maps, output `/gdp2-what-happened`.

If this task or a fix adds or changes a feature, spawn `worker` to write or update that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed. Scoped checks start at the index and open only the path they need.

After edits in this loop, when the final tree is settled, call `/gdp2-what-happened` and spawn `worker` to patch only the touched map entries and their index path; follow `docs/for-agent/map-storage.md`. A full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout.

## comment sicko

If this skill is the one the user invoked, or the gdp6 hook `/game-dev-mode` called, and pstack is available, under `# Comment sicko` call `/no-comments` after the eval and playtest work, and before the final check. If pstack is missing, skip. If another gdp6 skill called this skill, skip (the outer skill runs it).

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call. Loop until the set passes, or until unfixable, cannot playtest, or that declared cap. "Tried three times" is not unfixable. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. Caps are in `docs/for-agent/verify-playtest.md`.

**A full pass of this set** is only when every skill in the set passed.

**Go on** (if this skill was run alone: report the verdicts and leave the game working; if `/game-dev-mode` called this set: finish the outer gdpstack wrap-up; do not restart `/poteto-mode` or the playbook from the first step) only if:

- `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or
- cannot playtest happened in a playtest stage.

A full pass of this set also needs perf, logic, and feel-fun when that skill is in the set. If those have not passed but feature and system playtest have, go on as not a full pass only when the exit is unfixable or a declared cap. If cannot playtest happens in a playtest stage, go on as cannot playtest, not as a pass. Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

A failed or unfixable section is not a pass. If a loop left the game broken, spawn `worker` to fix that first so it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Leave the game working if you can. Go on as cannot playtest, not as a pass, as the go-on rules above say. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time.

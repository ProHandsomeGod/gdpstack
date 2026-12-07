---
name: gdp6-evalp-full
description: Eval and playtest everything in a game project; every current gdp5 eval and playtest, with feel-fun only when that setting is true. Use for /gdp6-evalp-full, when the main thread at full effort runs this after a task, or when /gdp6-evalp-ultimate runs the final full test.
---

# evalp full

Run this in the game project, not in the gdpstack plugin folder. This skill playtests and evals everything. Every current gdp5 eval and playtest skill is included here, and every future gdp5 eval and playtest will be included when added, except `/gdp5-playtest-feel-fun` is included only when the feel-fun setting is true. `/game-dev-mode` calls this after the outer task when main-thread effort is full. `/gdp6-evalp-ultimate` calls it as the final full test. A user can also run it alone.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Fixes spawn `worker`. The calling skill runs author play and scan evals. Fresh play goes to `playtester`.

## headings

Write these headings before each state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]`
- `# Playtest [what]`
- `# Final todo & conclusion`

When `# Comment sicko` runs, place it after the eval and playtest work, and before the final check.

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then write the `# Todo` list.

Scan-only evals and playtest reviewers may run in parallel. Before driving the game, follow the `playtest-busy.md` gate in `docs/for-agent/verify-playtest.md`. Shared-play rules still apply when the set uses one shared play.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet. Judge those from the playtest. Perf measures frame time, hitches, and load spikes on a real renderer; follow `/gdp5-playtest-perf`. The inventory and systems evals are architecture evals, not playtests. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof, and is not perf proof.

## callers and scope

- **Direct call (the user invokes this skill).** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at full effort (after the outer task).** **Full map**, same as a direct call.
- **`/gdp6-evalp-ultimate` (final full test).** **Full map**, same as a direct call, on every playable surface that caller already named. After a fix, do not shrink the set to a blast radius.

Tell each called skill which scope to use.

## flow

Run these two phases, in this order. When a new gdp5 eval or playtest is added, include it in the matching phase: evals in the eval phase, playtests in the simultaneous playtest loop. Include `/gdp5-playtest-feel-fun` and `/gdp4-more-fun` only when the feel-fun setting is true.

### 1. eval inventory, then systems (sequential loop)

Cannot playtest does not apply in the eval stage. An incomplete inventory, feature map, or systems map is a named fail, not cannot playtest: spawn `worker` to complete it with the same procedure as `/gdp3-update-inventory`, `/gdp3-update-feature-map`, or `/gdp3-update-system-map`, then continue the eval.

1. Call `/gdp5-eval-inventory` first, on this skill's scope. Follow that skill. If it says something should be revamped or otherwise fails, spawn `worker` to fix the named issues, including running `/gdp4-revamp-inventory` when that is the remedy, then re-eval that section. Loop until the inventory eval passes, or until unfixable or a declared cap. Do not fix named issues in-thread.
2. Then call `/gdp5-eval-system`, on this skill's scope. Follow that skill. If it says something should be revamped or otherwise fails, spawn `worker` to fix the named issues, including running `/gdp4-revamp-system` when that is the remedy, then re-eval that section. Loop until the systems eval passes, or until unfixable or a declared cap. Start the systems eval even if the inventory eval did not pass; that is not an inventory pass, and not a full eval pass.

After a fix that edited the game or the maps, output `/gdp2-what-happened`.

### 2. playtest feature, system, feel fun, perf, and logic at the same time (simultaneous loop)

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` together on this skill's scope, and `/gdp5-playtest-feel-fun` only if the feel-fun setting is true. Use the same round, not a sequential "feature must pass before system starts" order. The code-logic eval in `/gdp5-evalp-logic` still runs as part of that skill, then the logic playtest evals from the shared play. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, the `playtester` call, caps, and how verdicts combine. Do not restate those rules or the agent's rules. Do not let a called skill start the next playtest skill. Inconclusive is not a pass. Headless is not visual or perf proof.

Collect named issues from the set. Spawn `worker` to fix them. Do not fix named issues in-thread. Then re-run the set together. After a feel-fun fail, and only if feel-fun is in the set, spawn `worker` to run `/gdp4-more-fun`, then re-run the set. The playtest phase passes only when every skill in the set passes. After a fix that edited the game or the maps, output `/gdp2-what-happened`.

If this task or a fix adds or changes a feature, spawn `worker` to write or update that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed. Scoped checks start at the index and open only the path they need.

## comment sicko

If this skill is the one the user invoked, or the gdp6 hook `/game-dev-mode` called, and pstack is available, under `# Comment sicko` call `/no-comments` after the eval and playtest work, and before the final check. If pstack is missing, skip. If another gdp6 skill called this skill (for example `/gdp6-evalp-ultimate`), skip (the outer skill runs it).

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call, or if `/gdp6-evalp-ultimate` called this skill and owns a declared cap. Loop until the gates pass, or until unfixable, cannot playtest, or that declared cap. "Tried three times" is not unfixable. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. Caps are in `docs/for-agent/verify-playtest.md`.

**A full eval pass** is only when `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, `/gdp5-playtest-feature`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` all passed, and `/gdp5-playtest-feel-fun` also passed when it is in the set (and any future gdp5 eval or playtest this skill includes also passed).

**Go on** (if this skill was run alone or by the project rule: report the verdicts and leave the game working, and if `/game-dev-mode` called this skill also finish the outer gdpstack wrap-up; if `/gdp6-evalp-ultimate` called this skill: return the verdict to that caller, and do not finish the outer wrap-up from here) only if:

- `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or
- cannot playtest happened in a playtest stage.

Feel-fun, when it is in the set, perf, and logic are part of the simultaneous playtest loop, and a full eval pass must include them. If they have not passed but inventory, system, and feature eval and playtest have, go on as not a full pass only when the exit is unfixable or a declared cap. If cannot playtest happens in a playtest stage, go on as cannot playtest, not as a pass. Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

A failed or unfixable section is not a pass. If a loop left the game broken, spawn `worker` to fix that first so it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Leave the game working if you can. Go on as cannot playtest, not as a pass, as the go-on rules above say. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time.

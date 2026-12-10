---
name: gdp6-evalp-medium
description: Run a medium eval and playtest batch on a game project; all scan evals together, then playtests with driver and real-time when headless cannot help, then code eval last. Use for /gdp6-evalp-medium, or when the main thread at medium effort runs this set.
---

# evalp medium

Run this in the game project, not in the gdpstack plugin folder. This skill runs scan evals, then the playtest skills together, then code eval last. A user can also run it alone. `/game-dev-mode` at medium effort uses this set after a task.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Fixes spawn `worker`. Scan evals stay on the calling thread. Fresh play goes to `playtester`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval inventory & system`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code`
- `# Final todo & conclusion`

`# Playtest set` is the stage this skill already has: feature, system, visual, perf, and logic, plus feel-fun when that setting is true. Skip `# Playtest feel & fun` when feel-fun is false. When `# Comment sicko` runs, place it after `# Eval code`, and before the final check.

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet. Judge those from the playtest. Perf measures frame time, hitches, and load spikes on a real renderer; follow `/gdp5-playtest-perf`. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof, and is not perf proof. Use the control chain in `docs/for-agent/verify-playtest.md`: headless, then driver, then real-time when available. Use driver and real-time when headless cannot help that playtest, so feel-fun, perf, and visual do run.

## callers and scope

- **Direct call (the user invokes this skill).** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at medium effort (after the outer task).** **Blast radius**, with the existing expansion rules. Recompute the radius after every edit, including edits inside eval and playtest loops. If the change hits input, the player, a save path, or a scene change, or the radius is uncertain, or the mapped set is small, use the full map instead. Items outside the radius stay untested this run: name them, and do not treat them as passes.

Tell each called skill which scope to use.

## flow

### 1. eval inventory and system together

On the calling thread, run `/gdp5-eval-inventory` and `/gdp5-eval-system` as one first-scan batch on this skill's scope. Scan evals stay on the calling thread. Do not spawn a playtester for these. Cannot playtest does not apply in the eval stage. An incomplete map is a named fail: spawn `worker` to complete it with the same procedure as `/gdp3-update-*`, then continue.

If an eval says something should be revamped or otherwise fails, spawn `worker` to fix the named issues, including running `/gdp4-revamp-inventory` or `/gdp4-revamp-system` when that is the remedy, then re-eval that section. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks. This gdp6 caller owns the eval-then-revamp-then-eval loop. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

### 2. the playtest set

Before this playtest stage, run a code optimization pass on this skill's scope. Name only likely performance costs in the code. It is not a perf pass, and it does not replace `/gdp5-playtest-perf` or `/gdp5-eval-code`.

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-visual`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` together on this skill's scope, and `/gdp5-evalp-feel-fun` only if the feel-fun setting is true. Use the same round, not a sequential "feature must pass before system starts" order. Before the shared play, run the eval stages that do not need play together. Those stages are the code-logic eval in `/gdp5-evalp-logic`, and the desk review in `/gdp5-evalp-feel-fun` when feel-fun is in the set. After the shared play, judge every metric in the set in one eval pass. The logic playtest then evals from the shared play. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, the control chain, the `playtester` call, caps, checkpoints, and how verdicts combine. Do not restate those rules or the agent's rules. Do not let a called skill start the next playtest skill. Inconclusive is not a pass.

Collect named issues from the set. Spawn `worker` to fix them. Do not fix named issues in-thread. Then re-run the set together. After a feel-fun fail, and only if feel-fun is in the set, spawn `worker` to run `/gdp4-more-fun`, then re-run the set. The set passes only when every skill in the set passes. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which playtest the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

If this task or a fix adds or changes a feature, spawn `worker` to write or update that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed. Scoped checks start at the index and open only the path they need.

After edits in this loop, when the final tree is settled, call `/gdp2-what-happened` and spawn `worker` to patch only the touched map entries and their index path; follow `docs/for-agent/map-storage.md`. A full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout.

### 3. code eval last

Under `# Eval code`, call `/gdp5-eval-code` on this skill's scope. Follow that skill. On fail, spawn `worker` to fix named issues and retry. Loop until it passes, or until unfixable or a declared cap.

## comment sicko

If this skill is the one the user invoked, or the gdp6 hook `/game-dev-mode` called, and pstack is available, under `# Comment sicko` call `/no-comments` after `# Eval code`, and before the final check. If pstack is missing, skip. If another gdp6 skill called this skill, skip (the outer skill runs it).

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call. Loop until the set passes, or until unfixable, cannot playtest, or that declared cap. "Tried three times" is not unfixable. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. Caps are in `docs/for-agent/verify-playtest.md`.

**A full pass of this set** is only when inventory eval, system eval, every skill in the playtest set, and `/gdp5-eval-code` all passed.

**Go on** (if this skill was run alone: report the verdicts and leave the game working; if `/game-dev-mode` called this set: finish the outer gdpstack wrap-up; do not restart `/poteto-mode` or the playbook from the first step) only if:

- `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or
- cannot playtest happened in a playtest stage, or
- a section is unfixable, or
- a declared cap stopped an earlier section.

**Go on** does not mean the skill is finished. Before you conclude, still run `# Eval code`, then comment sicko if this run includes it, then cleanup. This applies to every go-on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass.

A full pass of this set also needs inventory eval, system eval, visual, perf, logic, code eval, and feel-fun when that skill is in the set. If those have not passed but feature and system playtest have, go on as not a full pass only when the exit is unfixable or a declared cap. If this containing flow still finishes after an early exit, still run `# Eval code`, then comment sicko if this run includes it, then cleanup, then go on with that earlier outcome, not as a pass. That early exit is cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

A failed or unfixable section is not a pass. If a loop left the game broken, spawn `worker` to fix that first so it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. Run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Any early exit that still finishes this containing flow still runs `/gdp5-eval-code` (loop until that code-eval loop passes, is unfixable, or hits a declared cap), then comment sicko if this run includes it, then cleanup. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Leave the game working if you can. Go on with that earlier outcome, not as a pass, as the go-on rules above say. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time.

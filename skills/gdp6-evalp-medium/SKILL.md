---
name: gdp6-evalp-medium
description: Run a medium eval and playtest batch on a game project; all scan evals together, then playtests with driver and real-time when headless cannot help, then code eval, then rules eval last. Use for /gdp6-evalp-medium, or when the main thread at medium effort runs this set.
---

# evalp medium

Run this in the game project, not in the gdpstack plugin folder. This skill runs scan evals, then the playtest skills together, then code eval, then rules eval last. A user can also run it alone. `/game-dev-mode` at medium effort uses this set after a task.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Main does not run heavy work. Heavy work includes headless play, scan evals, and the code optimization pass before playtest. Main does not rerun a headless check after a subagent returns. A direct pass from a subagent is enough. Follow the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. For playtests, the owning subagent is `playtester`. For scan evals, code eval, and rules eval, spawn a Task subagent with that skill's procedure. Map patches still use `worker`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval inventory & system`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code`
- `# Eval rules`
- `# Final todo & conclusion`

`# Playtest set` is the stage this skill already has: feature, system, visual, perf, and logic, plus feel-fun when that setting is true. Skip `# Playtest feel & fun` when feel-fun is false. ## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet. Judge those from the playtest. Perf measures frame time, hitches, and load spikes on a real renderer; follow `/gdp5-playtest-perf`. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof, and is not perf proof. Use the control chain in `docs/for-agent/verify-playtest.md`: headless, then driver, then real-time when available. Use driver and real-time when headless cannot help that playtest, so feel-fun, perf, and visual do run.

## callers and scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it. Pass that scope to each skill this skill calls.

Defaults when no scope is declared:

- **Direct call (the user invokes this skill), no declared scope.** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at medium effort (after the outer task).** **Blast radius**, with the existing expansion rules. Recompute the radius after every edit, including edits inside eval and playtest loops. If the change hits input, the player, a save path, or a scene change, or the radius is uncertain, or the mapped set is small, use the full map instead. Items outside the radius stay untested this run: name them, and do not treat them as passes.

Tell each called skill which scope to use, including a user-declared scope when one was given.

## flow

### 1. eval inventory and system together

Spawn a Task subagent that runs `/gdp5-eval-inventory` and `/gdp5-eval-system` as one first-scan batch on this skill's scope. Do not spawn a playtester for these. Cannot playtest does not apply in the eval stage. An incomplete map is a named fail: the owning eval subagent completes it with the same procedure as `/gdp3-update-*`, then continues.

If an eval says something should be revamped or otherwise fails, the owning eval subagent fixes the named issues in the same run, including running `/gdp4-revamp-inventory` or `/gdp4-revamp-system` when that is the remedy, then re-evals. Follow the eval-and-fix loop. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks. This gdp6 caller owns the outer eval-and-fix spawn loop. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

### 2. the playtest set

Before this playtest stage, spawn a subagent to run a code optimization pass on this skill's scope. Name only likely performance costs in the code. It is not a perf pass, and it does not replace `/gdp5-playtest-perf` or `/gdp5-eval-code`.

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-visual`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` together on this skill's scope, and `/gdp5-evalp-feel-fun` only if the feel-fun setting is true. Use the same round, not a sequential "feature must pass before system starts" order. Before the shared play, run the eval stages that do not need play together. Those stages are the code-logic eval in `/gdp5-evalp-logic`, and the desk review in `/gdp5-evalp-feel-fun` when feel-fun is in the set. After the shared play, judge every metric in the set in one eval pass. The logic playtest then evals from the shared play. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, the control chain, the `playtester` call, caps, checkpoints, and how verdicts combine. Do not restate those rules or the agent's rules. Do not let a called skill start the next playtest skill. Inconclusive is not a pass.

Collect named issues from the set. The owning `playtester` edits those fixes in the same run and re-evals. Do not fix named issues on main. After that subagent finishes, spawn a new `playtester` for the set. The set loop ends on a direct pass with no fix. After a feel-fun fail, and only if feel-fun is in the set, the owning `playtester` runs `/gdp4-more-fun` in the same run, then re-evals the set. The set passes only when every skill in the set passes. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which playtest the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

If this task or a fix adds or changes a feature, the owning subagent writes or updates that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed. Scoped checks start at the index and open only the path they need.

After edits in this loop, when the final tree is settled, call `/gdp2-what-happened` and spawn `worker` to patch only the touched map entries and their index path; follow `docs/for-agent/map-storage.md`. A full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout.

### 3. code eval, then rules eval last

Under `# Eval code`, spawn a Task subagent that runs `/gdp5-eval-code` on this skill's scope as an eval-and-fix loop. Follow that skill and `docs/for-agent/verify-playtest.md`. Loop until a direct pass, unfixable, or a declared cap.

Under `# Eval rules`, spawn a Task subagent that runs `/gdp5-eval-rules` on this skill's scope as an eval-and-fix loop. Follow that skill and `docs/for-agent/verify-playtest.md`. Loop until a direct pass, unfixable, or a declared cap.

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call. Loop until the set passes, or until unfixable, cannot playtest, or that declared cap. "Tried three times" is not unfixable. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. Caps are in `docs/for-agent/verify-playtest.md`.

**A full pass of this set** is only when inventory eval, system eval, every skill in the playtest set, `/gdp5-eval-code`, and `/gdp5-eval-rules` all passed.

**Go on** (if this skill was run alone: report the verdicts and leave the game working; if `/game-dev-mode` called this set: finish the outer gdpstack wrap-up; do not restart `/poteto-mode` or the playbook from the first step) only if:

- `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or
- cannot playtest happened in a playtest stage, or
- a section is unfixable, or
- a declared cap stopped an earlier section.

**Go on** does not mean the skill is finished. Before you conclude, still run `# Eval code`, then `# Eval rules`, then cleanup. This applies to every go-on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass. This includes early exits. Then go on with that earlier outcome, not as a pass.

A full pass of this set also needs inventory eval, system eval, visual, perf, logic, code eval, and feel-fun when that skill is in the set. If those have not passed but feature and system playtest have, go on as not a full pass only when the exit is unfixable or a declared cap. Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

A failed or unfixable section is not a pass. If a loop left the game broken, spawn an owning eval-and-fix subagent to fix that first so it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. Print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings. Keep the per-stage tables. Then run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Early exits that still finish this containing flow still run `# Eval code`, then `# Eval rules`, then cleanup, as in the go-on rules above. Leave the game working if you can. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time.

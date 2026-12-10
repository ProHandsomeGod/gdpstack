---
name: gdp6-evalp-full
description: Eval and playtest everything in a game project; every current gdp5 eval and playtest, including visual, with feel-fun only when that setting is true, then code eval last. Use for /gdp6-evalp-full, when the main thread at full effort runs this after a task, or when /gdp6-evalp-ultimate runs the final full test.
---

# evalp full

Run this in the game project, not in the gdpstack plugin folder. This skill playtests and evals everything. Every current gdp5 eval and playtest skill is included here, and every future gdp5 eval and playtest will be included when added, except `/gdp5-evalp-feel-fun` is included only when the feel-fun setting is true. `/gdp5-playtest-visual` is in the one playtest set. `/gdp5-eval-code` runs last after all other evals and playtests. `/game-dev-mode` calls this after the outer task when main-thread effort is full. `/gdp6-evalp-ultimate` calls it as the final full test. A user can also run it alone.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Fixes spawn `worker`. The calling skill runs author play and scan evals. Fresh play goes to `playtester`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code`
- `# Final todo & conclusion`

When `# Comment sicko` runs, place it after `# Eval code`, and before the final check.

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase.

Scan evals stay on the calling thread. Shared-play rules still apply when the set uses one shared play. Follow the control chain in `docs/for-agent/verify-playtest.md`: headless, then driver, then real-time when available. Perf is one windowed run only. Runs stay serial: one playtester at a time, one worker at a time.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet. Judge those from the playtest. Perf measures frame time, hitches, and load spikes on a real renderer; follow `/gdp5-playtest-perf`. The inventory and systems evals are architecture evals, not playtests. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof, and is not perf proof.

## callers and scope

- **Direct call (the user invokes this skill).** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at full effort (after the outer task).** **Blast radius**, with the existing expansion rules. Recompute the radius after every edit, including edits inside eval and playtest loops. If the change hits input, the player, a save path, or a scene change, or the radius is uncertain, or the mapped set is small, use the full map instead. Items outside the radius stay untested this run: name them, and do not treat them as passes.
- **`/gdp6-evalp-ultimate` (final full test).** Use the scope that caller named. On a distinct ultimate call that is a release check, **full map**, same as a direct call of this skill, on every playable surface that caller already named. After a fix on a full-map release check, do not shrink the set to a blast radius. When ultimate itself was blast-radius scoped from `/game-dev-mode`, keep that blast radius and recompute it after every edit.

Tell each called skill which scope to use.

## flow

Run these phases, in this order. When a new gdp5 eval or playtest is added, include it in the matching phase: evals in the eval phase, playtests in the one playtest set, then `/gdp5-eval-code` last. Include `/gdp5-evalp-feel-fun` and `/gdp4-more-fun` only when the feel-fun setting is true. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks. This gdp6 caller owns the eval-then-revamp-then-eval loop. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval or playtest the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

### 1. eval inventory, then systems (sequential loop)

Cannot playtest does not apply in the eval stage. An incomplete inventory, feature map, or systems map is a named fail, not cannot playtest: spawn `worker` to complete it with the same procedure as `/gdp3-update-inventory`, `/gdp3-update-feature-map`, or `/gdp3-update-system-map`, then continue the eval.

1. Call `/gdp5-eval-inventory` first, on this skill's scope. Follow that skill. If it says something should be revamped or otherwise fails, spawn `worker` to fix the named issues, including running `/gdp4-revamp-inventory` when that is the remedy, then re-eval that section. Loop until the inventory eval passes, or until unfixable or a declared cap. Do not fix named issues in-thread.
2. Then call `/gdp5-eval-system`, on this skill's scope. Follow that skill. If it says something should be revamped or otherwise fails, spawn `worker` to fix the named issues, including running `/gdp4-revamp-system` when that is the remedy, then re-eval that section. Loop until the systems eval passes, or until unfixable or a declared cap. Start the systems eval even if the inventory eval did not pass; that is not an inventory pass, and not a full eval pass.

After a fix that edited the game or the maps, output `/gdp2-what-happened`.

### 2. one playtest set: feature, system, feel fun, visual, perf, and logic

Before this playtest stage, run a code optimization pass on this skill's scope. Name only likely performance costs in the code. It is not a perf pass, and it does not replace `/gdp5-playtest-perf` or `/gdp5-eval-code`.

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-visual`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` together on this skill's scope, and `/gdp5-evalp-feel-fun` only if the feel-fun setting is true. Use the same round, not a sequential "feature must pass before system starts" order. This playtest stage is still one set and one run. Do not start a new play for the next metric, and do not split this set into ultimate's sequential playtest-and-edit sections.

Before the shared play, run the eval stages that do not need play, one by one. Those stages are the code-logic eval in `/gdp5-evalp-logic`, and the desk review in `/gdp5-evalp-feel-fun` when feel-fun is in the set. Then use one shared play for the set.

For an evidence-based eval, record all evidence for the set, then eval each metric one by one from that recorded evidence. For a playtesting-based eval, stay in the same playtest gameplay and eval each metric one by one. In both cases, use this metric order: feature, then system, then feel-fun when that setting is true, then visual, then perf, then logic.

Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, the `playtester` call, caps, and how verdicts combine. Do not restate those rules or the agent's rules. Do not let a called skill start the next playtest skill. Inconclusive is not a pass. Headless is not visual or perf proof.

Collect named issues from the set. Spawn `worker` to fix them. Do not fix named issues in-thread. Then re-run the set together. After a feel-fun fail, and only if feel-fun is in the set, spawn `worker` to run `/gdp4-more-fun`, then re-run the set. The playtest phase passes only when every skill in the set passes. After a fix that edited the game or the maps, output `/gdp2-what-happened`.

If this task or a fix adds or changes a feature, spawn `worker` to write or update that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed. Scoped checks start at the index and open only the path they need.

### 3. code eval last

Under `# Eval code`, call `/gdp5-eval-code` on this skill's scope. Follow that skill. On fail, spawn `worker` to fix named issues and retry. Loop until it passes, or until unfixable or a declared cap.

## comment sicko

If this skill is the one the user invoked, or the gdp6 hook `/game-dev-mode` called, and pstack is available, under `# Comment sicko` call `/no-comments` after `# Eval code`, and before the final check. If pstack is missing, skip. If another gdp6 skill called this skill (for example `/gdp6-evalp-ultimate`), skip (the outer skill runs it).

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call, or if `/gdp6-evalp-ultimate` called this skill and owns a declared cap. Loop until the gates pass, or until unfixable, cannot playtest, or that declared cap. "Tried three times" is not unfixable. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. Caps are in `docs/for-agent/verify-playtest.md`.

**A full eval pass** is only when `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, `/gdp5-playtest-feature`, `/gdp5-playtest-perf`, `/gdp5-evalp-logic`, and `/gdp5-eval-code` all passed, and `/gdp5-playtest-visual` also passed, and `/gdp5-evalp-feel-fun` also passed when it is in the set (and any future gdp5 eval or playtest this skill includes also passed).

**Go on** (if this skill was run alone: report the verdicts and leave the game working; if `/game-dev-mode` called this skill, also finish the outer gdpstack wrap-up; if `/gdp6-evalp-ultimate` called this skill: return the verdict to that caller, and do not finish the outer wrap-up from here) only if:

- `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or
- cannot playtest happened in a playtest stage, or
- a section is unfixable, or
- a declared cap stopped an earlier section.

**Go on** does not mean the skill is finished. Before you conclude, still run `# Eval code`, then comment sicko if this run includes it, then cleanup. This applies to every go-on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass.

Visual, feel-fun when it is in the set, perf, and logic are part of the one playtest set, and a full eval pass must include them. If they have not passed but inventory, system, and feature eval and playtest have, go on as not a full pass only when the exit is unfixable or a declared cap. If this containing flow still finishes after an early exit, still run `# Eval code`, then comment sicko if this run includes it, then cleanup, then go on with that earlier outcome, not as a pass. That early exit is cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

A failed or unfixable section is not a pass. If a loop left the game broken, spawn `worker` to fix that first so it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. Run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Any early exit that still finishes this containing flow still runs `/gdp5-eval-code` (loop until that code-eval loop passes, is unfixable, or hits a declared cap), then comment sicko if this run includes it, then cleanup. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Leave the game working if you can. Go on with that earlier outcome, not as a pass, as the go-on rules above say. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time.

---
name: gdp6-evalp-full
description: eval and playtest everything in a game project. eval-edit loop.
---

# evalp full

Run this in the game project, not in the gdpstack plugin folder. This skill playtests and evals everything. It runs one eval set, then one playtest set, then auto evalp, then rules eval. Every current gdp5 eval and playtest skill is included here, and every future gdp5 eval and playtest will be included when added, except `/gdp5-evalp-feel-fun` is included only when the feel-fun setting is true. `/gdp5-playtest-visual` is in the playtest set. `/game-dev-mode` calls this after the outer task when main-thread effort is full. `/gdp6-evalp-ultimate` calls it as the final full test. A user can also run it alone.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Main does not run heavy work. Heavy work includes headless play, scan evals, and eval performance. Main does not rerun a headless check after a subagent returns. A direct pass from a subagent is enough. Follow the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. For playtests, the owning subagent is `playtester`. For the eval set in this skill, spawn one Task subagent for the whole set. For auto evalp and rules eval, spawn an owning Task subagent for that skill's procedure. Map patches still use `worker`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval set`
- `# Playtest [what]` or `# Playtest x & y`
- `# Auto evalp`
- `# Eval rules`
- `# Final todo & conclusion`

`# Eval set` is the eval group this skill already has. `# Playtest set` is the playtest group when several playtests share a section.

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase.

Shared-play rules still apply when the set uses one shared play. Follow the control chain in `docs/for-agent/verify-playtest.md`: headless, then driver, then real-time when available. Perf is one windowed run only. Runs stay serial: one owning eval-and-fix subagent at a time.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet. Judge those from the playtest. Perf measures frame time, hitches, and load spikes on a real renderer; follow `/gdp5-playtest-performance`. The inventory and systems evals are architecture evals, not playtests. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof, and is not perf proof.

## callers and scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it. Pass that scope to each skill this skill calls.

Defaults when no scope is declared:

- **Direct call (the user invokes this skill), no declared scope.** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at full effort (after the outer task).** **Blast radius.** Recompute the radius after every edit, including edits inside eval and playtest loops. Items outside the radius stay untested this run: name them, and do not treat them as passes.
- **`/gdp6-evalp-ultimate` (final full test).** Use the scope that caller named. On a distinct ultimate call that is a release check, **full map**, same as a direct call of this skill, on every playable surface that caller already named. After a fix on a full-map release check, do not shrink the set to a blast radius. When ultimate itself was blast-radius scoped from `/game-dev-mode`, keep that blast radius and recompute it after every edit.

Tell each called skill which scope to use, including a user-declared scope when one was given.

## flow

Run these phases, in this order. When a new gdp5 eval or playtest is added, include it in the matching phase: evals in the eval set, playtests in the playtest set, then `/gdp5-evalp-auto`, then `/gdp5-eval-rules` last. Include `/gdp5-evalp-feel-fun` and `/gdp4-more-fun` only when the feel-fun setting is true. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks. This gdp6 caller owns the eval-then-revamp-then-eval loop. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval or playtest the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

### 1. eval set

The eval set is every eval skill except rules and auto. Include each evalp skill's eval part. The set includes code eval and eval performance. Cannot playtest does not apply in the eval stage. An incomplete inventory, feature map, or systems map is a named fail, not cannot playtest: the owning eval subagent completes it with the same procedure as `/gdp3-update-inventory`, `/gdp3-update-feature-map`, or `/gdp3-update-system-map`, then continues the eval.

Run on this skill's scope as one eval-and-fix set. Spawn one Task subagent for the whole eval set in that eval-and-fix round, not one per eval. Do not spawn a playtester for these.

That subagent runs the evals in this order:

1. `/gdp5-eval-inventory` first, then `/gdp5-eval-system`, on this skill's scope. Follow those skills. If an eval says something should be revamped or otherwise fails, the owning eval subagent fixes the named issues in the same run, including running `/gdp4-revamp-inventory` or `/gdp4-revamp-system` when that is the remedy.
2. When the feel-fun setting is true, the desk-review loop of `/gdp5-evalp-feel-fun`. Follow that skill for the desk review only.
3. The code-logic eval stage of `/gdp5-evalp-logic`. Follow that skill for the code-logic eval only.
4. `/gdp5-eval-performance`. Follow that skill.
5. `/gdp5-eval-code`. Follow that skill.

Collect named issues from the set. The owning eval subagent fixes those in the same run and rechecks the whole eval set, not only the eval that failed. Do not fix named issues on main. After that subagent finishes, spawn a new Task subagent for the same whole eval set. The set loop ends on a direct pass with no fix. A direct pass means the first check of the whole set passed and nothing was fixed. The set passes only when every eval in the set passes. This gdp6 caller owns the outer eval-and-fix spawn loop.

After a fix that edited the game or the maps, output `/gdp2-what-happened`.

### 2. one playtest set: feature, system, feel fun, visual, performance, and logic

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-visual`, `/gdp5-playtest-performance`, and `/gdp5-evalp-logic` together on this skill's scope, and `/gdp5-evalp-feel-fun` only if the feel-fun setting is true. Use the same round, not a sequential "feature must pass before system starts" order. This playtest stage is still one set and one run. Do not start a new play for the next metric, and do not split this set into ultimate's sequential playtest-and-edit sections.

Playtests run headless, then driver, then real time when available. Judge the metrics distinctly. For an evidence-based eval, record all evidence for the set, then eval each metric one by one from that recorded evidence. For a playtesting-based eval, stay in the same playtest gameplay and eval each metric one by one. In both cases, use this metric order: feature, then system, then feel-fun when that setting is true, then visual, then performance, then logic.

Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, the `playtester` call, caps, and how verdicts combine. Do not restate those rules or the agent's rules. Do not let a called skill start the next playtest skill. Inconclusive is not a pass. Headless is not visual or perf proof.

Collect named issues from the set. The owning `playtester` edits those fixes in the same run and re-evals. Do not fix named issues on main. After that subagent finishes, spawn a new `playtester` for the set. The set loop ends on a direct pass with no fix. After a feel-fun fail, and only if feel-fun is in the set, the owning `playtester` runs `/gdp4-more-fun` in the same run, then re-evals the set. The playtest phase passes only when every skill in the set passes. After a fix that edited the game or the maps, output `/gdp2-what-happened`.

If this task or a fix adds or changes a feature, the owning subagent writes or updates that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed. Scoped checks start at the index and open only the path they need.

### 3. auto evalp

Under `# Auto evalp`, spawn an owning eval-and-fix subagent for `/gdp5-evalp-auto` on this skill's scope. Follow that skill. Pass minimal input only. Loop until a direct pass, unfixable, cannot playtest, or a declared cap. After a fix that edited the game or the maps, output `/gdp2-what-happened`.

### 4. rules eval last

Under `# Eval rules`, spawn a Task subagent that runs `/gdp5-eval-rules` on this skill's scope as an eval-and-fix loop. Follow that skill and `docs/for-agent/verify-playtest.md`. Loop until a direct pass, unfixable, or a declared cap.

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call, or if `/gdp6-evalp-ultimate` called this skill and owns a declared cap. Loop until the gates pass, or until unfixable, cannot playtest, or that declared cap. "Tried three times" is not unfixable. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. Caps are in `docs/for-agent/verify-playtest.md`.

**A full eval pass** is only when every skill in the eval set, every skill in the playtest set, `/gdp5-evalp-auto`, and `/gdp5-eval-rules` all passed (and any future gdp5 eval or playtest this skill includes also passed).

**Go on** (if this skill was run alone: report the verdicts and leave the game working; if `/game-dev-mode` called this skill, also finish the outer gdpstack wrap-up; if `/gdp6-evalp-ultimate` called this skill: return the verdict to that caller, and do not finish the outer wrap-up from here) only if:

- `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or
- cannot playtest happened in a playtest stage or in auto evalp, or
- a section is unfixable, or
- a declared cap stopped an earlier section.

**Go on** does not mean the skill is finished. Before you conclude, still run `# Auto evalp` if it has not run, then `# Eval rules`, then cleanup. This applies to every go-on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass. This includes early exits. Then go on with that earlier outcome, not as a pass.

Visual, feel-fun when it is in the set, performance, and logic are part of the one playtest set, and a full eval pass must include them. If they have not passed but inventory, system, and feature eval and playtest have, go on as not a full pass only when the exit is unfixable or a declared cap. Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

A failed or unfixable section is not a pass. If a loop left the game broken, spawn an owning eval-and-fix subagent to fix that first so it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. Print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings. Keep the per-stage tables. Then run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only, including when auto evalp playtests. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Early exits that still finish this containing flow still run `# Auto evalp` if it has not run, then `# Eval rules`, then cleanup, as in the go-on rules above. Leave the game working if you can. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time.

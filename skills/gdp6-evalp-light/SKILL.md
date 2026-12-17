---
name: gdp6-evalp-light
description: light eval on a game project. eval set, auto evalp, rules. eval-edit loop.
---

# evalp light

Run this in the game project, not in the gdpstack plugin folder. This skill is the light post-task batch. It runs one eval set, then auto evalp, then rules eval. `/game-dev-mode` at light effort uses this after a task. A user can also run it alone.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Main does not run heavy work. Heavy work includes headless play, scan evals, and eval performance. Main does not rerun a headless check after a subagent returns. A direct pass from a subagent is enough. Follow the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. For playtests, the owning subagent is `playtester`. For the eval set in this skill, spawn one Task subagent for the whole set. For auto evalp and rules eval, spawn an owning Task subagent for that skill's procedure. Map patches still use `worker`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval set`
- `# Auto evalp`
- `# Eval rules`
- `# Final todo & conclusion`

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase.

This skill drops every playtest skill. `/gdp5-evalp-auto` may still playtest.

## callers and scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it. Pass that scope to each skill this skill calls.

Defaults when no scope is declared:

- **Direct call (the user invokes this skill), no declared scope.** **Full map** / whole game, not a blast radius.
- **`/game-dev-mode` at light effort (after the outer task).** **Blast radius.** Recompute the radius after every edit, including edits inside eval and playtest loops. Items outside the radius stay untested this run: name them, and do not treat them as passes.

Tell each called skill which scope to use, including a user-declared scope when one was given.

## flow

Run these phases, in this order.

### 1. eval set

The eval set is every eval skill except rules and auto. Include each evalp skill's eval part. The set includes code eval and eval performance.

Run on this skill's scope as one eval-and-fix set. Spawn one Task subagent for the whole eval set in that eval-and-fix round, not one per eval. Do not spawn a playtester for these. Cannot playtest does not apply in the eval stage. An incomplete map is a named fail: the owning eval subagent completes it with the same procedure as `/gdp3-update-*`, then continues.

That subagent runs the evals in this order:

1. `/gdp5-eval-inventory` and `/gdp5-eval-system` as one first-scan batch. If an eval says something should be revamped or otherwise fails, the owning eval subagent fixes the named issues in the same run, including running `/gdp4-revamp-inventory` or `/gdp4-revamp-system` when that is the remedy. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks.
2. When the feel-fun setting is true, the desk-review loop of `/gdp5-evalp-feel-fun`. Follow that skill for the desk review only. Do not run its playtest loop in this skill.
3. The code-logic eval stage of `/gdp5-evalp-logic`. Follow that skill for the code-logic eval only. Do not run its logic playtest in this skill.
4. `/gdp5-eval-performance`. Follow that skill.
5. `/gdp5-eval-code`. Follow that skill.

Collect named issues from the set. The owning eval subagent fixes those in the same run and rechecks the whole eval set, not only the eval that failed. Do not fix named issues on main. After that subagent finishes, spawn a new Task subagent for the same whole eval set. The set loop ends on a direct pass with no fix. A direct pass means the first check of the whole set passed and nothing was fixed. The set passes only when every eval in the set passes. This gdp6 caller owns the outer eval-and-fix spawn loop.

After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

### 2. auto evalp

Under `# Auto evalp`, spawn an owning eval-and-fix subagent for `/gdp5-evalp-auto` on this skill's scope. Follow that skill. Pass minimal input only. That subagent may playtest. Loop until a direct pass, unfixable, cannot playtest, or a declared cap. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which check the table belongs to. Recompute blast radius after every edit when this run is blast-radius scoped.

### 3. rules eval last

Under `# Eval rules`, spawn a Task subagent that runs `/gdp5-eval-rules` on this skill's scope as an eval-and-fix loop. Follow that skill and `docs/for-agent/verify-playtest.md`. Loop until a direct pass, unfixable, or a declared cap.

## rounds and when you may go on

There is no default cap. Honor a cap only if the user declared one on this call. Loop until the gates pass, or until unfixable, cannot playtest, or that declared cap. Caps are in `docs/for-agent/verify-playtest.md`.

**A full pass of this skill** is only when every skill in the eval set, `/gdp5-evalp-auto`, and `/gdp5-eval-rules` all passed.

**Go on** (if this skill was run alone: report the verdicts and leave the game working; if `/game-dev-mode` called this set: finish the outer gdpstack wrap-up) only if:

- inventory eval and system eval both passed, or
- cannot playtest happened in auto evalp, or
- a section is unfixable, or
- a declared cap stopped an earlier section.

**Go on** does not mean the skill is finished. Before you conclude, still run `# Auto evalp` if it has not run, then `# Eval rules`, then cleanup. This applies to every go-on, including cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass. Then go on with that earlier outcome, not as a pass.

Leave the game working. Do not stop `/poteto-mode` if this run is inside it.

Under `# Final todo & conclusion`, check that the todos are done. Print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings. Keep the per-stage tables. Then run cleanup per `docs/for-agent/verify-playtest.md`.

## cannot playtest

Cannot playtest is an exit gate in a playtest stage only, including when auto evalp playtests. Follow `docs/for-agent/verify-playtest.md`. Early exits that still finish this containing flow still run `# Auto evalp` if it has not run, then `# Eval rules`, then cleanup, as in the go-on rules above. Leave the game working if you can.

## bullet-time

If auto evalp playtests and needs bullet-time, follow `docs/for-agent/verify-playtest.md`.

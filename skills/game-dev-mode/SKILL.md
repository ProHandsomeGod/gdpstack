---
name: game-dev-mode
description: Run the outer gdpstack playbook for a game task. Optional inner /poteto-mode when the worker's effort gate says to and pstack is available. Use for /game-dev-mode, or when starting main-thread game work after setup.
disable-model-invocation: true
---

# game-dev-mode

Run this in the game project, not in the gdpstack plugin folder. This skill is the outer gdpstack playbook, the counterpart to `/poteto-mode`. It owns the outer loop. Direct `/gdp*` commands still run their own skill procedures. This skill does not open a PR of its own. Opening a PR happens only on the original task inside `/poteto-mode` when the worker's gate ran that playbook.

Follow `.cursor/rules/gdpstack.mdc` for always-on pointers, hook isolation, and proof gates. Follow `.cursor/gdpstack/edit-rules.md` for in-task edit rules. Do not invent MCP APIs. Shared main-thread duties, headings, spawn brief, and reply format are in `docs/for-agent/coordinator.md`. Eval-and-fix loops, scope, and playtest evidence are in `docs/for-agent/verify-playtest.md`.

## roles

Three roles. Do not let one agent play two roles in the same run.

- **Main** only does the coordinator duties: writes a `# heading` immediately on entering each state (before any thinking or prose for that state), copies the flow steps into the session todolist tool after the rules read (`TodoWrite` if offered; otherwise keep the list in the reply), confirms macro direction, delegates, outputs `/gdp2-what-happened` to the user, and at the end checks that the todos are done. It does not review verdicts, and it does not edit the game, the maps, or the project files. Main owns scheduling. Main does not run heavy work. Heavy work includes headless play, scan evals, and the code optimization pass before playtest. Main does not rerun a headless check after a subagent returns. A direct pass from a subagent is enough.
- **Worker** is the `worker` plugin agent (`agents/worker.md`). Main spawns it for the assigned task and for map patches. It reads settings, project-rules, edit-rules, and maps on spawn, then applies the effort gate and does the work. It calls `/poteto-mode` only when that gate says to, and only when pstack is available. Any agent that may edit is single-threaded. Only one editing agent runs at a time, including during the inner `/poteto-mode` loop and during an eval-and-fix run.
- **Playtester / eval** owns each eval or playtest check as an eval-and-fix subagent. For playtests, that subagent is `playtester`. For scan evals, code eval, and rules eval, spawn a Task subagent with that skill's procedure. The owning subagent evals, edits fixes itself when needed, and re-evals in the same run until it judges the check done. Follow the eval-and-fix loop in `docs/for-agent/verify-playtest.md`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state (you may add or change sections depending on context):

- `# Settings & rules`
- `# Todo`
- `# Main tasks`
- `# Map updates`
- `# Eval [what]` or `# Playtest [what]`, or `# Eval x & y` / `# Playtest x & y` when several share a section
- `# Final todo & conclusion`

Before a `/gdp2-what-happened` table, name which eval or playtest that table belongs to. Keep the per-stage tables. At the conclusion, also print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings.

## read settings and project rules

This is the first step of the outer playbook, before main spawns `worker`. Under `# Settings & rules`, display only rules that may affect this run, in a very concise list.

Main reads `.cursor/gdpstack/settings.md`. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults (feel-fun eval and edits: false; main thread effort: full) and say so.

Main reads `.cursor/gdpstack/project-rules.md`. If the file is missing or empty, there are no extra user rules. User rules add constraints. They cannot waive gdpstack gates.

Main reads `.cursor/gdpstack/edit-rules.md` for the in-task edit rules. If that file is missing, tell the user to re-run `/gdp1-setup` or `/gdp1-setup-everything`. Main also reads `.cursor/rules/gdpstack.mdc` for always-on pointers, hook isolation, and proof gates.

Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase. Confirm macro direction (scope, effort, and what is on the list) before you delegate. Do not do the work or load large diffs on main.

The `worker` agent must read settings, project-rules, and edit-rules again on spawn, before any edit, plus the maps edit-rules requires. A spawned agent does not inherit main's context. The worker does not need to read the whole `.mdc` for those edit rules.

## do the task

Under `# Main tasks`, main plans the work, then spawns `worker` agents. Editing stays single-threaded. Only one editing agent runs at a time.

### split a big main task

If the main task is big, split it into sequential parts before you spawn. A task is big when it may exceed a 256k context window, or when it has multiple distinct sections of work such as camera, combat, and UI in one ask. Give each part to one `worker` in order. Do not run editing workers in parallel. Put the part, the effort level, whether pstack is available, and that this job is the original task (only on the first part that owns the original ask) in each spawn brief. Do not put the effort-gate result in the brief. Main does not pre-decide `/poteto-mode`.

If the task is not big, spawn one `worker` for the whole assigned task with the same brief fields.

### effort gate (on each worker)

The worker applies the effort gate after it reads settings and rules, and before it edits:

- minimal or light: do not call `/poteto-mode`. The worker does the task without `/poteto-mode`.
- medium or full: call `/poteto-mode` when the task is not an easy fast task.
- ultimate: always call `/poteto-mode`.

An easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. Any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task.

If pstack is missing, or the gate says no, the worker does the task without `/poteto-mode`.

Before calling `/poteto-mode`, the worker writes `.cursor/gdpstack/inner-loop.md`. While that file exists, do not run `/gdp2-what-happened`, the incremental map patch, or the effort hook from this outer playbook. After the child returns, the worker deletes the marker. Leave the `/poteto-mode` playbook intact, including its verify step. Opening a PR happens only on the original task. Later poteto runs still verify, and they do not open a PR.

### task-done loop ("does tasks all done?")

After every part's worker has returned and `.cursor/gdpstack/inner-loop.md` is gone, run the eval-and-fix loop until a direct pass proves the assigned user tasks are done. Later evals and playtests check that those edits do not damage others in the blast radius.

All effort settings have this check, including minimal. If the task was big and was split, run this loop after all parts are done.

Spawn a subagent that owns this check. Use `playtester` for playtest parts. Use a Task subagent for code or artifact checks. That subagent figures out how to eval or playtest so the work is proved 100% done, depending on what the tasks are. It edits fixes itself when needed. Every task has a way to prove it is done, even when the checking subagent did not do the work. There is no general exit for this loop. Follow `docs/for-agent/verify-playtest.md`.

Effort subset for this loop:

1. Eval on codes, scenes, and other task artifacts to confirm the task is done.
2. If minimal or light: playtest headless only.
3. If medium: playtest headless when headless can prove the task; else playtest driver and real time.
4. If full: headless, then driver, then real-time playtests of the whole task.
5. If ultimate: the same chain as full. If the task was big and was split, playtest the parts one by one on that chain. If it was not split, same as full.

## outer wrap-up

Only after the task-done loop has a direct pass.

1. Main outputs `/gdp2-what-happened` from notes. Follow that skill. If nothing was edited, say so and stop that skill; do not invent rows.
2. Under `# Map updates`, a worker patches affected map entries. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout.
3. Then the effort hook. From this skill, light through ultimate are **blast-radius scoped**, including ultimate, unless the user declared a scope. A declared scope wins. Recompute the blast radius after every edit, including edits inside eval and playtest loops. Distinct skill calls with no declared scope still use the whole project.
   - minimal: do not run a gdp6 eval or playtest hook. Rules eval for this effort runs in the final task-and-rules check below.
   - light: run `/gdp6-evalp-light` on the blast radius, or on the declared scope. Follow that skill and `docs/for-agent/verify-playtest.md`.
   - medium: run `/gdp6-evalp-medium` on the blast radius, or on the declared scope. Follow that skill and `docs/for-agent/verify-playtest.md`.
   - full: run `/gdp6-evalp-full` on the blast radius, or on the declared scope. Follow that skill.
   - ultimate: run `/gdp6-evalp-ultimate` on the blast radius, or on the declared scope. Follow that skill. This is not a full-map release check; for that, run `/gdp6-evalp-ultimate` directly.

Include `/gdp5-evalp-feel-fun` and `/gdp4-more-fun` in a containing flow only when the feel-fun setting is true. A direct call of those skills still runs. Light headless-only skips feel-fun, perf, and visual.

## final todo and cleanup

Under `# Final todo & conclusion`, main checks that the todos are done. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

Then spawn a fresh subagent that checks both: whether the user's assigned tasks are all done, and whether edits follow gdpstack edit-rules and project-rules (`/gdp5-eval-rules`, blast radius unless a scope was declared). This extra pass runs after main's check and after all eval and playtest loops. It catches a later eval or playtest edit that no longer matches the user's assigned tasks, or a rules violation in the final state. At every effort, including minimal, this is where the outer rules check runs. That subagent runs the eval-and-fix loop. If either check fails, it edits the fix itself. Then spawn a new subagent that checks both again. The loop ends on a direct pass with no fix, or on unfixable, cannot playtest, or a declared cap.

Then print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings.

After that, run cleanup per `docs/for-agent/verify-playtest.md`. Delete temporary files right after use. Treat evidence as temporary unless the user said to keep it.

## fail and fix

Playtest and eval loops follow the eval-and-fix shape in `docs/for-agent/verify-playtest.md`. The loop ends on a direct pass, unfixable, cannot playtest, or a declared cap, except the task-done loop, which has no general exit. If a mutating attempt broke a game that used to play at the checkpoint, restore first. Follow `docs/for-agent/edit-checkpoint.md`. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval or playtest the table belongs to. Recompute the blast radius after every edit.

Ultimate's playtest-edit order still applies: feature, then system, then feel-fun when on, then visual, then logic, then perf, then `/gdp6-evalp-full`, then `/gdp5-eval-code`, then `/gdp5-eval-rules`. If feel-fun is off, visual still runs, after system and before logic. Do not skip ahead in that edit order. Runs stay serial: one owning eval-and-fix subagent at a time.

In a light through ultimate hook, any early exit that still finishes that containing flow still runs `/gdp5-eval-code`, then `/gdp5-eval-rules`, before cleanup. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Run each as an eval-and-fix loop until a direct pass, unfixable, or a declared cap. Then cleanup, then go on with that earlier outcome. That is not a full pass. Ultimate may skip later playtest stages after cannot playtest or unfixable, but it still runs code eval and rules eval before cleanup.

Finish the outer wrap-up and leave the game working. A finish after cannot playtest or unfixable, or after a hook without a full pass of that hook, is not a verified task. Before release, run `/gdp6-evalp-ultimate` as a distinct full-map call.

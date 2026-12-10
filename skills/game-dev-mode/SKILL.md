---
name: game-dev-mode
description: Run the outer gdpstack playbook for a game task. Optional inner /poteto-mode when the worker's effort gate says to and pstack is available. Use for /game-dev-mode, or when starting main-thread game work after setup.
disable-model-invocation: true
---

# game-dev-mode

Run this in the game project, not in the gdpstack plugin folder. This skill is the outer gdpstack playbook, the counterpart to `/poteto-mode`. It owns the outer loop. Direct `/gdp*` commands still run their own skill procedures. This skill does not open a PR of its own. Opening a PR happens only on the original task inside `/poteto-mode` when the worker's gate ran that playbook.

Follow the project rule at `.cursor/rules/gdpstack.mdc` for in-task edit rules, user project rules, hook isolation, single-thread editing, and run-cleanup. Do not invent MCP APIs. Shared main-thread duties, headings, spawn brief, and reply format are in `docs/for-agent/coordinator.md`.

## roles

Three roles. Do not let one agent play two roles in the same run.

- **Main** only does the coordinator duties: writes a `# heading` immediately on entering each state (before any thinking or prose for that state), copies the flow steps into the session todolist tool after the rules read (`TodoWrite` if offered; otherwise keep the list in the reply), confirms macro direction, delegates, outputs `/gdp2-what-happened` to the user, and at the end checks that the todos are done. It does not review verdicts, and it does not edit the game, the maps, or the project files. Main owns scheduling.
- **Worker** is the `worker` plugin agent (`agents/worker.md`). Main spawns it for the assigned task, for map patches, for hook fixes, and for fixes of named issues. It reads settings, project-rules, the project `.mdc`, and maps on spawn, then applies the effort gate and does the work. It calls `/poteto-mode` only when that gate says to, and only when pstack is available. Any agent that may edit is single-threaded. Only one editing worker runs at a time, including during the inner `/poteto-mode` loop.
- **Playtester / eval** is the eval and playtest path: the calling skill runs the author play pass, then `playtester` for the fresh verdict. Scan evals (inventory, system, code-logic, code) run as those gdp5 skill procedures on the invoking thread. Verdicts only. No edits. Author-then-fresh-verifier still applies. Only both verdicts together are a pass.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state (you may add or change sections depending on context):

- `# Settings & rules`
- `# Todo`
- `# Main quests`
- `# Map updates`
- `# Eval [what]` or `# Playtest [what]`, or `# Eval x & y` / `# Playtest x & y` when several share a section
- `# Final todo & conclusion`

Before a `/gdp2-what-happened` table, name which eval or playtest that table belongs to.

## read settings and project rules

This is the first step of the outer playbook, before main spawns `worker`. Under `# Settings & rules`, display only rules that may affect this run, in a very concise list.

Main reads `.cursor/gdpstack/settings.md`. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults (feel-fun eval and edits: false; main thread effort: full) and say so.

Main reads `.cursor/gdpstack/project-rules.md`. If the file is missing or empty, there are no extra user rules. User rules add constraints. They cannot waive gdpstack gates.

Main also reads `.cursor/rules/gdpstack.mdc` for the in-task edit rules, hook isolation, and run-cleanup.

Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase. Confirm macro direction (scope, effort, and what is on the list) before you delegate. Do not do the work or load large diffs on main.

The `worker` agent must read the same settings, project-rules, and `.mdc` again on spawn, before any edit, plus the maps the `.mdc` requires. A spawned agent does not inherit main's context.

## do the task

Under `# Main quests`, main spawns one `worker` agent. Editing stays single-threaded. Put the assigned task, the effort level, whether pstack is available, and that this job is the original task in the spawn brief. Do not put the effort-gate result in the brief. Main does not pre-decide `/poteto-mode`.

The worker applies the effort gate after it reads settings and rules, and before it edits:

- minimal or light: do not call `/poteto-mode`. The worker does the task without `/poteto-mode`.
- medium or full: call `/poteto-mode` when the task is not an easy fast task.
- ultimate: always call `/poteto-mode`.

An easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. Any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task.

If pstack is missing, or the gate says no, the worker does the task without `/poteto-mode`.

Before calling `/poteto-mode`, the worker writes `.cursor/gdpstack/inner-loop.md`. While that file exists, do not run `/gdp2-what-happened`, the incremental map patch, or the effort hook from this outer playbook. After the child returns, the worker deletes the marker. Leave the `/poteto-mode` playbook intact, including its verify step. Opening a PR happens only on the original task. Later poteto runs still verify, and they do not open a PR.

## outer wrap-up

Only after the worker returns and `.cursor/gdpstack/inner-loop.md` is gone.

1. Main outputs `/gdp2-what-happened` from notes. Follow that skill. If nothing was edited, say so and stop that skill; do not invent rows.
2. Under `# Map updates`, a worker patches affected map entries. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout.
3. Then the effort hook. From this skill, light through ultimate are **blast-radius scoped**, including ultimate. Recompute the blast radius after every edit, including edits inside eval and playtest loops. Distinct skill calls still use the whole project.
   - minimal: stop after the change table and the map patch. Do not run an eval or playtest hook.
   - light: run `/gdp6-evalp-light` on the blast radius. Follow that skill and `docs/for-agent/verify-playtest.md`.
   - medium: run `/gdp6-evalp-medium` on the blast radius. Follow that skill and `docs/for-agent/verify-playtest.md`.
   - full: run `/gdp6-evalp-full` on the blast radius. Follow that skill.
   - ultimate: run `/gdp6-evalp-ultimate` on the blast radius. Follow that skill. This is not a full-map release check; for that, run `/gdp6-evalp-ultimate` directly.

Include `/gdp5-evalp-feel-fun` and `/gdp4-more-fun` in a containing flow only when the feel-fun setting is true. A direct call of those skills still runs. Light headless-only skips feel-fun, perf, and visual.

Under `# Final todo & conclusion`, check that the todos are done. Run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## fail and fix

When a playtest or eval finds issues, main spawns one `worker` agent to fix them, then the matching playtester or eval runs again. The loop ends on pass, unfixable, cannot playtest, or a declared cap. If a mutating attempt broke a game that used to play at the checkpoint, restore first. Follow `docs/for-agent/edit-checkpoint.md`. After a fix that edited the game or the maps, output `/gdp2-what-happened` and name which eval or playtest the table belongs to. Recompute the blast radius after every edit.

Ultimate's playtest-edit order still applies: feature, then system, then feel-fun when on, then visual, then logic, then perf, then `/gdp6-evalp-full`, then `/gdp5-eval-code`. If feel-fun is off, visual still runs, after system and before logic. Do not skip ahead in that edit order. Runs stay serial: one playtester at a time, one worker at a time. Scan evals stay on the calling thread.

In a light through ultimate hook, any early exit that still finishes that containing flow still runs `/gdp5-eval-code` before cleanup. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Loop that code eval until it passes, is unfixable, or hits a declared cap. Then run comment sicko if this run includes it, then cleanup, then go on with that earlier outcome. That is not a full pass. Ultimate may skip later playtest stages after cannot playtest or unfixable, but it still runs code eval before cleanup.

Finish the outer wrap-up and leave the game working. A finish after cannot playtest or unfixable, or after a hook without a full pass of that hook, is not a verified task. Before release, run `/gdp6-evalp-ultimate` as a distinct full-map call.

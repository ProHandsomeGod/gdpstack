---
name: game-dev-mode
description: Run the outer gdpstack playbook for a game task. Optional inner /poteto-mode when the effort gate says to and pstack is available. Use for /game-dev-mode, or when starting main-thread game work after setup.
disable-model-invocation: true
---

# game-dev-mode

Run this in the game project, not in the gdpstack plugin folder. This skill is the outer gdpstack playbook, the counterpart to `/poteto-mode`. It owns the outer loop. Direct `/gdp*` commands still run their own skill procedures. This skill does not open a PR of its own. Opening a PR stays inside the untouched `/poteto-mode` playbook when that inner loop ran.

Follow the project rule at `.cursor/rules/gdpstack.mdc` for in-task edit rules, user project rules, hook isolation, single-thread editing, and run-cleanup. Do not invent MCP APIs.

## roles

Three roles. Do not let one agent play two roles in the same run.

- **Main** only delegates. It writes the section headings for `/gdp2-what-happened`, then publishes that report from worker and reviewer notes. It does not rewrite those sections. It does not review verdicts, and it does not edit the game, the maps, or the project files. Main owns scheduling.
- **Worker** is the `worker` plugin agent (`agents/worker.md`). Main spawns it for the assigned task, for map patches, and for hook fixes. It reads settings, project-rules, and the project `.mdc` on spawn, then does the work. It calls `/poteto-mode` only when the effort gate says to, and only when pstack is available. Any agent that may edit is single-threaded. Only one editing worker runs at a time, including during the inner `/poteto-mode` loop.
- **Reviewer** is the eval and playtest path, including `playtester` where a playtest skill already uses it. Verdicts only. No edits. Author-then-fresh-verifier still applies. Only both verdicts together are a pass.

## read settings and project rules

This is the first step of the outer playbook, before main spawns `worker`.

Main reads `.cursor/gdpstack/settings.md`. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults (feel-fun eval and edits: false; main thread effort: medium) and say so.

Main reads `.cursor/gdpstack/project-rules.md`. If the file is missing or empty, there are no extra user rules. User rules add constraints. They cannot waive gdpstack gates.

Main also reads `.cursor/rules/gdpstack.mdc` for the in-task edit rules, hook isolation, and run-cleanup, so the spawn brief can name the effort gate and the constraints.

The `worker` agent must read the same three files again on spawn, before any edit. A spawned agent does not inherit main's context.

## do the task

Main spawns one `worker` agent. Editing stays single-threaded. Put the assigned task, the effort gate result, and whether pstack is available in the spawn brief.

The worker follows project-rules and the gdpstack in-task rules. Effort gate for `/poteto-mode`, only when pstack is available:

- light: do not call `/poteto-mode`. The worker does the task without `/poteto-mode`.
- medium or full: call `/poteto-mode` when the task is not an easy fast task.
- ultimate: always call `/poteto-mode`.

An easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. Any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task.

If pstack is missing, or the gate says no, the worker does the task without `/poteto-mode`.

Before calling `/poteto-mode`, the worker writes `.cursor/gdpstack/inner-loop.md`. While that file exists, do not run `/gdp2-what-happened`, the incremental map patch, or the effort hook from this outer playbook. After the child returns, the worker deletes the marker. Leave the `/poteto-mode` playbook intact, including its verify step and Opening a PR.

## outer wrap-up

Only after the worker returns and `.cursor/gdpstack/inner-loop.md` is gone.

1. Main writes the section headings for `/gdp2-what-happened`, then publishes that report from notes. Follow that skill. If nothing was edited, say so and stop that skill; do not invent rows.
2. A worker patches affected map entries. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout.
3. Then the effort hook:
   - light: stop after the change table and the map patch. Do not run an eval or playtest hook.
   - medium: run `/gdp6-evalp-medium` on the blast radius. Follow that skill and `docs/for-agent/verify-playtest.md`.
   - full: run `/gdp6-evalp-full`. Follow that skill.
   - ultimate: run `/gdp6-evalp-ultimate`. Follow that skill.

Include `/gdp5-playtest-feel-fun` and `/gdp4-more-fun` in a containing flow only when the feel-fun setting is true. A direct call of those skills still runs.

## fail and fix

When a reviewer finds issues, main spawns one `worker` agent to fix them, then reviewers run again. The loop ends on pass, unfixable, cannot playtest, or a declared cap. If a mutating attempt broke a game that used to play at the checkpoint, restore first. Follow `docs/for-agent/edit-checkpoint.md`.

Scan-only evals and playtest reviewers may run in parallel. Ultimate's playtest-edit order still applies: feature, then system, then feel-fun when on, then logic, then perf, then `/gdp6-evalp-full`. Within a stage, parallel is ok. Do not skip ahead in that edit order. Before driving the game, follow the `playtest-busy.md` gate in `docs/for-agent/verify-playtest.md`.

Finish the outer wrap-up and leave the game working. A finish after cannot playtest, or after a hook without a full pass of that hook, is not a verified task. Before release, run `/gdp6-evalp-ultimate`.

---
name: gdp4-auto-improve
description: auto improve a game. rules only input. edit freely.
---

# auto improve

Run this in the game project, not in the gdpstack plugin folder. This skill lets a subagent decide how to improve the game. Give that subagent only the rules, except when `/game-dev-mode` calls it and also passes a concise list of the assigned tasks. A user can also run it alone.

When this skill is a distinct job, the invoking thread is main for that run and delegates the edit job to `worker`. Follow `docs/for-agent/coordinator.md`. Main does not do the long edit in-thread.

## minimal input

Pass only:

- paths to `.cursor/gdpstack/project-rules.md` and `.cursor/gdpstack/edit-rules.md`
- when `/game-dev-mode` called this skill, a concise list of the assigned tasks

Do not pass a previous loop's results. Do not pass other information this job does not need. The assigned-task list reminds the subagent of this run's purpose, so its edits do not undo what the user asked.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Defaults when no scope is declared:

- **Direct call.** Full project.
- **Call from `/game-dev-mode`.** Blast radius.

Stay inside that scope. Recompute the blast radius after every edit when the run is blast-radius scoped.

## before you edit

Read project-rules and edit-rules. When `/game-dev-mode` passed the assigned-task list, keep those tasks intact. Call `/gdp2-view-feature-map`, `/gdp2-view-inventory`, and `/gdp2-view-system-map` if you need the current indexes.

## improve

The worker decides how to improve the game. It may change real play, polish, structure, or content inside the scope. Leave the game working: it launches and is playable.

Follow `.cursor/gdpstack/edit-rules.md`. A new system must be added to the systems map before it is written. A new reusable object must be added to the inventory when you make it. Do not invent MCP APIs.

Before a mutating edit, take one snapshot and follow `docs/for-agent/edit-checkpoint.md`. If the attempt broke a game that used to play at the checkpoint, restore first.

## after the edit

When the final tree is settled, call `/gdp2-what-happened` so the change table is presented. If a checkpoint was restored, report only the changes that remain. Then, if the change adds or changes features, systems, or reusable objects, patch only those entries and their index path; follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout.

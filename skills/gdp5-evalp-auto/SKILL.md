---
name: gdp5-evalp-auto
description: auto eval or playtest a game project. minimal input. eval-edit loop.
---

# auto evalp

Run this in the game project, not in the gdpstack plugin folder. This skill lets a subagent decide how to eval or playtest the project. Give that subagent minimal input only. It may playtest in any way, including when `/gdp6-evalp-light` calls it. A user can also run it alone.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Auto evalp`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Do not fix named issues on main.

## minimal input

Pass only what this subagent needs for its job:

- the check: auto eval or playtest this scope, and fix named issues until a direct pass
- the scope
- paths to project-rules, edit-rules, and the maps when those paths matter for the check
- launch and controls from `verify-<game>` when the subagent may playtest
- when `/game-dev-mode` called this skill, a concise list of the assigned tasks

Do not pass a previous loop's results. Do not pass other information this job does not need.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Defaults when no scope is declared:

- **Direct call.** Full project.
- **Call from `/game-dev-mode` or a gdp6 flow.** The scope that caller named.

Stay inside that scope. Recompute the blast radius after every edit when the run is blast-radius scoped.

## each round

Spawn an owning eval-and-fix subagent. Use `playtester` when the subagent chooses to playtest. Use a Task subagent when it chooses a code or artifact eval. That subagent decides how to eval or playtest. On named issues, it edits the fix itself and re-evals until it judges the check done. Follow `docs/for-agent/verify-playtest.md`.

After that subagent finishes, spawn a new owning subagent. The loop ends on a direct pass with no fix, or on unfixable, cannot playtest, or a declared cap.

After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names that the table belongs to this skill. Recompute blast radius when the caller is blast-radius scoped.

Leave the game working: it launches and is playable.

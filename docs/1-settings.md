# settings

two project settings live at `.cursor/gdpstack/settings.md`. change them with `/gdp1-settings`.

user project rules live at `.cursor/gdpstack/project-rules.md`. setup writes that file only when it is missing, and never overwrites it. `/gdp1-settings` shows the path and the current text, and can help edit that file when you ask: it asks first, writes concise, keeps every request, drops a rule only if you said to remove it, and never silently rewrites. a missing or empty file means no extra user rules. user rules add constraints. they cannot waive gdpstack gates.

- feel fun eval and edits in every flow that contains them:
  - true or false.
  - default false.
- main thread effort: minimal, light, medium, full, or ultimate.
  - minimal: after the task-done check, `/gdp2-what-happened`, and the map patch, no gdp6 playtest hook. the final task-and-rules check in `/game-dev-mode` still runs `/gdp5-eval-rules` on the blast radius. never call `/poteto-mode`.
  - light: after the task, `/gdp6-evalp-light` on the blast radius. never call `/poteto-mode`.
  - medium: after the task, `/gdp6-evalp-medium` on the blast radius. call `/poteto-mode` when pstack is available and the task is not an easy fast task.
  - full: after the task, `/gdp6-evalp-full` on the blast radius. call `/poteto-mode` when pstack is available and the task is not an easy fast task.
  - ultimate: after the task, `/gdp6-evalp-ultimate` on the blast radius. always call `/poteto-mode` when pstack is available. a distinct `/gdp6-evalp-ultimate` call stays a full-map pre-release check.
  - default full.
- project rules, settings.

an easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task. if pstack is missing, the worker agent always does the task without `/poteto-mode`.

from `/game-dev-mode`, light through ultimate are blast-radius scoped unless the user declared a scope. a declared scope wins. recompute the blast radius after every edit, including inside eval and playtest loops. distinct skill calls with no declared scope still use the whole project.

when feel fun is off, those flows skip the feel fun evalp and `/gdp4-more-fun`. you can still call `/gdp5-evalp-feel-fun` or `/gdp4-more-fun` directly.

`/game-dev-mode` reads these settings, project-rules, edit-rules, and the project `.mdc` before it spawns the `worker` agent. the worker reads settings, project-rules, and edit-rules again on spawn before it edits. see [work flow](1-work-flow.md).

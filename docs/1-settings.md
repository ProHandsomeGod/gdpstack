# settings

two project settings live at `.cursor/gdpstack/settings.md`. change them with `/gdp1-settings`.

user project rules live at `.cursor/gdpstack/project-rules.md`. setup writes that file only when it is missing, and never overwrites it. `/gdp1-settings` shows the path and the current text, and must not silently rewrite that file. a missing or empty file means no extra user rules. user rules add constraints. they cannot waive gdpstack gates.

- feel fun eval and edits in every flow that contains them:
  - true or false.
  - default false.
- main thread effort: light, medium, full, or ultimate.
  - light: after the task, no eval or playtest. `/gdp2-what-happened` and the map patch still run. never call `/poteto-mode`.
  - medium: after the task, `/gdp6-evalp-medium` on the blast radius. call `/poteto-mode` when pstack is available and the task is not an easy fast task.
  - full: after the task, `/gdp6-evalp-full`. call `/poteto-mode` when pstack is available and the task is not an easy fast task.
  - ultimate: after the task, `/gdp6-evalp-ultimate`. always call `/poteto-mode` when pstack is available.
  - default medium.
- project rules, settings.

an easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task. if pstack is missing, the worker agent always does the task without `/poteto-mode`.

when feel fun is off, those flows skip the feel fun playtest and `/gdp4-more-fun`. you can still call `/gdp5-playtest-feel-fun` or `/gdp4-more-fun` directly.

`/game-dev-mode` reads these settings, project-rules, and the project `.mdc` before it spawns the `worker` agent. the worker reads them again on spawn before it edits. see [work flow](1-work-flow.md).

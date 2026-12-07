# settings

project file: `.cursor/gdpstack/settings.md`. if the file is missing or a key is invalid, use the defaults and say so.

user project rules: `.cursor/gdpstack/project-rules.md`. if missing or empty, there are no extra user rules. the `worker` agent, and main in `/game-dev-mode`, must read that file, this settings file, and the project `.mdc` before work. workers must follow that file and the gdpstack rules. user rules add constraints. they cannot waive gdpstack gates: eval and playtest hooks, cannot playtest, unfixable, checkpoints, hook isolation, and single-thread editing.

allowed values and defaults:

- `feel-fun eval and edits`: `true` or `false`. default `false`.
- `main thread effort`: `light`, `medium`, `full`, or `ultimate`. default `medium`.

file shape:

```
# gdpstack settings

feel-fun eval and edits: false
main thread effort: medium
```

effort gate for `/poteto-mode` (only when pstack is available), at "do the task":

- light: never call `/poteto-mode`. the worker agent does the task without `/poteto-mode`.
- medium or full: call `/poteto-mode` when the task is not an easy fast task.
- ultimate: always call `/poteto-mode`.

an easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task. if pstack is missing, the worker agent always does the task without `/poteto-mode`.

before calling `/poteto-mode`, the worker writes `.cursor/gdpstack/inner-loop.md`. while that file exists, do not run `/gdp2-what-happened`, the map patch, or the effort hook. after the child returns, delete the marker. Opening a PR happens only on the original task. later poteto runs still verify, and they do not open a PR. `/game-dev-mode` then runs the outer wrap-up. the project `.mdc` does not auto-run that hook.

effort, after `/gdp2-what-happened` and the incremental map patch (`/game-dev-mode` outer wrap-up only):

- light: no post-task eval or playtest. checkpoints and in-task rules still apply.
- medium: the shared playtest set on the blast radius (existing expansion rules). that set is `/gdp6-evalp-medium`.
- full: `/gdp6-evalp-full`.
- ultimate: `/gdp6-evalp-ultimate`.

when `feel-fun eval and edits` is false, containing flows skip `/gdp5-playtest-feel-fun` and `/gdp4-more-fun`: `/game-dev-mode` at medium, full, or ultimate, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate`. light has no post-task playtest hook, so the flag does not add one. a direct user call of `/gdp5-playtest-feel-fun` or `/gdp4-more-fun` still runs.

`/gdp1-settings` asks and writes `settings.md`. it shows the project-rules path and current text, and must not silently rewrite that file. `/gdp1-setup` creates `settings.md` and `project-rules.md` with defaults only if each is missing, and never overwrites existing settings or project-rules.

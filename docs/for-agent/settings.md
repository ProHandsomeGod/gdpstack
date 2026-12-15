# settings

project file: `.cursor/gdpstack/settings.md`. if the file is missing or a key is invalid, use the defaults and say so.

user project rules: `.cursor/gdpstack/project-rules.md`. if missing or empty, there are no extra user rules. the `worker` agent, and main in `/game-dev-mode`, must read that file, this settings file, and `.cursor/gdpstack/edit-rules.md` before work. main also reads the project `.mdc` for always-on pointers. workers follow edit-rules and project-rules; they do not need the whole `.mdc` for those edit constraints. user rules add constraints. they cannot waive gdpstack gates: eval and playtest hooks, cannot playtest, unfixable, checkpoints, hook isolation, and single-thread editing.

allowed values and defaults:

- `feel-fun eval and edits`: `true` or `false`. default `false`.
- `main thread effort`: `minimal`, `light`, `medium`, `full`, or `ultimate`. default `full`.

file shape:

```
# gdpstack settings

feel-fun eval and edits: false
main thread effort: full
```

effort gate for `/poteto-mode` (only when pstack is available), at "do the task":

- minimal or light: never call `/poteto-mode`. the worker agent does the task without `/poteto-mode`.
- medium or full: call `/poteto-mode` when the task is not an easy fast task.
- ultimate: always call `/poteto-mode`.

an easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task. if pstack is missing, the worker agent always does the task without `/poteto-mode`.

before calling `/poteto-mode`, the worker writes `.cursor/gdpstack/inner-loop.md`. while that file exists, do not run `/gdp2-what-happened`, the map patch, or the effort hook. after the child returns, delete the marker. Opening a PR happens only on the original task. later poteto runs still verify, and they do not open a PR. `/game-dev-mode` then runs the outer wrap-up. the project `.mdc` does not auto-run that hook.

effort, after `/gdp2-what-happened` and the incremental map patch (`/game-dev-mode` outer wrap-up only):

- minimal: no gdp6 post-task eval or playtest. the final task-and-rules check in `/game-dev-mode` still runs `/gdp5-eval-rules` on the blast radius. checkpoints and in-task rules still apply. this is the old light behavior.
- light: `/gdp6-evalp-light` on the blast radius.
- medium: `/gdp6-evalp-medium` on the blast radius.
- full: `/gdp6-evalp-full` on the blast radius.
- ultimate: `/gdp6-evalp-ultimate` on the blast radius.

from `/game-dev-mode`, light through ultimate are blast-radius scoped, including ultimate, unless the user declared a scope. a declared scope wins. recompute the blast radius after every edit, including edits inside eval and playtest loops. a distinct (direct) call of a `/gdp6-evalp-*` skill with no declared scope still uses the whole project / full map. `/gdp6-evalp-ultimate` on a distinct call stays a full-map pre-release check.

when `feel-fun eval and edits` is false, containing flows skip `/gdp5-evalp-feel-fun` and `/gdp4-more-fun`: `/game-dev-mode` at light, medium, full, or ultimate, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate`. minimal has no post-task playtest hook, so the flag does not add one. a direct user call of `/gdp5-evalp-feel-fun` or `/gdp4-more-fun` still runs.

`/gdp1-settings` asks and writes `settings.md`. it also helps edit `project-rules.md`: ask first, write concise, keep every request, drop a rule only if the user said to remove it, never silently rewrite. user project rules still cannot waive gdpstack gates. `/gdp1-setup` creates `settings.md` and `project-rules.md` with defaults only if each is missing, and never overwrites existing settings or project-rules. existing project `settings.md` values are left alone; new defaults apply to docs, skills, and templates for new setups only.

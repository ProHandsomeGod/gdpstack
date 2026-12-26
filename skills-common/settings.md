# settings

project file: `.gdpstack/rules/settings.md`.
user project rules: `.gdpstack/rules/project-rules.md`. if missing, there are no extra user rules.

allowed values and defaults:
- `feel-fun eval`: `true` or `false`. default `false`.
- `effort`: `minimal`, `light`, `medium`, `full`, or `ultimate`. default `light`.

file shape:
```
# gdpstack settings

feel-fun eval: false
effort: light
```

effort gate for `/poteto-mode` (when pstack is available):
- minimal or light: never call `/poteto-mode`.
- medium or full: call `/poteto-mode` when the task is not easy.
- ultimate: always call `/poteto-mode`.

before calling `/poteto-mode`, writes `.gdpstack/inner-loop.md`. after the child returns, delete the marker. Do not open a PR.

effort, after `/gdp2-what-happened` and the incremental map patch (`/game-dev-mode` outer wrap-up only):
- minimal: no post-task playtest. checkpoints and in-task rules still apply.
- light: `/gdp6-evalp-light` on the blast radius.
- medium: `/gdp6-evalp-medium` on the blast radius.
- full: `/gdp6-evalp-full` on the blast radius.
- ultimate: `/gdp6-evalp-ultimate` on the blast radius.

recompute the blast radius after every edit, including edits inside eval and playtest loops. a direct call of a `/gdp6-evalp-*` skill with no declared scope uses the whole project. a user-declared scope on a direct evalp call wins for that call.

when `feel-fun eval and edits` is false, containing flows skip `/gdp5-evalp-feel-fun` and `/gdp4-more-fun`. a direct user call of `/gdp5-evalp-feel-fun` or `/gdp4-more-fun` still runs.

`/gdp1-settings` asks and writes `settings.md`. it also helps edit `project-rules.md`: ask first, write concise, keep every request, never silently rewrite.

`/gdp1-setup` creates `settings.md` and `project-rules.md` with defaults if each is missing, and never overwrites existing settings or project-rules.

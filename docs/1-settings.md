# settings

change them with `/gdp1-settings`, settings at `<project folder>/.gdpstack/rules/settings.md`. 

## options

| settings | option/`*default*` |
|:---|:---|
| auto fun eval & edit | true/`*false*` |
| efforts | minimal/`*light*`/medium/full/ultimate |
| user's project rules | `<project_folder>.gdpstack/rules/project-rules.md` |

## descriptions

auto fun eval & edit:
- when feel fun is off, skip the feel fun eval and fun improvement.
- you can still call `/gdp5-evalp-feel-fun` or `/gdp4-more-fun` directly.

efforts:
- game dev mode: on blast radius
- project eval skills: on full project or user's input scope.
---
- minimal: only the task (with output what happened, update maps).
- light: after the task, light eval.
- medium: after the task, medium eval. call `/poteto-mode` when pstack is available and the task is not easy.
- full: after the task, full eval. call `/poteto-mode` when pstack is available and the task is not easy.
- ultimate: after the task, ultimate eval. always call `/poteto-mode` when pstack is available.

user's project rules:
- edit the file: at `<project folder>/.gdpstack/rules/project-rules.md`.

## ex

- `/game-dev-mode` reads these settings, project-rules, edit-rules, and the project `.mdc`.
- subagents reads settings, project-rules, and edit-rules again before it edits.

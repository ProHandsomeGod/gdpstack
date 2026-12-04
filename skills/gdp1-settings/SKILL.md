---
name: gdp1-settings
description: Ask for gdpstack project settings and write them to .cursor/gdpstack/settings.md. Show project-rules. Use for /gdp1-settings, or when changing feel-fun-in-flows or main-thread effort.
disable-model-invocation: true
---

# settings

Run this in the game project you want to work on, not in the gdpstack plugin folder. This skill asks for two project settings and writes `.cursor/gdpstack/settings.md`. It shows `.cursor/gdpstack/project-rules.md` and must not silently rewrite that file. It does not write the always-applied `.mdc`. Re-run `/gdp1-setup` when the plugin rule template or project-level slots change; this skill does not regenerate that rule.

Allowed values, defaults, and what each setting does are in `docs/for-agent/settings.md`. Do not invent a GUI.

## observe first

If `.cursor/gdpstack/settings.md` already exists, read it and show the current values. If the file is missing or a key is invalid, start from the defaults and say so. Defaults are feel-fun eval and edits false, and main thread effort medium.

Also show the path `.cursor/gdpstack/project-rules.md` and its current text. If that file is missing or empty, say there are no extra user rules. Do not rewrite project-rules from this skill.

## ask

Ask the user both questions. Do not change settings without asking.

1. Feel-fun eval and edits included in every flow that contains them: true or false. Default false.
2. Main thread effort: light, medium, full, or ultimate. Default medium.
   - light: after the task there is no eval or playtest. Still run `/gdp2-what-happened` and the incremental map patch after related edits. Never call `/poteto-mode`. Checkpoints and in-task rules still apply.
   - medium: after the task, all playtests as one shared set on the blast radius (feature, system, perf, and logic; plus feel-fun only if the feel-fun setting is true). Call `/poteto-mode` when pstack is available and the task is not an easy fast task.
   - full: after the task, run `/gdp6-evalp-full`. Call `/poteto-mode` when pstack is available and the task is not an easy fast task.
   - ultimate: after the task, run `/gdp6-evalp-ultimate`. Always call `/poteto-mode` when pstack is available.

An easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. Any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task.

## write

Create `.cursor/gdpstack/` if needed. Write `.cursor/gdpstack/settings.md` with the answers, in this shape:

```
# gdpstack settings

feel-fun eval and edits: false
main thread effort: medium
```

Use lowercase typography in the file. Write only the keys and values the user confirmed. Do not rewrite `project-rules.md`.

Then confirm the path and the values you wrote, remind the user of the project-rules path, and point them to `/game-dev-mode` as the outer playbook.

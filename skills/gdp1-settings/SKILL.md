---
name: gdp1-settings
description: Ask for gdpstack project settings and write them to .cursor/gdpstack/settings.md. Help edit project-rules when asked. Use for /gdp1-settings, or when changing feel-fun-in-flows, main-thread effort, or project rules.
disable-model-invocation: true
---

# settings

Run this in the game project you want to work on, not in the gdpstack plugin folder. This skill asks for project settings and writes `.cursor/gdpstack/settings.md`. It can also help edit `.cursor/gdpstack/project-rules.md` when the user asks. It does not write the always-applied `.mdc`. Re-run `/gdp1-setup` when the plugin rule template or project-level slots change; this skill does not regenerate that rule.

Allowed values, defaults, and what each setting does are in `docs/for-agent/settings.md`. Do not invent a GUI.

## observe first

If `.cursor/gdpstack/settings.md` already exists, read it and show the current values. If the file is missing or a key is invalid, start from the defaults and say so. Defaults are feel-fun eval and edits false, and main thread effort full.

Also show the path `.cursor/gdpstack/project-rules.md` and its current text. If that file is missing or empty, say there are no extra user rules.

## ask settings

Ask the user both questions. Do not change settings without asking.

1. Feel-fun eval and edits included in every flow that contains them: true or false. Default false.
2. Main thread effort: minimal, light, medium, full, or ultimate. Default full.
   - minimal: after the task there is no eval or playtest. Still run `/gdp2-what-happened` and the incremental map patch after related edits. Never call `/poteto-mode`. Checkpoints and in-task rules still apply. This is the old light behavior.
   - light: after the task, run `/gdp6-evalp-light` on the blast radius. Never call `/poteto-mode`.
   - medium: after the task, run `/gdp6-evalp-medium` on the blast radius. Call `/poteto-mode` when pstack is available and the task is not an easy fast task.
   - full: after the task, run `/gdp6-evalp-full` on the blast radius. Call `/poteto-mode` when pstack is available and the task is not an easy fast task.
   - ultimate: after the task, run `/gdp6-evalp-ultimate` on the blast radius. Always call `/poteto-mode` when pstack is available. A distinct `/gdp6-evalp-ultimate` call stays a full-map pre-release check.

An easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. Any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task.

## write settings

Create `.cursor/gdpstack/` if needed. Write `.cursor/gdpstack/settings.md` with the answers, in this shape:

```
# gdpstack settings

feel-fun eval and edits: false
main thread effort: full
```

Use lowercase typography in the file. Write only the keys and values the user confirmed. Do not overwrite an existing project settings file with defaults unless the user asked to reset it; this skill writes the values the user confirmed for this ask.

Then confirm the path and the values you wrote.

## project rules edit

Ask before any project-rules edit. Do not silently rewrite `.cursor/gdpstack/project-rules.md`.

When the user asks to add, change, or remove project rules:

1. Ask what to change.
2. Write concise rules. Keep every request the user already has in that file.
3. Drop a rule only if the user said to remove it.
4. Remind them that user rules add constraints and cannot waive gdpstack gates.

If the file is missing and the user asked to add rules, create it with the same starter header `/gdp1-setup` uses, then append the new rules.

## after

Remind the user of the settings path and the project-rules path, and point them to `/game-dev-mode` as the outer playbook.

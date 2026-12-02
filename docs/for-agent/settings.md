# settings

project file: `.cursor/gdpstack/settings.md`. if the file is missing or a key is invalid, use the defaults and say so.

allowed values and defaults:

- `feel-fun eval and edits`: `true` or `false`. default `false`.
- `main thread effort`: `light`, `medium`, `full`, or `ultimate`. default `medium`.

file shape:

```
# gdpstack settings

feel-fun eval and edits: false
main thread effort: medium
```

effort, after `/gdp2-what-happened` and the incremental map patch:

- light: no post-task eval or playtest. checkpoints and in-task rules still apply.
- medium: the shared playtest set on the blast radius (existing expansion rules). that set is `/gdp6-evalp-medium`.
- full: `/gdp6-evalp-full`.
- ultimate: `/gdp6-evalp-ultimate`.

when `feel-fun eval and edits` is false, containing flows skip `/gdp5-playtest-feel-fun` and `/gdp4-more-fun`: the main thread at medium, full, or ultimate, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate`. light has no post-task playtest hook, so the flag does not add one. a direct user call of `/gdp5-playtest-feel-fun` or `/gdp4-more-fun` still runs.

`/gdp1-settings` asks and writes the file. `/gdp1-setup` creates it with defaults only if it is missing, and never overwrites existing settings.

# coordinator

shared main-thread duties for any multi-job gdpstack flow. skills may point here instead of pasting the same long rules. agent procedure stays in `docs/for-agent/` and in the skill. do not point agents at numbered `docs/N-*.md` files for procedure.

also follow [settings](settings.md), [verify playtest](verify-playtest.md), and [edit checkpoint](edit-checkpoint.md). new comments are banned when writing code (`.cursor/gdpstack/edit-rules.md` and `agents/worker.md`).

## which flows

any flow with multiple distinct jobs follows these rules. that includes `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, `/gdp6-evalp-ultimate`, and any other multi-stage skill (example: a playtest skill run alone that owns an eval-and-fix loop). the invoking thread is main for that run.

## main-thread duties

main only does these jobs:

- writes a plain Markdown `# heading` immediately on entering each state, before any thinking or prose for that state, so the user can see the current state and where `/gdp2-what-happened` tables sit in the run
- after the rules read, copies the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). do not paste the full checklist under the chat `# Todo` heading. the `# Todo` heading may still mark that phase
- confirms macro direction (settle overall plan: scope, effort, and what is on the list; not do the work or load large diffs)
- delegates
- outputs `/gdp2-what-happened` to the user
- at the end, checks that the todos are done. in `/game-dev-mode`, after that check, after all eval and playtest loops, and before cleanup, spawn a fresh subagent that checks both whether the user's assigned tasks are all done and whether edits follow gdpstack edit-rules and project-rules (`/gdp5-eval-rules`, blast radius unless a scope was declared). that subagent runs the eval-and-fix loop from [verify playtest](verify-playtest.md). if either check fails, that subagent edits the fix itself. then spawn a new subagent that checks both again. the loop ends on a direct pass with no fix, or on unfixable, cannot playtest, or a declared cap

if a todo ends as cannot playtest, unfixable, or a declared cap, main may close that todo with that outcome. the final check is not stuck waiting for a pass.

main controls the flow. main does not run heavy work. heavy work includes headless play, scan evals, and the code optimization pass before playtest. main does not rerun a headless check after a subagent returns. a direct pass from a subagent is enough.

large or distinct jobs go to subagents:

- `worker` for the assigned task, map patches, ultimate's map update stage, and long edit skills when they are a distinct job outside an eval-and-fix loop (`/gdp4-trash-clean` when run alone)
- `playtester` as the owning eval-and-fix subagent for a playtest check
- a Task subagent with the skill procedure as the owning eval-and-fix subagent for a scan eval, code eval, or rules eval

do not let one agent play two roles in the same run. keep hook isolation, single-thread editing, go-on / cannot playtest / unfixable / declared caps, restore-first, feel-fun gating, and "do not invent MCP APIs". runs stay serial: one owning eval-and-fix subagent at a time, and only one editing agent at a time.

when a long edit skill is run alone as one distinct job and is not inside an eval-and-fix loop, the invoking thread still delegates that job to `worker`.

## headings

write each state's `# heading` immediately on entering that state, before any thinking or prose for that state.

`# Settings and rules` / `# Settings & rules` displays gdpstack pre-task rules and user-defined settings and rules in a very concise list. only display rules that may affect the current run.

when several evals or several playtests share a section, use `# Eval x & y` or `# Playtest x & y`. before a `/gdp2-what-happened` table, name which eval or playtest that table belongs to. eval and playtest may share a heading when that run batches them.

`/game-dev-mode` (agent may add or change sections depending on context):

- `# Settings & rules`
- `# Todo`
- `# Main tasks`
- `# Map updates`
- `# Eval [what]` or `# Playtest [what]` for each eval or playtest, or `# Eval x & y` / `# Playtest x & y` when several share a section
- `# Final todo & conclusion`

`/gdp6-evalp-light` and `/gdp6-evalp-medium`:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` when that skill has an eval batch
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code` for `/gdp5-eval-code`
- `# Eval rules` for `/gdp5-eval-rules` after code eval
- `# Final todo & conclusion`

`# Playtest set` is the stage those skills already have for the shared playtest group: feature, system, visual, perf, and logic, plus feel-fun when that setting is true. skip `# Playtest feel & fun` when feel-fun is false. light skips feel-fun, perf, and visual when headless-only.

`/gdp6-evalp-full`:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code`
- `# Eval rules`
- `# Final todo & conclusion`

`/gdp6-evalp-ultimate`:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval playtest full`
- `# Eval code`
- `# Eval rules`
- `# Final todo & conclusion`

a playtest skill run alone:

- `# Settings and rules`
- `# Todo`
- `# Playtest loop [number]`
- `# Final todo & conclusion`

`/gdp2-what-happened` after a fix that edited the game or the maps. name which eval or playtest the table belongs to when more than one is in the section. keep the per-stage tables. at the conclusion of `/game-dev-mode`, and at the conclusion of each gdp6 skill when that skill runs alone, also print every what-happened row from the whole run. columns stay what changed, purpose, and blast radius. rows stay in run order, tables separated by section sub headings.

## spawn brief

main does not pre-decide `/poteto-mode`. the brief names the task, the effort level (`minimal` | `light` | `medium` | `full` | `ultimate`), whether pstack is available, whether this job is the original task (so the worker knows whether Opening a PR is in scope), and the scope when the user declared one. do not put the effort-gate result in the brief.

## reading flow

main and each spawned agent read what they need, because a spawned agent does not inherit context. keep map reads before any edit.

before any edit, workers and owning eval-and-fix subagents that edit read `.cursor/gdpstack/edit-rules.md`, plus settings and project-rules. they do not need the whole `.cursor/rules/gdpstack.mdc` for those edit rules.

spawned playtesters and workers still read what they need on spawn.

eval skills must not read whole map trees, including `leaves/`, unless that job needs them. completeness repair and a full-map reconcile may still read the whole tree. a scoped check starts at the index and opens only the path it needs.

## agent communication

main-to-sub and sub-to-main is very concise. do not copy large chunks of words, code, or logs. when a pointer is needed, give a file path and line numbers; a git diff when necessary. every subagent replies to main in very concise notes, plus a git diff when that is necessary. they must not reply with long errors, debug logs, or other long unnecessary context.

## outputs to the user

for every output to the user, including `/gdp2-what-happened`: no jargon unless really necessary, and speak coherently. state simply and concisely, sometimes wittily, like one human talking to another. do not turn the report into a joke. do not invent a new table format if one already exists.

`/gdp2-what-happened` columns: what changed says from [original] to [after edit]; purpose says why in plain words; blast radius names which scripts, scenes, and other assets, and which features or systems, are affected in which part.

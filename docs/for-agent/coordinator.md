# coordinator

shared main-thread duties for any multi-job gdpstack flow. skills may point here instead of pasting the same long rules. agent procedure stays in `docs/for-agent/` and in the skill. do not point agents at numbered `docs/N-*.md` files for procedure.

also follow [settings](settings.md), [verify playtest](verify-playtest.md), and [edit checkpoint](edit-checkpoint.md). new comments are banned when writing code (project `.mdc` and `agents/worker.md`). for existing comments, `/gdp6-evalp-*` may call pstack `/no-comments` once per run when that section applies.

## which flows

any flow with multiple distinct jobs follows these rules. that includes `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, `/gdp6-evalp-ultimate`, and any other multi-stage skill (example: a playtest skill run alone that does author play, a fresh playtest, and a fix loop). the invoking thread is main for that run.

## main-thread duties

main only does these jobs:

- writes a plain Markdown `# heading` immediately on entering each state, before any thinking or prose for that state, so the user can see the current state and where `/gdp2-what-happened` tables sit in the run
- after the rules read, copies the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). do not paste the full checklist under the chat `# Todo` heading. the `# Todo` heading may still mark that phase
- confirms macro direction (settle overall plan: scope, effort, and what is on the list; not do the work or load large diffs)
- delegates
- outputs `/gdp2-what-happened` to the user
- at the end, checks that the todos are done

if a todo ends as cannot playtest, unfixable, or a declared cap, main may close that todo with that outcome. the final check is not stuck waiting for a pass.

large or distinct jobs go to subagents:

- `worker` for the assigned task, map patches, hook fixes, ultimate's map update stage, long edit skills when they are a distinct job (`/gdp4-more-fun`, `/gdp4-revamp-inventory`, `/gdp4-revamp-system`, `/gdp4-trash-clean`), and fixes of named issues
- the calling skill runs author play and scan evals (inventory, system, code-logic, code) as those skill procedures
- `playtester` for the fresh play verdict after author play

do not let one agent play two roles in the same run. keep hook isolation, single-thread editing, go-on / cannot playtest / unfixable / declared caps, restore-first, feel-fun gating, and "do not invent MCP APIs". runs stay serial: one playtester at a time, one worker at a time.

when a long edit skill is run alone as one distinct job, the invoking thread still delegates that job to `worker`.

## headings

write each state's `# heading` immediately on entering that state, before any thinking or prose for that state.

`# Settings and rules` / `# Settings & rules` displays gdpstack pre-task rules and user-defined settings and rules in a very concise list. only display rules that may affect the current run.

when several evals or several playtests share a section, use `# Eval x & y` or `# Playtest x & y`. before a `/gdp2-what-happened` table, name which eval or playtest that table belongs to. eval and playtest may share a heading when that run batches them.

`/game-dev-mode` (agent may add or change sections depending on context):

- `# Settings & rules`
- `# Todo`
- `# Main quests`
- `# Map updates`
- `# Eval [what]` or `# Playtest [what]` for each eval or playtest, or `# Eval x & y` / `# Playtest x & y` when several share a section
- `# Final todo & conclusion`

`/gdp6-evalp-light` and `/gdp6-evalp-medium`:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` when that skill has an eval batch
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code` for `/gdp5-eval-code` last
- `# Final todo & conclusion`

`# Playtest set` is the stage those skills already have for the shared playtest group: feature, system, visual, perf, and logic, plus feel-fun when that setting is true. skip `# Playtest feel & fun` when feel-fun is false. light skips feel-fun, perf, and visual when headless-only.

`/gdp6-evalp-full`:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval code`
- `# Final todo & conclusion`

`/gdp6-evalp-ultimate`:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval playtest full`
- `# Eval code`
- `# Final todo & conclusion`

a playtest skill run alone:

- `# Settings and rules`
- `# Todo`
- `# Playtest loop [number]`
- `# Final todo & conclusion`

`/gdp2-what-happened` after a fix that edited the game or the maps. name which eval or playtest the table belongs to when more than one is in the section.

comment-sicko heading, when that section runs, is `# Comment sicko`. place it after the eval and playtest work, including `/gdp5-eval-code`, and before the final check.

## spawn brief

main does not pre-decide `/poteto-mode`. the brief names the task, the effort level (`minimal` | `light` | `medium` | `full` | `ultimate`), whether pstack is available, and whether this job is the original task (so the worker knows whether Opening a PR is in scope). do not put the effort-gate result in the brief.

## reading flow

main and each spawned agent read what they need, because a spawned agent does not inherit context. keep map reads before any edit.

spawned playtesters and workers still read what they need on spawn.

eval skills must not read whole map trees, including `leaves/`, unless that job needs them. completeness repair and a full-map reconcile may still read the whole tree. a scoped check starts at the index and opens only the path it needs.

## agent communication

main-to-sub and sub-to-main is very concise. do not copy large chunks of words, code, or logs. when a pointer is needed, give a file path and line numbers; a git diff when necessary. every subagent replies to main in very concise notes, plus a git diff when that is necessary. they must not reply with long errors, debug logs, or other long unnecessary context.

## outputs to the user

for every output to the user, including `/gdp2-what-happened`: no jargon unless really necessary, and speak coherently. state simply and concisely, sometimes wittily, like one human talking to another. do not turn the report into a joke. do not invent a new table format if one already exists.

## comment sicko

new comments are banned when writing code.

for existing comments, each `/gdp6-evalp-*` skill gets a section that calls pstack `/no-comments` if pstack is available (that skill spawns Comment Sicko). do not invent a `/comment-sicko` wrapper or a fake API. if pstack is missing, skip that section.

heading is `# Comment sicko`. place it after the eval and playtest work, including `/gdp5-eval-code`, and before the final check.

a gdp6 skill runs comment-sicko only when this skill is the one the user invoked, or the gdp6 hook `/game-dev-mode` called. if this skill was called by another gdp6 skill, skip it (the outer skill runs it). when `/gdp6-evalp-ultimate` calls `/gdp6-evalp-full`, do not run that section twice in the same run.

# what happened

`/gdp2-what-happened` runs after a stage that edited the game or its maps. it does not edit. it only presents a table and stops.
main writes the section headings, then publishes the report from worker and playtester or eval notes. main does not rewrite those sections. `/game-dev-mode` runs this on the outer thread only when `.cursor/gdpstack/inner-loop.md` does not exist. the project `.mdc` does not auto-run it after every task.

call it at the end of `/gdp4-revamp-inventory`, `/gdp4-revamp-system`, `/gdp4-more-fun`, `/gdp4-trash-clean` (after isolate-to-holding or a restore; not again after confirm-delete of holding copies), and `/gdp6-evalp-ultimate` after each edit section that changed something.

from `/game-dev-mode`, call it after edits and before the post-task hook (playtest or eval, if that effort has one), only when the inner-loop marker is absent. you can also run it anytime after an edit.

```mermaid
flowchart TD
    A[after an edit stage] --> B["/gdp2-what-happened"]
    B --> C["table: what changed, purpose, blast radius"]
    C --> D[next step]
```

the table has three columns. keep it simple and concise:

- what changed: say changed from [original] to [after edit]. do not list only paths.
- purpose: why, in plain words that are easy to understand.
- blast radius: which scripts, scenes, and other assets, and which features or systems, are affected in which part. same idea as the main-thread playtest set and `/gdp5-playtest-feature`. a shared primitive expands to the full map. this table can feed the later playtest radius.

if nothing was edited in the current stage, say so and stop. do not invent rows.


at the conclusion of `/game-dev-mode`, and at the conclusion of each gdp6 skill when that skill runs alone, also print every what-happened row from the whole run. columns stay what changed, purpose, and blast radius. rows stay in run order, tables separated by section sub headings. keep the per-stage tables.

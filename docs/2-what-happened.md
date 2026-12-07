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

the table has three columns:

- what changed: paths of the files or objects that were edited, added, or removed
- purpose: why that change was made
- blast radius: scenes, scripts, autoloads, and resources touched, and which features and systems that expands to. same idea as the main-thread playtest set and `/gdp5-playtest-feature`. a shared primitive expands to the full map. this table can feed the later playtest radius.

if nothing was edited in the current stage, say so and stop. do not invent rows.

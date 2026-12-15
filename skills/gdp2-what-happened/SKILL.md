---
name: gdp2-what-happened
description: After a stage that edited the game or its maps, present a table of what changed, the purpose, and the blast radius. Use for /gdp2-what-happened, or when an edit stage has just finished.
---

# what happened

Run this in the game project, not in the gdpstack plugin folder. This skill only presents what the current stage changed. Do not modify the project, and do not modify the inventory, systems map, or feature map.

Call this after every stage that edited the game or its maps. It is hooked at the end of `/gdp4-revamp-inventory`, `/gdp4-revamp-system`, `/gdp4-more-fun`, and `/gdp4-trash-clean` (after isolate-to-holding or a restore, not again after confirm-delete of holding copies). `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` call it after each edit section that changed something. `/game-dev-mode` calls it after edits and before the post-task hook (playtest or eval, if that effort has one), only when `.cursor/gdpstack/inner-loop.md` does not exist. The project `.mdc` does not auto-run this skill after every task. Main outputs this report from worker and playtester or eval notes under the run's headings. Main does not rewrite those sections. A user can also run it anytime after an edit.

## present the table

For every output to the user: no jargon unless really necessary, and speak coherently. State simply and concisely, like one human talking to another. Do not turn the report into a joke. Do not invent a new table format if one already exists. Follow `docs/for-agent/coordinator.md` when this skill is called from a multi-job flow.

If nothing was edited in the current stage, say so clearly and stop. Do not invent rows.

Main publishes the table from notes under the run's headings. Do not rewrite worker or playtester or eval content beyond placing it under those headings.

Otherwise output a markdown table with three columns:

- **what changed.** Say changed from [original] to [after edit]. Do not list only paths.
- **purpose.** Why, in plain words that are easy to understand.
- **blast radius.** Which scripts, scenes, and other assets, and which features or systems, are affected in which part. Use the same blast-radius idea as the main-thread playtest set and `/gdp5-playtest-feature`. If the change hits input, the player, a save path, or a scene change, use the full map. If the radius is uncertain, or the mapped set is small, use the full map. This table can feed the later playtest radius.

Keep the table simple and concise. Present the table and stop. Do not start a playtest, a map update, or another edit from this skill.


When `/game-dev-mode` or a gdp6 skill concludes, also print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings. Keep the per-stage tables.

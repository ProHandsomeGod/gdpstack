# gdpstack

game dev play stack, the game dev flow for any game project. ~~definitely not referencing gstack or pstack. ><~~

core ideas are project maps & improve edit quility & auto playtest eval.

## goal
achieve a high level of automation for big projects, with:
- index mapping for structure and memory control.
- systems distinction for easy edits, without reading or modifying other systems.
- systems consistency for no redundant, related share the same system.
- auto evaluation to fix issues before you notice.

The workflow involves creative editing and observed issue fixing. to ensure project safety, please use Git for version control.

### good for
- indie dev.
- 90-100% vibe coding.
- game dev project quality.
- long term projects maintenance.
- bringing legacy projects alive.
- token efficiency in long term.

## **how to use**

### one time setup
1. optional [pstack](https://github.com/cursor/plugins/tree/main/pstack): `/add-plugin pstack` -> `/setup-pstack` (if you want the `/poteto-mode` inner loop).
2. in Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import.
    - if can't import: clone repo to `~/.cursor/plugins/local/` -> reload cursor.
### per project setup
1. run `/gdp1-setup-everything` for setup. (suggested to rerun if gdpstack updated)
---
### to use
- `/game-dev-mode`, give a checkable pass or fail like "Add a double jump so the player can reach high platforms".
- `/gdp1-settings` to set effort, set auto eval/edit fun, set project rules.
- `/gdp6-evalp-full` for full gameplay eval and edit.
### some useful skills
- `/gdp1-setup-everything` when project info outdated or incorrect.
- `/gdp2-what-happened` tell you what, why, and what affected from previous edits.
- `/gdp4-revamp-inventory`, `/gdp4-revamp-system` for spaghetti codes revamping.
- `/gdp4-more-fun` enchant the game by psychology, hci, and creative fun.
- `/gdp4-trash-clean` to isolate trashes, hold for your delete by default.
- `/gdp6-evalp-ultimate` for strict and heavy gameplay eval and edit.

if you want it easy to use, just remember [`/game-dev-mode` + what you want] when editing, and `/gdp6-evalp-full` when the project or the game is a mess.

if you have a decent understanding of your project, consider reviewing the `skills` section and call them individually (could save tokens and have better results, depends on your purpose).

## work flow

after setup, start with `/game-dev-mode` + what you want:

in short, the flow is [1] prepare -> [2] edit -> [3] eval.

```mermaid
flowchart TD
    A["/game-dev-mode"] --> |"[1] prepare"| R["read settings, project rules, gdpstack rules"]
    R --> |"[2] edit"| C{"effort level? ez task? pstack available?"}
    C -->|medium / full / ultimate| D["write inner-loop.md"]
    D --> E["/poteto-mode tasks"]
    C -->|"minimal / light | ez"| E2["do the tasks"]
    E --> W["maps updates"]
    E2 --> W
    W --> |"[3] eval"| G{"effort level?"}
    G -->|minimal| I["cleanup"]
    G -->|light / medium / full / ultimate| J["evals and playtests on blast radius"]
    J -->|failed| H["fix issues"]
    H --> J
    J -->|cannot playtest| I
    J -->|"passed / done"| I
    I --> CU["finish"]
```

above is simplified flow. for more details, files in /docs:
- [[1, 2, 3] main work flow](docs/1-work-flow.md): `/game-dev-mode` outer, optional `/poteto-mode` inner.
---
- [[2, 3] map storages](docs/2-map-storage.md): how the three maps are stored when they get large.
- [[2, 3] inventory](docs/2-inventory.md): every reusable object (in Godot: node scenes, in Unity: prefabs, etc.).
- [[2, 3] systems map](docs/2-systems-map.md): every system in the project.
- [[3] feature map](docs/2-feature-map.md): how player control the game.
---
- [[2, 3] edit checkpoint](docs/1-edit-checkpoint.md): before an edit, local git snapshot; roll back if the game breaks. does not need GitHub.
- [[2, 3] what happened](docs/2-what-happened.md): after an edit, a table of what changed, the purpose, and the blast radius.
---
- [[3] verify playtest](docs/3-verify-playtest.md): `verify-<game>`, on headless then driver+video then real-time control playtest.
- [[3] feel and fun](docs/3-feel-fun.md): eval on a part, one system, or the whole game.
- [[3] light eval](docs/3-light-test.md): eval and playtest everything, only headless.
- [[3] medium eval](docs/3-medium-test.md): eval and playtest everything, prefer headless.
- [[3] full eval](docs/3-full-test.md): eval and playtest everything, headless and real time.
- [[3] ultimate eval](docs/4-ultimate.md): heavy checks and edits. you may declare loop cap when calling.
---
- [trash clean](docs/4-trash-clean.md): find unused files, isolate, playtest before and after, move sus files back if failed, pending delete if passed.

## [settings](docs/1-settings.md): `/gdp1-settings` (per project)

- auto fun eval edit: true/`*false*`.
    - set to true if you want more possibilities (i didn't say in what way :))
- efforts: minimal/light/medium/`*full*`/ultimate.
    - minimal is task only, no post-task eval or playtest.
    - with maps, medium- should use fewer token than usual in big projects.
    - ultimate if you are rich; normally, full- + sometimes [eval full/ultimate skill call] is enough.
    - from `/game-dev-mode`, light through ultimate are blast-radius scoped. distinct skill call use a full map check.
    - minimal/light never call `/poteto-mode`. medium/full call it when the task is not easy. ultimate always calls it whenever pstack is available.
- user project rules: `.cursor/gdpstack/project-rules.md`.
    - set the rules and settings of your project.

## skills (29)

### main flow (1)
- [`/game-dev-mode`](skills/game-dev-mode/SKILL.md).
### initial (5)
- [`/gdp1-setup-everything`](skills/gdp1-setup-everything/SKILL.md) for one shot setup or update (setup, proj verify, map updates).
- [`/gdp1-setup`](skills/gdp1-setup/SKILL.md) for mdc and initial setup (`.cursor/rules/gdpstack.mdc`, inventory, system map, settings, project rules).
- [`/gdp1-setup-proj-verify`](skills/gdp1-setup-proj-verify/SKILL.md) for agent gameplay setup (`.cursor/skills/verify-<game>/`).
- [`/gdp1-settings`](skills/gdp1-settings/SKILL.md) to set if flows eval and improve fun; main thread effort; edit project rules.
- [`/gdp1-help`](skills/gdp1-help/SKILL.md).
### view (4)
- [`/gdp2-view-inventory`](skills/gdp2-view-inventory/SKILL.md) to read the reusable object inventory.
- [`/gdp2-view-feature-map`](skills/gdp2-view-feature-map/SKILL.md) to read the feature map.
- [`/gdp2-view-system-map`](skills/gdp2-view-system-map/SKILL.md) to read the systems map.
- [`/gdp2-what-happened`](skills/gdp2-what-happened/SKILL.md) to table what changed, the purpose, and the blast radius after an edit.
### index (3)
- [`/gdp3-update-inventory`](skills/gdp3-update-inventory/SKILL.md) to scan the project and refresh the inventory (reusable objects).
- [`/gdp3-update-feature-map`](skills/gdp3-update-feature-map/SKILL.md) to scan the project and refresh the feature map (how to play).
- [`/gdp3-update-system-map`](skills/gdp3-update-system-map/SKILL.md) to scan the project and refresh the systems map.
### edit (4)
- [`/gdp4-revamp-inventory`](skills/gdp4-revamp-inventory/SKILL.md) to revamp reusable objects in the game.
- [`/gdp4-revamp-system`](skills/gdp4-revamp-system/SKILL.md) to revamp systems in the game so each system is written once and every related one uses it.
- [`/gdp4-more-fun`](skills/gdp4-more-fun/SKILL.md) psychology and hci adjustments, followed by general fun improvements.
- [`/gdp4-trash-clean`](skills/gdp4-trash-clean/SKILL.md) to scan for useless files, isolate them, playtest before and after, restore suspicious if failed, pending delete if passed.
    - disclaimer: protective measures are in place, 100% safety cannot be guaranteed. review if you afraid!
    - ~~ofc you can tell agent to yolo.~~
### eval playtest (9)
- [`/gdp5-eval-inventory`](skills/gdp5-eval-inventory/SKILL.md) to eval whether objects should be reusable, and whether they are flexible enough.
- [`/gdp5-eval-system`](skills/gdp5-eval-system/SKILL.md) to eval whether any system should be revamped, including similar purpose systems that should be combined.
- [`/gdp5-eval-code`](skills/gdp5-eval-code/SKILL.md) to eval whether code is correct, readable, and can be reduced without changing logic.
- [`/gdp5-playtest-feature`](skills/gdp5-playtest-feature/SKILL.md) to playtest existing features.
- [`/gdp5-playtest-system`](skills/gdp5-playtest-system/SKILL.md) to playtest all playable, visible, and hearable systems.
- [`/gdp5-playtest-perf`](skills/gdp5-playtest-perf/SKILL.md) to playtest frame time, hitches, and load spikes.
- [`/gdp5-playtest-visual`](skills/gdp5-playtest-visual/SKILL.md) to judge polish and publishable visual quality from video and images.
- [`/gdp5-evalp-logic`](skills/gdp5-evalp-logic/SKILL.md) to eval coding logics, then playtest game logics and place consistency against the feature and system maps.
- [`/gdp5-evalp-feel-fun`](skills/gdp5-evalp-feel-fun/SKILL.md) to review then playtest feel & fun.
### eval playtest edit loop: project wide (4)
- [`/gdp6-evalp-light`](skills/gdp6-evalp-light/SKILL.md) to eval inventory and systems, then headless playtests, then code eval.
- [`/gdp6-evalp-medium`](skills/gdp6-evalp-medium/SKILL.md) to eval inventory and systems, then playtest features, systems, fun, visual, logic, and performance at the same time, then code eval.
- [`/gdp6-evalp-full`](skills/gdp6-evalp-full/SKILL.md) to eval and revamp inventory and systems distinctly, then in one playtest set, playtest and edit features, systems, fun, visual, logic, and performance, and eval those metrics one by one, then code eval.
- [`/gdp6-evalp-ultimate`](skills/gdp6-evalp-ultimate/SKILL.md) to eval and playtest everything distinctly, then perform an extra full eval, then code eval.

loops on edits until [all pass] or [agent determined unfixable] as default, you may set a cap on call to prevent ~~ultra rare~~ inf loop.

## agents (2)

- [`worker`](agents/worker.md) is the editing agent for a task, a map update, or a eval fix. it reads settings and rules before it edits. Opening a PR happens only on the original task; later poteto runs still verify and do not open a PR.
- [`playtester`](agents/playtester.md) is the independent playtest verifier for every fresh playtest, including headless. it play and eval with headless, then the installed debug driver, then real-time control when available, with video recording where required.

## tested environments

this plugin was developed and tested with:
- Cursor
- Godot (with mcp)

## ex

happy game development!

---

free to use MIT license.

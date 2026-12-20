# gdpstack

game dev play stack, the game dev flow for any game project. ~~definitely not referencing gstack or pstack. ><~~

core ideas are project maps & improve edit quality & auto playtest eval.

| goals | good for |
|:---|:---|
| achieve automation for big projects, with: <ul><li> index mapping for memory control <li> systems distinction for edit without reading other systems <li> systems consistency for no redundant systems <li> custom project rules <li> auto evaluation to fix issues before you notice </li></ul> | <ul><li> indie dev <li> vibe coding <li> project quality <li> long term projects maintenance <li> bringing legacy projects alive <li> token efficiency in long term </li></ul> |

## **setup**

| one time setup |  |
|:---|:---|
| Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import | if failed: clone repo to `~/.cursor/plugins/local/` -> reload cursor |
| `/add-plugin pstack` -> `/setup-pstack` | **optional** [pstack](https://github.com/cursor/plugins/tree/main/pstack), for `/poteto-mode` inner loop |

pro tip: in any agent harness, you may ask the agent to setup for you.

| per project setup |  |
|:---|:---|
| `/gdp1-setup-everything` | initial setup, suggested to rerun if gdpstack updated |

## **how to use**

| main skills |  |
|:---|:---|
| `/game-dev-mode` | give a checkable pass or fail like "Add a double jump so the player can reach high platforms" |
| `/gdp1-settings` | set effort, set auto eval/edit fun, set project rules |
| `/gdp6-evalp-full` | full gameplay eval and edit |

pro tip: after working on a task, consider writing the related permanent features in project-rules.md, so that they won't be changed in the future.

| some useful skills |  |
|:---|:---|
| `/gdp1-setup-everything` | when project info outdated or incorrect |
| `/gdp2-what-happened` | tell you what, why, and what affected from previous edits |
| `/gdp4-revamp-inventory`, `/gdp4-revamp-system` | for spaghetti codes revamping |
| `/gdp4-more-fun` | enchant the game by psychology, hci, and creative fun |
| `/gdp4-trash-clean` | isolate trashes, hold for your delete by default |
| `/gdp6-evalp-ultimate` | strict and heavy gameplay eval and edit |

if you are goldfish, just remember [`/game-dev-mode` + what you want] when editing, and `/gdp6-evalp-full` when the project is a mess.

if you have a decent understanding of your project, consider reviewing the `skills` section and call them individually (could save tokens and better results, depends on your purpose).

## work flow

after setup, start with `/game-dev-mode` + what you want:

in short, the flow is [1] prepare -> [2] edit -> [3] eval.

```mermaid
flowchart TD
    A["/game-dev-mode"] --> |"[1] prepare"| R["read settings, project rules, gdpstack rules"]
    R --> |"[2] edit"| C{"effort level? ez task? pstack available?"}
    C -->|medium / full / ultimate| D["write inner-loop.md"]
    D --> E{"/poteto-mode tasks"}
    C -->|"minimal / light | ez"| E2{"do the tasks"}
    E -->|done| W["maps updates"]
    E2 -->|done| W
    W --> |"[3] eval"| G{"effort level?"}
    G -->|minimal| I["output, cleanup"]
    G -->|light / medium / full / ultimate| J{"evals and playtests on blast radius"}
    J -->|finished after a fix| JNEW["spawn new subagent"]
    JNEW --> J
    J -->|cannot playtest| I
    J -->|pass, no fix| I
    I --> CU["finish"]
```
### details fyi

| categories | docs |
|:---|:---|
| main | [[1, 2, 3] main work flow](docs/1-work-flow.md) |
| maps | [[2, 3] map storages](docs/2-map-storage.md) \| [[2, 3] inventory](docs/2-inventory.md) \| [[2, 3] systems map](docs/2-systems-map.md) \| [[3] feature map](docs/2-feature-map.md) |
| edits | [[2, 3] edit checkpoint](docs/1-edit-checkpoint.md) \| [[2, 3] what happened](docs/2-what-happened.md) |
| eval / playtest | [[3] verify playtest](docs/3-verify-playtest.md) \| [[3] feel & fun](docs/3-feel-fun.md) \| [[3] light eval](docs/3-light-test.md) \| [[3] medium eval](docs/3-medium-test.md) \| [[3] full eval](docs/3-full-test.md) \| [[3] ultimate eval](docs/4-ultimate.md) |
| ex | [[-] trash clean](docs/4-trash-clean.md) |

- three maps: reusable objects (e.g. Godot node scenes, Unity prefabs), systems / functions, how player control the game
- before an edit: local git snapshot, roll back if the game breaks. does not need GitHub
- playtest: headless -> driver+video -> real-time control playtest

## [[-] settings](docs/1-settings.md): `/gdp1-settings` (per project)

| settings | options |  |
|:---|:---|:---|
| auto fun eval, edit | true/`*false*` | true if you want more possibilities, ~~i didn't say in what way :)~~ |
| efforts | minimal/`*light*`/medium/full/ultimate | <ul><li> eval/playtest effort, `/poteto-mode` calling <li> normally, minimal/light/medium + sometimes [eval full skill] is enough. ultimate if you are rich </ul> |
| user's project rules | `[project_folder].gdpstack/rules/project-rules.md` | set your rules for the project |

## skills (32)

| main flow (1) | |
|:---|:---|
| [`/game-dev-mode`](skills/game-dev-mode/SKILL.md) | to delegate tasks |

| initial (3) | |
|:---|:---|
| [`/gdp1-setup-everything`](skills/gdp1-setup-everything/SKILL.md) | for setup or update (setup, map updates) |
| [`/gdp1-setup`](skills/gdp1-setup/SKILL.md) | for mdc and initial setup (`.gdpstack/rules/gdpstack.mdc`, `.gdpstack/rules/edit-rules.md`, inventory, system map, settings, project rules). |
| [`/gdp1-settings`](skills/gdp1-settings/SKILL.md) | to set if flows eval and improve fun; main thread effort; edit project rules |

| view (4) | |
|:---|:---|
| [`/gdp2-view-inventory`](skills/gdp2-view-inventory/SKILL.md) | to read the reusable objects |
| [`/gdp2-view-feature-map`](skills/gdp2-view-feature-map/SKILL.md) | to read the feature map. |
| [`/gdp2-view-system-map`](skills/gdp2-view-system-map/SKILL.md) | to read the systems map. |
| [`/gdp2-what-happened`](skills/gdp2-what-happened/SKILL.md) | to table what changed, why, and what affected |

| index (3) | |
|:---|:---|
| [`/gdp3-update-inventory`](skills/gdp3-update-inventory/SKILL.md) | to scan the project and refresh the inventory (reusable objects) |
| [`/gdp3-update-feature-map`](skills/gdp3-update-feature-map/SKILL.md) | to scan the project and refresh the feature map (how to play) |
| [`/gdp3-update-system-map`](skills/gdp3-update-system-map/SKILL.md) | to scan the project and refresh the systems map |

| edit (5) | |
|:---|:---|
| [`/gdp4-revamp-inventory`](skills/gdp4-revamp-inventory/SKILL.md) | to revamp reusable objects |
| [`/gdp4-revamp-system`](skills/gdp4-revamp-system/SKILL.md) | to revamp systems so each system is written once and every related one uses it |
| [`/gdp4-more-fun`](skills/gdp4-more-fun/SKILL.md) | psychology and hci adjustments, followed by general fun improvements |
| [`/gdp4-trash-clean`](skills/gdp4-trash-clean/SKILL.md) | find unused files, isolate, playtest before and after, move back if failed, pending delete if passed |
| [`/gdp4-auto-improve`](skills/gdp4-auto-improve/SKILL.md) | to auto improve the game |

| eval playtest (12) |  |
|:---|:---|
| [`/gdp5-eval-inventory`](skills/gdp5-eval-inventory/SKILL.md) | to eval whether objects should be reusable, and whether they are flexible enough |
| [`/gdp5-eval-system`](skills/gdp5-eval-system/SKILL.md) | to eval whether any system should be separated, or any systems that should be combined |
| [`/gdp5-eval-rules`](skills/gdp5-eval-rules/SKILL.md) | to eval if the project follow gdpstack edit rules and user's project rules |
| [`/gdp5-eval-performance`](skills/gdp5-eval-performance/SKILL.md) | to eval performance from code |
| [`/gdp5-eval-code`](skills/gdp5-eval-code/SKILL.md) | to eval whether code is correct, readable, or can be reduced |
| [`/gdp5-playtest-feature`](skills/gdp5-playtest-feature/SKILL.md) | to playtest existing features |
| [`/gdp5-playtest-system`](skills/gdp5-playtest-system/SKILL.md) | to playtest all playable, visible, and hearable systems |
| [`/gdp5-playtest-performance`](skills/gdp5-playtest-performance/SKILL.md) | to playtest frame time, hitches, and load spikes |
| [`/gdp5-playtest-visual`](skills/gdp5-playtest-visual/SKILL.md) | to find visual problems |
| [`/gdp5-evalp-logic`](skills/gdp5-evalp-logic/SKILL.md) | to eval coding logics, then playtest game logics and consistency |
| [`/gdp5-evalp-feel-fun`](skills/gdp5-evalp-feel-fun/SKILL.md) | to review then playtest feel & fun |
| [`/gdp5-evalp-auto`](skills/gdp5-evalp-auto/SKILL.md) | to auto eval or playtest with minimal input |

| eval playtest edit loop (4) | |
|:---|:---|
| [`/gdp6-evalp-light`](skills/gdp6-evalp-light/SKILL.md) | to run the eval set, then rules eval |
| [`/gdp6-evalp-medium`](skills/gdp6-evalp-medium/SKILL.md) | to run the eval set, then headless playtest set, then auto eval, then rules eval |
| [`/gdp6-evalp-full`](skills/gdp6-evalp-full/SKILL.md) | to run the eval set, then one playtest set with distinct metric judges, then auto eval, then rules eval |
| [`/gdp6-evalp-ultimate`](skills/gdp6-evalp-ultimate/SKILL.md) | to cross eval and playtest everything distinctly, then an extra full eval |

you can declare a scope on eval, playtest, and evalp calls.

loops use an eval-fix subagent until a direct pass with no fix, or until [agent determined unfixable / cannot playtest / a declared cap]. you may declared a cap on call to prevent ~~ultra rare~~ inf loop.

## agents (2)

| sub agents |  |
|:---|:---|
| [`worker`](agents/worker.md) | editing agent for an assigned task, reads settings and rules before editing |
| [`playtester`](agents/playtester.md) | spawn playtesters until one direct pass, for each playtester: plays, judges, and fixes until pass |

## tested environments

this plugin was developed and tested with:
- Godot (with mcp)
- Cursor / Grok Build
- DeepSeek Harness dsh

## ex

working with agents' disclaimer: protective measures are in place, 100% safety cannot be guaranteed. to ensure project safety, please setup Git for version control.

happy game development! :)

---

free to use MIT license.

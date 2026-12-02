# gdpstack

a companion to [pstack](https://github.com/cursor/plugins/tree/main/pstack) for any game project.

## goal
achieve a high level of automation for big projects, with:
- index mapping for structure and memory control.
- systems distinction for easy edits, without reading or modifying other systems.
- systems consistency for no redundant, related share the same system.
- auto evaluation to fix issues before you notice.

The workflow involves creative edits and edits to address observed issues; to ensure project safety, please use Git for version control.

## how to use

### one time setup
1. add pstack `/add-plugin pstack` -> `/setup-pstack`.
2. in Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import.
    - if can't import: clone repo to `~/.cursor/plugins/local/` -> reload cursor.
### per project setup
1. run `/gdp1-setup-everything` for setup. (suggested to rerun if gdpstack updated)
---
### to begin
- `/poteto-mode`, give a checkable pass or fail like "Add a double jump so the player can reach high platforms".
- `/gdp1-settings` to set effort, and do flows eval fun.
- `/gdp6-evalp-full` for full gameplay eval and edit.
### some useful skills
- `/gdp1-setup-everything` when project info outdated or incorrect.
- `/gdp4-revamp-inventory`, `/gdp4-revamp-system` for spaghetti codes revamping.
- `/gdp4-more-fun` enchant the game by psychology, hci, and creative fun.
- `/gdp4-trash-clean` to isolate trashes, hold for your delete by default.
- `/gdp2-what-happened` tell you what, why, and what affected from previous edits.
- `/gdp6-evalp-ultimate` for strict and heavy gameplay eval and edit.

If you have a decent understanding of your project, consider reviewing the `skills` section and call them individually (could save tokens and have better results, depends on your purpose).

## work flow

start with `/poteto-mode` + what you want:

```mermaid
flowchart TD
    A["/poteto-mode, matches a pstack playbook"] --> B["rebinds controls to verify-game"]
    subgraph gdpstack["gdpstack"]
        B --> C["[1] pre task docs"]
        C --> D["[2] do the tasks"]
        D --> E{"[3] playtests: features, systems, fun, performences"}
        E -->|failed| F[fix named issues]
        F --> E
    end
    E -->|cannot playtest| G["return to the pstack playbook"]
    E -->|"passed"| G
```

above is simplified flow. for more details, files in /docs:
- [default work flow](docs/1-work-flow.md).
- [settings](docs/1-settings.md): feel-fun in flows, and main-thread effort.
- [[1, 2] inventory](docs/2-inventory.md): lists every reusable object (in Godot: node scenes, in Unity: prefabs, etc.).
- [[1, 2] systems map flow](docs/2-systems-map.md): lists every system in the project.
- [[1, 2] feature map](docs/2-feature-map.md): list how player control the game.
- [[1, 2] map storage](docs/2-map-storage.md): how the three maps are stored when they get large.
- [[2, 3] edit checkpoint](docs/1-edit-checkpoint.md): before an edit, local git snapshot; roll back if the game breaks. does not need GitHub.
- [[2, 3] what happened](docs/2-what-happened.md): after an edit, a table of what changed, the purpose, and the blast radius.
- [[3] verify playtest](docs/3-verify-playtest.md): `verify-<game>` is the playtest bind.
- [[3] feel and fun](docs/3-feel-fun.md): eval on a part, one system, or the whole game.
- [[~3] full eval, playtest](docs/3-full-test.md): eval inventory, systems; playtest feature, system, fun, perf.
- [[~3] ultimate](docs/4-ultimate.md): heavy checks and edits. you may declare loop cap when calling.
- [trash clean](docs/4-trash-clean.md): find unused files, isolate, playtest, restore if failed, pending delete if passed. after a pass, it reports the trash path, grouped by type, and waits for confirm delete.

## skills (25)

### initial (5)
- `/gdp1-setup-everything` for one-shot setup or update (setup, proj-verify, then map updates).
- `/gdp1-setup` for mdc and initial setup (`.cursor/rules/gdpstack.mdc`, inventory, system map).
- `/gdp1-setup-proj-verify` for agent gameplay setup (`.cursor/skills/verify-<game>/`).
- `/gdp1-settings` to set if flows eval and improve fun; main thread effort.
- `/gdp1-help` to know more about gdpstack.
### view (4)
- `/gdp2-view-inventory` to read the reusable-object inventory.
- `/gdp2-view-feature-map` to read the feature map.
- `/gdp2-view-system-map` to read the systems map.
- `/gdp2-what-happened` to table what changed, the purpose, and the blast radius after an edit. it does not edit.
### index (3)
- `/gdp3-update-inventory` to scan the project and refresh the inventory (reusable objects).
- `/gdp3-update-feature-map` to scan the project and refresh the feature map (how to play).
- `/gdp3-update-system-map` to scan the project and refresh the systems map.
### edit (4)
- `/gdp4-revamp-inventory` to revamp reusable objects in the game.
- `/gdp4-revamp-system` to revamp systems in the game so each system is written once and every related one uses it.
- `/gdp4-more-fun` psychology and hci adjustments, followed by general fun improvements.
- `/gdp4-trash-clean` to scan for useless files, isolate them, playtest, restore if failed, pending delete if passed.
    - disclaimer: protective measures are in place, 100% safety cannot be guaranteed. review if you afraid!
    - ~~ofc you can tell agent to yolo.~~
### eval playtest edit loop (6)
- `/gdp5-eval-inventory` to eval whether objects should be reusable, and whether they are flexible enough.
- `/gdp5-eval-system` to eval whether any system should be revamped.
- `/gdp5-playtest-feature` to playtest existing features.
- `/gdp5-playtest-system` to playtest all playable, visible, and hearable systems.
- `/gdp5-playtest-feel-fun` to playtest feel & fun.
- `/gdp5-playtest-perf` to playtest frame time, hitches, and load spikes.
### eval playtest edit loop: project wide (3)
- `/gdp6-evalp-medium` to playtest features, systems, fun, and performences at the same time.
- `/gdp6-evalp-full` to eval and revamp inventory and systems distinctly, update the maps, then playtest and edit features, systems, fun, and performences at the same time.
- `/gdp6-evalp-ultimate` to eval and playtest everything distinctly, then perform an extra full eval.

loops on edits until all pass as default.

## tested environments

this plugin was developed and tested with:
- Cursor
- Godot (with mcp)

---

free to use MIT license.

# gdpstack

a companion to [pstack](https://github.com/cursor/plugins/tree/main/pstack) for any game project, on any engine.

## how to use

### one time setup
1. add pstack `/add-plugin pstack` -> `/setup-pstack`.
2. in Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import.
    - if can't import: clone repo to `~/.cursor/plugins/local/` -> reload cursor.
### per project setup
3. open the game project folder.
4. run `/gdp1-setup`. it writes `.cursor/rules/gdpstack.mdc` in this project, a systems map that lists every system, and an inventory that lists every reusable object.
5. run `/gdp1-setup-proj-verify`. it writes `.cursor/skills/verify-<game>/`, and test it once.
### to use
6. `/poteto-mode`, give a checkable pass or fail like "Add a double jump so the player can reach the high ledge".
7. `/gdp6-eval-edit-ultimate` for heavy gameplay checking and editing.
8. scroll down for more skills to call.

- after you updated gdpstack, re-run `per project setup` in the game project and reload Cursor.

## work flow

start with `/poteto-mode` + what you want:

```mermaid
flowchart TD
    A["/poteto-mode, matches a pstack playbook"] --> B["rebinds controls to verify-game"]
    subgraph gdpstack["gdpstack"]
        B --> C["[1] pre task docs"]
        C --> D["[2] do the tasks"]
        D --> E{"[3] playtest evals: /gdp5-playtest-eval-full"}
        E -->|failed| F[fix named issues]
        F --> E
    end
    E -->|cannot playtest| G["return to the pstack playbook"]
    E -->|"passed"| G
```

this is simplified flow. for more details, read files in /docs:
- [default work flow](docs/1-work-flow.md).
- [[1, 2] inventory](docs/2-inventory.md): lists every reusable object (in Godot: node scenes).
- [[1, 2] systems map flow](docs/2-systems-map.md): lists every system in the project.
- [[1, 2] feature map](docs/2-feature-map.md): lives under `verify-<game>`.
- [[1, 2] map storage](docs/2-map-storage.md): how the three maps are stored when they get large.
- [[2, 3] what happened](docs/2-what-happened.md): after an edit, a table of what changed, the purpose, and the blast radius.
- [[3] verify playtest](docs/3-verify-playtest.md): `verify-<game>` is the playtest bind..
- [[3] full eval, playtest](docs/3-full-test.md): `/gdp5-playtest-eval-full`. eval inventory and systems, then playtest feature, system, feel fun, and perf together.
- [ultimate](docs/4-ultimate.md): heavy checks and edits. you may declare loop cap when calling. distinct from main flow.
- [trash clean](docs/4-trash-clean.md): on-demand. find unused files, isolate, playtest, then delete or restore-and-loop.

## skills (22)

### initial (3)
- `/gdp1-setup` for initial setup (for each project).
- `/gdp1-setup-proj-verify` for agent gameplay setup (for each project).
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
- `/gdp4-more-fun` to make the game a lot more fun.
- `/gdp4-trash-clean` to scan for useless files, isolate them, playtest, then delete or restore-and-loop.
### eval || playtest (7)
- `/gdp5-eval-inventory` to eval whether objects should be reusable, and whether they are flexible enough.
- `/gdp5-eval-system` to eval whether any system should be revamped.
- `/gdp5-playtest-feature` to playtest existing features.
- `/gdp5-playtest-system` to playtest all playable, visible, and hearable systems.
- `/gdp5-playtest-feel-fun` to playtest feel & fun.
- `/gdp5-playtest-perf` to playtest frame time, hitches, and load spikes.
- `/gdp5-playtest-eval-full` to eval and playtest everything (every gdp5 eval and playtest).
### heavy eval edit (1)
- `/gdp6-eval-edit-ultimate` to eval and revamp inventory and systems, update the maps, then playtest and edit features, systems, fun, and the full game, on playable `verify-<game>`. it loops on edits until all pass as default.

## Godot

this plugin was made and tested with Godot (with mcp). adapter in `adapters/godot/`.

---

this plugin is free to use under the MIT license.

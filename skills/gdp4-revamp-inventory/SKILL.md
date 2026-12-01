---
name: gdp4-revamp-inventory
description: Revamp reusable-object composition in the current game project, then refresh the inventory so it still lists every reusable object. Use for /gdp4-revamp-inventory, or when duplicated nodes or scenes should become reusable objects.
---

# revamp inventory

Run this in the game project, not in the gdpstack plugin folder. This skill revamps the current game to improve reusable-object composition. It is not only an edit of the inventory markdown.

Leave the game working. It launches and is playable. This is not a feature, feel, or fun pass by itself. If a playtest is needed after a structural change, point to `/gdp5-eval-inventory`, or to `/gdp5-playtest-eval-full` when the post-task or full test should run the evals and playtests together. Do not invent a new eval command.

## before you edit

Call `/gdp2-view-inventory` to read the current index at `.cursor/gdpstack/inventory/inventory.md`. Understand both the single-file and the type-tree shapes in `docs/skills-info/map-storage.md`. If you need a specific object, start at the root index and open only the needed path (the leaf in `leaves/`). If the inventory is missing or incomplete, call `/gdp3-update-inventory` first so you are working from a complete index. Call `/gdp2-view-system-map` if you need to see which systems objects wire, but do not start a systems refactor from this skill; that is `/gdp4-revamp-system`.

In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. An object used more than once becomes a reusable object.

## revamp the game

Improve composition in the project:

- If something can be placed or tuned in the engine's place-and-tune document (in Godot, a scene), put it there. Do not generate that structure from code.
- Extract duplicated nodes, scenes, or equivalent objects into reusable objects, and instance them. Do not leave the same structure copy-pasted in two places.
- Make reusable objects flexible enough for variable edits: place-and-tune, and variants as data, not forked copies.
- Keep the inventory complete as you go: if you create a new reusable object, add it to the inventory. If the inventory is split, add it to the right leaf in `leaves/` and to the index; `/gdp3-update-inventory` will split or merge as needed.

Do not require a specific ECS framework. Leave behavior systems alone unless a composition change has to move wiring; object scripts only wire systems.

## after the edit

Call `/gdp2-what-happened` so the change table is presented (what changed, purpose, blast radius). Then call `/gdp3-update-inventory` so the inventory still lists every reusable object, including every new one. If the edit also added or moved a system, add a new system to the systems map before it is written, and call `/gdp3-update-system-map` so the systems map still lists every system.

Show the updated inventory in your reply (the update skill already lists the index, not every leaf body). Say what you changed in the game. If a playtest is needed, point to `/gdp5-eval-inventory`, or `/gdp5-playtest-eval-full`.

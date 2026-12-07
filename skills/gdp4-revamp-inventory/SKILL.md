---
name: gdp4-revamp-inventory
description: Revamp reusable-object composition in the current game project, then refresh the inventory so it still lists every reusable object. Use for /gdp4-revamp-inventory, or when duplicated nodes or scenes should become reusable objects.
---

# revamp inventory

Run this in the game project, not in the gdpstack plugin folder. This skill revamps the current game to improve reusable-object composition. It is not only an edit of the inventory markdown.

Leave the game working. It launches and is playable. This is not a feature, feel, or fun pass by itself. If a playtest is needed after a structural change, point to `/gdp5-eval-inventory`, or to `/gdp6-evalp-full` when a full eval should run the evals and playtests together. Do not invent a new eval command.

When this skill is a distinct job (including when the user runs it alone), the invoking thread is main for that run and delegates the edit job to `worker`. Follow `docs/for-agent/coordinator.md`. Main does not do the long edit in-thread.

## before you edit

Call `/gdp2-view-inventory` to read the current index at `.cursor/gdpstack/inventory/inventory.md`. Understand both the single-file and the type-tree shapes in `docs/for-agent/map-storage.md`. If you need a specific object, start at the root index and open only the needed path (the leaf in `leaves/`). If the inventory is missing or incomplete, call `/gdp3-update-inventory` first so you are working from a complete index. Call `/gdp2-view-system-map` if you need to see which systems objects wire, but do not start a systems refactor from this skill; that is `/gdp4-revamp-system`.

In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. An object used more than once becomes a reusable object.

## revamp the game

Before this mutating attempt, take one snapshot. If the attempt breaks playability, roll back and retry per `docs/for-agent/edit-checkpoint.md`. Do not roll back a composition fail while the game still launches and is playable.

Improve composition in the project:

- If something can be placed or tuned in the engine's place-and-tune document (in Godot, a scene), put it there. Do not generate that structure from code.
- Extract duplicated nodes, scenes, or equivalent objects into reusable objects, and instance them. Do not leave the same structure copy-pasted in two places.
- Make reusable objects flexible enough for variable edits: place-and-tune, and variants as data, not forked copies.
- Keep the inventory complete as you go: if you create a new reusable object, add it to the inventory. That is the incremental patch in `docs/for-agent/map-storage.md`: patch only those entries and their index path, including a local 30/15 split or merge of that leaf.

Do not require a specific ECS framework. Leave behavior systems alone unless a composition change has to move wiring; object scripts only wire systems.

## after the edit

Call `/gdp2-what-happened` so the change table is presented (what changed, purpose, blast radius). If a checkpoint was restored, report only the changes that remain after the final tree is settled. Then patch affected inventory entries and their index path, including a local 30/15 split or merge of that leaf. Follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-inventory` only when the inventory is missing, known-incomplete, or still on an old layout. If the edit also added or moved a system, add a new system to the systems map before it is written, and patch that systems entry the same way. Call a full `/gdp3-update-system-map` only when that map is missing, known-incomplete, or still on an old layout.

Show the updated inventory in your reply (the update skill already lists the index, not every leaf body). Say what you changed in the game. If a playtest is needed, point to `/gdp5-eval-inventory`, or `/gdp6-evalp-full`.

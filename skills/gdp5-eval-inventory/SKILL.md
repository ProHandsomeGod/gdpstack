---
name: gdp5-eval-inventory
description: Read the game project and evaluate whether anything should be a reusable object, and whether current reusable objects are flexible enough for variable edits. Use for /gdp5-eval-inventory, or when /gdp6-evalp-light, /gdp6-evalp-medium, /gdp6-evalp-full, or /gdp6-evalp-ultimate calls this skill. Architecture eval, not a playtest.
---

# eval inventory

When a multi-job caller runs this skill, the caller spawns a Task subagent that runs this eval as an eval-and-fix loop. Follow `docs/for-agent/coordinator.md` for communication. Scoped checks start at the index and open only the path they need; do not read whole map trees, including `leaves/`, unless this job needs them (completeness repair or a full-map reconcile may).

Run this in the game project, not in the gdpstack plugin folder. This skill is an architecture eval of reusable-object composition. It is not a playtest, and not a compile. Do not revamp the game from this skill. If a revamp is needed, point to `/gdp4-revamp-inventory`.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

## read first

Call `/gdp2-view-inventory` to read the current index at `.cursor/gdpstack/inventory/inventory.md`. Understand both the single-file and the type-tree shapes. A scoped check starts at the index and opens only the path it needs. Completeness repair and a full-map reconcile may read the whole tree including `leaves/`. Also walk the project: scenes, nodes, and equivalent reusable objects on other engines.

The inventory must list every reusable object in the project, not a sample. In Godot, reusable objects are node scenes / placeable reusable objects, not every file under `assets/`. Layout, split, and read rules are in `docs/for-agent/map-storage.md`. If the inventory is missing or incomplete, that is a named fail, not cannot playtest. Point to `/gdp3-update-inventory`, and do not silently pass.

Also check the layout against `docs/for-agent/map-storage.md`, including its named fails. Unused pointers must be accurate, unused is not a root type, and `unused.md` is in the inventory top folder, not in `leaves/`. Point to `/gdp3-update-inventory`, and do not silently pass. If `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, complete and repair the inventory with the same procedure as `/gdp3-update-inventory`, then continue this eval.

The project rule does not call this skill after a task. When this skill is run alone, or when the caller asked for the full map (a direct call of `/gdp6-evalp-full`, or a distinct `/gdp6-evalp-ultimate`), eval the whole project. If a caller names a narrower scope, including blast radius from `/game-dev-mode`, use that scope. Items outside it stay unevaled this run: name them, and do not treat them as passes.

## judge

Evaluate whether anything should be made a reusable object, and whether current reusable objects are flexible enough for variable edits:

- An object used more than once should be a reusable object, instanced, not copy-pasted.
- If something can be placed or tuned in the engine's place-and-tune document (in Godot, a scene), it should live there, not be generated from code.
- Variants should be data on the reusable object (a resource or exported properties), not forked copies.
- Current reusable objects should be flexible enough that a variant can be placed and tuned without forking the object.

## verdict

Report what should be revamped: named objects, why, and the duplication, fork, or inflexible evidence. A composition fail is a named fail, not cannot playtest.

If nothing needs a revamp, the inventory is complete, and the layout checks hold, this eval passes.

When this skill is run alone, do not start `/gdp4-revamp-inventory` unless the user asks. When `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` calls this skill, return the verdict so that caller can run `/gdp4-revamp-inventory` and loop. This skill has no default cap. Honor a cap only if the user or the outer caller declared one. Caps are in `docs/for-agent/verify-playtest.md`.

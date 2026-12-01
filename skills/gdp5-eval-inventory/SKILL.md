---
name: gdp5-eval-inventory
description: Read the game project and evaluate whether anything should be a reusable object, and whether current reusable objects are flexible enough for variable edits. Use for /gdp5-eval-inventory, or when /gdp5-playtest-eval-full or /gdp6-eval-edit-ultimate calls this skill. Architecture eval, not a playtest.
---

# eval inventory

Run this in the game project, not in the gdpstack plugin folder. This skill is an architecture eval of reusable-object composition. It is not a playtest, and not a compile. Do not yourself revamp the game from this skill. If a revamp is needed, point to `/gdp4-revamp-inventory`.

## Read first

Call `/gdp2-view-inventory` to read the current index at `.cursor/gdpstack/inventory.md`. Understand both the single-file and the split-folder shapes. This skill may then read the whole tree when reconciling or checking completeness. Also walk the project: scenes, nodes, and equivalent reusable objects on other engines.

The inventory must list every reusable object in the project, not a sample. In Godot, reusable objects are node scenes / placeable reusable objects, not every file under `assets/`. Layout, split, and read rules are in `docs/2-map-storage.md` in this plugin. If the inventory is missing or incomplete, that is a named fail, not cannot playtest. Point to `/gdp3-update-inventory`, and do not silently pass.

Also check the layout against `docs/2-map-storage.md`: every reusable object is in exactly one type leaf (or the single file if that allowed shape is in use); the index matches the leaves (no dangling pointers, no orphans); unused pointers are accurate and unused is not a root type; 100-object / 40-object budgets are respected; type names are meaningful. Named fails, not cannot playtest: numbered chunks; objects listed in a typed root; unused as a root type; catch-all or meaningless type names; a leaf over 100 objects; inventory that treats raw asset files as reusable objects. Point to `/gdp3-update-inventory`, and do not silently pass. If `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` called this skill, complete and repair the inventory with the same procedure as `/gdp3-update-inventory`, then continue this eval.

When `/gdp5-playtest-eval-full` calls this skill on the main thread, only eval the blast radius that caller named. Items outside the radius stay unevaled this run: name them, and do not treat them as passes. When this skill is run alone, or when the caller asked for the full map (a direct call of `/gdp5-playtest-eval-full`, or `/gdp6-eval-edit-ultimate`), eval the whole project.

## Judge

Evaluate whether anything should be made a reusable object, and whether current reusable objects are flexible enough for variable edits:

- An object used more than once should be a reusable object, instanced, not copy-pasted.
- If something can be placed or tuned in the engine's place-and-tune document (in Godot, a scene), it should live there, not be generated from code.
- Variants should be data on the reusable object (a resource or exported properties), not forked copies.
- Current reusable objects should be flexible enough that a variant can be placed and tuned without forking the object.

## Verdict

Report what should be revamped: named objects, why, and the duplication, fork, or inflexible evidence. A composition fail is a named fail, not cannot playtest.

If nothing needs a revamp, the inventory is complete, and the layout checks hold, this eval passes.

When this skill is run alone, do not start `/gdp4-revamp-inventory` unless the user asks. When `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` calls this skill, return the verdict so that caller can run `/gdp4-revamp-inventory` and loop. This skill does not apply a three-round cap; that caller owns the cap.

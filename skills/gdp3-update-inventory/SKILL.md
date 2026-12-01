---
name: gdp3-update-inventory
description: Scan the game project and refresh the reusable-object inventory so it lists every reusable object, then show the updated inventory. Use for /gdp3-update-inventory, or when the inventory is missing or incomplete.
---

# update inventory

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the inventory entered at `.cursor/gdpstack/inventory.md`. Setup writes the initial single file; this skill is the refresh and migration path, including split and merge. Layout, split, merge, and read rules are in `docs/2-map-storage.md` in this plugin.

The inventory must include every reusable object in the project, not a sample, and not only the ones already extracted or already shared. In Godot, reusable objects are node scenes / placeable reusable objects, not every file under `assets/`. On other engines, use the equivalent reusable objects. If an object is used more than once, or is built to be instanced, it is a reusable object and must be listed, even if it still lives in only one place.

Understand both the single-file and the type-tree shapes. This update builds or migrates to the walkable type tree in `docs/2-map-storage.md`, including repairing numbered chunks, unused as a root type, catch-all buckets, and objects dumped in the root.

## Update

1. Observe the project first. Walk it carefully for reusable objects.
2. Create `.cursor/gdpstack/` if needed. If `.cursor/gdpstack/inventory.md` already exists, or a split tree already exists under `.cursor/gdpstack/inventory/`, do not wipe it. Keep existing entries, and add any reusable object you find that is missing. Fill or correct Where, What it is, Users, Variants, and Exceptions or notes from what you observe. Each entry records users (or no user). Unused is a facet on the object in its type leaf, or one side `inventory/unused.md` of pointers into those leaves, not a second copy of entries. It is not a root type and must not be chunked.
3. If the entry file is missing, write a single `.cursor/gdpstack/inventory.md` using this shape (setup of a new project also starts as a single file):

```markdown
# Inventory

Every reusable object in this project must appear in the index below. Add a new reusable object here when you create it. If you find a reusable object in the project that is not listed, add it.

## Index

- ObjectName

## ObjectName

- Where:
- What it is:
- Users:
- Variants:
- Exceptions:
```

4. An incomplete inventory is not done. Do not finish until every reusable object you found is in exactly one type leaf, or in the single file if that allowed shape is in use. Do not list objects in a typed root.
5. After reconciling, apply the split and merge rules in `docs/2-map-storage.md` (100-object leaf cap, 40-object hysteresis, meaningful type names). Keep `inventory/unused.md` as pointers only, not a root type.

## After writing

List the updated map in your reply so the user can see it: the type index tree, not pasted leaf bodies. If the map is still a single entry file, you may list the index and the per-object entries as before.

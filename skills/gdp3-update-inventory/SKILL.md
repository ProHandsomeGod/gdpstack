---
name: gdp3-update-inventory
description: Scan the game project and refresh the reusable-object inventory so it lists every reusable object, then show the updated inventory. Use for /gdp3-update-inventory, or when the inventory is missing or incomplete.
---

# update inventory

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the inventory entered at `.cursor/gdpstack/inventory.md`. Setup writes the initial single file; this skill is the refresh and migration path, including split and merge. Layout, split, merge, and read rules are in `docs/2-map-storage.md` in this plugin.

The inventory must include every reusable object in the project, not a sample, and not only the ones already extracted or already shared. In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. If an object is used more than once, or is built to be instanced, it is a reusable object and must be listed, even if it still lives in only one place.

Understand both the single-file and the split-folder shapes. If a stale single file is over budget, this update splits it.

## Update

1. Observe the project first. Walk it carefully for reusable objects.
2. Create `.cursor/gdpstack/` if needed. If `.cursor/gdpstack/inventory.md` already exists, or a split tree already exists under `.cursor/gdpstack/inventory/`, do not wipe it. Keep existing entries, and add any reusable object you find that is missing. Fill or correct Where, What it is, Users, Variants, and Exceptions or notes from what you observe. Each entry records users (or no user). Unused is a facet, not a second type tree; if you keep `inventory/unused.md`, it lists unused items as pointers into the same type files, not a second copy of entries.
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

4. An incomplete inventory is not done. Do not finish until the index includes every reusable object you found. Every reusable object belongs in exactly one leaf, or in the single file.
5. After reconciling, apply the split and merge rules in `docs/2-map-storage.md`. Keep `inventory/unused.md` as pointers only, not a second copy of entries.

## After writing

List the updated map in your reply so the user can see it: the complete index tree (every item named as a pointer, or category + count when the index itself would exceed 100 lines of names). Do not paste every leaf body into the chat. If the map is still a single file under the 100-line budget, you may list the index and the per-object entries as before.

---
name: gdp3-update-inventory
description: Scan the game project and refresh the reusable-object inventory so it lists every reusable object, then show the updated inventory. Use for /gdp3-update-inventory, or when the inventory is missing or incomplete.
---

# update inventory

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the inventory at `.cursor/gdpstack/inventory.md`. Setup writes the initial file; this skill is the refresh path.

The inventory must include every reusable object in the project, not a sample, and not only the ones already extracted or already shared. In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. If an object is used more than once, or is built to be instanced, it is a reusable object and must be listed, even if it still lives in only one place.

## Update

1. Observe the project first. Walk it carefully for reusable objects.
2. Create `.cursor/gdpstack/` if needed. If `.cursor/gdpstack/inventory.md` already exists, do not wipe it. Keep existing entries, and add any reusable object you find that is missing. Fill or correct Where, What it is, Users, Variants, and Exceptions or notes from what you observe.
3. If the file is missing, write it using this shape:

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

4. An incomplete inventory is not done. Do not finish until the index includes every reusable object you found.

## After writing

List the updated inventory in your reply so the user can see it: the index, then the per-object entries. Do not summarize only a sample.

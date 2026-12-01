---
name: gdp2-view-inventory
description: Read and present the project's reusable-object inventory without changing it. Use for /gdp2-view-inventory, or when you need to see what reusable objects already exist.
---

# view inventory

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current inventory. Do not modify the project, and do not modify the inventory (the entry file or any file under `.cursor/gdpstack/inventory/`).

The inventory is entered at `.cursor/gdpstack/inventory.md`. It must list every reusable object in the project, not a sample. In Godot, reusable objects are node scenes / placeable reusable objects, not every file under `assets/`. On other engines, use the equivalent reusable objects. Layout, split, and read rules are in `docs/2-map-storage.md` in this plugin.

The root lists types only, except when the whole map is still a single entry file (under 100 objects and no useful type split yet). Indexes list child types with paths. Understand both shapes. Unused is a facet on the object in its type leaf, or one side `inventory/unused.md` of pointers; it is not a root type.

## Read and present

1. Always start at `.cursor/gdpstack/inventory.md` if it exists. Open only the leaf on the path you need. Do not read the whole `inventory/` folder.
2. Present the current index (types and paths), not every leaf body. Tell the caller how to open a branch. If the map is still a single entry file, present the index, then the per-object entries (Where, What it is, Users, Variants, Exceptions or notes).
3. Do not invent entries in the reply to make the inventory look complete.

## If it is missing or incomplete

If the entry file is missing, say so clearly, and point the user to `/gdp3-update-inventory` (and to `/gdp1-setup` if the project has not been set up yet). Do not write the file from this skill.

If the entry file exists but looks incomplete (empty index, placeholder-only entries, dangling pointers, or you already know a reusable object in the project that is not listed), say so clearly and point to `/gdp3-update-inventory`. Do not silently invent a complete inventory in the reply.

Do not start `/gdp3-update-inventory` unless the user asks.

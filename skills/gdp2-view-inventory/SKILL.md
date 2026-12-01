---
name: gdp2-view-inventory
description: Read and present the project's reusable-object inventory without changing it. Use for /gdp2-view-inventory, or when you need to see what reusable objects already exist.
---

# view inventory

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current inventory. Do not modify the project, and do not modify the inventory (the entry file or any file under `.cursor/gdpstack/inventory/`).

The inventory is entered at `.cursor/gdpstack/inventory.md`. It must list every reusable object in the project, not a sample. In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. Layout, split, and read rules are in `docs/2-map-storage.md` in this plugin.

A small map keeps the index and entries in that one file. A large map uses that file as a thin index only; leaf entries live under `.cursor/gdpstack/inventory/`. Understand both shapes. Unused is a facet on each entry, not a second type tree; if `inventory/unused.md` exists, it is pointers only.

## Read and present

1. Always start at `.cursor/gdpstack/inventory.md` if it exists. Open only the leaf on the path you need. Do not read the whole `inventory/` folder.
2. Present the current inventory to the user as the index (tree, counts, paths), not every leaf body. Tell the caller how to open a branch. If the map is still a single file, present the index, then the per-object entries (Where, What it is, Users, Variants, Exceptions or notes).
3. Do not invent entries in the reply to make the inventory look complete.

## If it is missing or incomplete

If the entry file is missing, say so clearly, and point the user to `/gdp3-update-inventory` (and to `/gdp1-setup` if the project has not been set up yet). Do not write the file from this skill.

If the entry file exists but looks incomplete (empty index, placeholder-only entries, dangling pointers, or you already know a reusable object in the project that is not listed), say so clearly and point to `/gdp3-update-inventory`. Do not silently invent a complete inventory in the reply.

Do not start `/gdp3-update-inventory` unless the user asks.

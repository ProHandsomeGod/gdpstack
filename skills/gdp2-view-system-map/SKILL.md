---
name: gdp2-view-system-map
description: Read and present the project's systems map without changing it. Use for /gdp2-view-system-map, or when you need to see the systems already listed.
---

# view system map

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current systems map. Do not modify the project, and do not modify the systems map (the entry file or any file under `.cursor/gdpstack/systems-map/`).

The systems map is entered at `.cursor/gdpstack/systems-map.md`. It must list every distinct system in the project, not a sample. Layout, split, and read rules are in `docs/2-map-storage.md` in this plugin.

The root lists types only, except when the whole map is still a single entry file (under 100 systems and no useful type split yet). Indexes list child types with paths. Leaf entries live under `.cursor/gdpstack/systems-map/`. Understand both shapes. Do not invent an unused tree.

## Read and present

1. Always start at `.cursor/gdpstack/systems-map.md` if it exists. Open only the leaf on the path you need. Do not read the whole `systems-map/` folder.
2. Present the current index (types and paths), not every leaf body. Tell the caller how to open a branch. If the map is still a single entry file, present the index, then the per-system entries (Where, Interface, Users, Variants, Exceptions).
3. Do not invent entries in the reply to make the map look complete.

## If it is missing or incomplete

If the entry file is missing, say so clearly, and point the user to `/gdp3-update-system-map` (and to `/gdp1-setup` if the project has not been set up yet). Do not write the file from this skill.

If the entry file exists but looks incomplete (empty index, placeholder-only entries, dangling pointers, or you already know a system in the project that is not listed), say so clearly and point to `/gdp3-update-system-map`. Do not silently invent a complete map in the reply.

Do not start `/gdp3-update-system-map` unless the user asks.

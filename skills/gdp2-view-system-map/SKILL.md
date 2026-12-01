---
name: gdp2-view-system-map
description: Read and present the project's systems map without changing it. Use for /gdp2-view-system-map, or when you need to see the systems already listed.
---

# view system map

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current systems map. Do not modify the project, and do not modify the systems map (the entry file, mid-indexes, or `leaves/` under `.cursor/gdpstack/systems-map/`).

The systems map is entered at `.cursor/gdpstack/systems-map/systems-map.md`. It must list every distinct system in the project, not a sample. Layout, split, and read rules are in `docs/skills-info/map-storage.md`.

Understand both the single-file and the type-tree shapes. Do not invent an unused tree.

## read and present

1. Always start at `.cursor/gdpstack/systems-map/systems-map.md` if it exists. Open only the path you need (mid-indexes in that folder, then the leaf in `leaves/`). Do not read the whole `systems-map/` folder, including all of `leaves/`. If that home is missing but the old root `.cursor/gdpstack/systems-map.md` is still beside the folder, say the root is at the old location, point to `/gdp3-update-system-map`, and you may present that file so the caller is not stuck. Do not migrate from this skill.
2. Present the current index (types and paths), not every leaf body. Tell the caller how to open a branch. If the map is still a single entry file, present the index, then the per-system entries (Where, Interface, Users, Variants, Exceptions).
3. Do not invent entries in the reply to make the map look complete.

## if it is missing or incomplete

If the entry file is missing (and there is no old-location root to present), say so clearly, and point the user to `/gdp3-update-system-map` (and to `/gdp1-setup` if the project has not been set up yet). Do not write the file from this skill.

If the entry file exists but looks incomplete (empty index, placeholder-only entries, dangling pointers, or you already know a system in the project that is not listed), say so clearly and point to `/gdp3-update-system-map`. Do not silently invent a complete map in the reply.

Do not start `/gdp3-update-system-map` unless the user asks.

---
name: gdp2-view-system-map
description: Read and present the project's systems map without changing it. Use for /gdp2-view-system-map, or when you need to see the systems already listed.
---

# view system map

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current systems map. Do not modify the project, and do not modify the map file.

The systems map is `.cursor/gdpstack/systems-map.md`. It must list every distinct system in the project, not a sample.

## Read and present

1. Read `.cursor/gdpstack/systems-map.md` if it exists.
2. Present the current systems map to the user: the index, then the per-system entries (Where, Interface, Users, Variants, Exceptions).
3. Do not invent entries in the reply to make the map look complete.

## If it is missing or incomplete

If the file is missing, say so clearly, and point the user to `/gdp3-update-system-map` (and to `/gdp1-setup` if the project has not been set up yet). Do not write the file from this skill.

If the file exists but looks incomplete (empty index, placeholder-only entries, or you already know a system in the project that is not listed), say so clearly and point to `/gdp3-update-system-map`. Do not silently invent a complete map in the reply.

Do not start `/gdp3-update-system-map` unless the user asks.

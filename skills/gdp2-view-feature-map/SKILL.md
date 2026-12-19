---
name: gdp2-view-feature-map
description: present the project feature map under .gdpstack/maps/feature-map/.
---

# view feature map

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current feature map. Do not modify the project, and do not modify the feature map.

The feature map lives under `.gdpstack/maps/feature-map/`. Layout, split, and read rules are in `skills-common/map-storage.md`.

`/gdp1-setup` writes an index plus one file per feature, with those feature files in `leaves/`. A feature stays its own file. Understand both the single-file and the type-tree shapes. Do not invent an unused tree.

## read and present

1. Always start at the feature-map index under `.gdpstack/maps/feature-map/` if it exists. Open only the path you need (mid-indexes in that folder, then the feature file in `leaves/`). Do not read every feature file.
2. Present the current index (types and paths), not every feature body. Tell the caller how to open a branch. If the map is still a single index with entries in it, or an index of features with no type split yet, present the index. Then present what each feature is, how to reach it, how to drive it, and what observable end state proves it, when those are written.
3. Do not invent features or end states in the reply to make the map look complete.

## if it is missing or incomplete

If the feature map is missing, say so clearly, and point the user to `/gdp3-update-feature-map` (and to `/gdp1-setup` if setup has not been run yet). Do not write the map from this skill.

If the feature map exists but looks incomplete (missing features you already know the project has, dangling pointers, or a feature without an observable end state), say so clearly and point to `/gdp3-update-feature-map`. Do not silently invent a complete feature map in the reply.

Do not start `/gdp3-update-feature-map` unless the user asks.

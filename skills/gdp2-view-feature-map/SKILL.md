---
name: gdp2-view-feature-map
description: Read and present the project's feature map in verify-<game> without changing it. Use for /gdp2-view-feature-map, or when you need to see the mapped features and their observable end states.
---

# view feature map

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current feature map. Do not modify the project, and do not modify the feature map.

The feature map lives under `.cursor/skills/verify-<game>/`. Do not invent a second feature-map file, and do not move it to `.cursor/gdpstack/feature-map/`. Layout, split, and read rules are in `docs/for-agent/map-storage.md`.

`/gdp1-setup-proj-verify` writes an index plus one file per feature, with those feature files in `leaves/`. A feature stays its own file. Understand both the single-file and the type-tree shapes. Do not invent an unused tree.

## read and present

1. Find the generated `verify-<game>` skill in this project. Always start at its feature-map index if it exists. Open only the path you need (mid-indexes in that folder, then the feature file in `leaves/`). Do not read every feature file.
2. Present the current index (types and paths), not every feature body. Tell the caller how to open a branch. If the map is still a single index with entries in it, or an index of features with no type split yet, present the index. Then present what each feature is, how to reach it, how to drive it, and what observable end state proves it, when those are written.
3. Do not invent features or end states in the reply to make the map look complete.

## if it is missing or incomplete

If `verify-<game>` or its feature map is missing, say so clearly, and point the user to `/gdp3-update-feature-map` (and to `/gdp1-setup-proj-verify` if the skill has not been generated yet). Do not write the skill or the map from this skill.

If the feature map exists but looks incomplete (missing features you already know the project has, dangling pointers, or a feature without an observable end state), say so clearly and point to `/gdp3-update-feature-map`. Do not silently invent a complete feature map in the reply.

Do not start `/gdp3-update-feature-map` unless the user asks.

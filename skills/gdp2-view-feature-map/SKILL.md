---
name: gdp2-view-feature-map
description: Read and present the project's feature map in verify-<game> without changing it. Use for /gdp2-view-feature-map, or when you need to see the mapped features and their observable end states.
---

# view feature map

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current feature map. Do not modify the project, and do not modify the feature map.

The feature map lives under `.cursor/skills/verify-<game>/` (an index plus one file per feature, as `/gdp1-setup-proj-verify` writes it). Do not invent a second feature-map file.

## Read and present

1. Find the generated `verify-<game>` skill in this project and read its feature map.
2. Present the current feature map to the user: the index, and for each feature, what it is, how to reach it, how to drive it, and what observable end state proves it, when those are written.
3. Do not invent features or end states in the reply to make the map look complete.

## If it is missing or incomplete

If `verify-<game>` or its feature map is missing, say so clearly, and point the user to `/gdp3-update-feature-map` (and to `/gdp1-setup-proj-verify` if the skill has not been generated yet). Do not write the skill or the map from this skill.

If the feature map exists but looks incomplete (missing features you already know the project has, or a feature without an observable end state), say so clearly and point to `/gdp3-update-feature-map`. Do not silently invent a complete feature map in the reply.

Do not start `/gdp3-update-feature-map` unless the user asks.

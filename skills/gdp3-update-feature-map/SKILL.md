---
name: gdp3-update-feature-map
description: Scan the game project and refresh the feature map in verify-<game> so it lists every feature and its observable end state, then show the updated map. Use for /gdp3-update-feature-map, or when the feature map is missing or incomplete.
---

# update feature map

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the existing feature map inside `verify-<game>`. Do not invent a second feature-map file.

The feature map lives under `.cursor/skills/verify-<game>/` (an index plus one file per feature, as `/gdp1-setup-proj-verify` writes it). It must include every feature in the project, not a sample, and each feature must have an observable end state from the player's point of view.

## Preconditions

If `.cursor/rules/gdpstack.mdc` is missing, tell the user to run `/gdp1-setup` first, then stop unless they ask you to run setup now.

If no generated `.cursor/skills/verify-*/SKILL.md` exists, tell the user to run `/gdp1-setup-proj-verify` first, then stop unless they ask you to run that skill now. That skill also writes the first feature map. This skill is the refresh path.

## Update

1. Observe the project first. Walk it carefully for user-facing features from scenes, menus, docs, and the existing feature map.
2. Update the feature map in place under `verify-<game>`. If it already exists, do not wipe it. Keep existing feature files, and add any feature you find that is missing. Fill or correct, from the player's point of view, what it is, how to reach it, how to drive it, and what observable end state proves it.
3. If the map is missing but `verify-<game>` exists, write the map in the same shape `/gdp1-setup-proj-verify` uses: an index plus one file per feature, each with those fields.
4. An incomplete feature map is not done. Do not finish until every feature you found is listed, and each has an observable end state.

## After writing

List the updated feature map in your reply so the user can see it: the index, then each feature and its observable end state (and the other fields when written). Do not summarize only a sample.

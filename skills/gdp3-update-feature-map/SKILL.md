---
name: gdp3-update-feature-map
description: Scan the game project and refresh the feature map in verify-<game> so it lists every feature and its observable end state, then show the updated map. Use for /gdp3-update-feature-map, or when the feature map is missing or incomplete.
---

# update feature map

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the existing feature map inside `verify-<game>`. Do not invent a second feature-map file, and do not move it to `.cursor/gdpstack/feature-map/`. This skill is the refresh and migration path, including split and merge of the index tree. Layout, split, merge, and read rules are in `docs/for-agent/map-storage.md`. Mid-task and after-edit writes use the incremental patch in that file, not this skill, unless this map is missing, known-incomplete, or still on an old layout.

The feature map lives under `.cursor/skills/verify-<game>/`. It must include every feature in the project, not a sample, and each feature must have an observable end state from the player's point of view.

Understand both shapes. This update builds or migrates to the walkable type tree in `docs/for-agent/map-storage.md`. A feature stays its own file. Do not merge distinct features just to hit a count. Do not invent an unused tree.

## preconditions

If `.cursor/rules/gdpstack.mdc` is missing, tell the user to run `/gdp1-setup` first, then stop unless they ask you to run setup now.

If no generated `.cursor/skills/verify-*/SKILL.md` exists, tell the user to run `/gdp1-setup-proj-verify` first, then stop unless they ask you to run that skill now. That skill also writes the first feature map (an index plus one file per seeded feature). This skill is the refresh path.

## update

1. Observe the project first. Walk it carefully for user-facing features from scenes, menus, docs, and the existing feature map.
2. Update the feature map in place under `verify-<game>`. Create `leaves/` inside that folder if needed. If the map already exists, do not wipe it. Keep existing feature files and any type-tree files, and add any feature you find that is missing. Fill or correct, from the player's point of view, what it is, how to reach it, how to drive it, and what observable end state proves it. If typed subfolders are still present, flatten them into path-prefixed siblings, then move files that list features into `leaves/` and keep indexes in the `verify-<game>` folder, as part of this migration.
3. If the map is missing but `verify-<game>` exists, write the map in the same shape `/gdp1-setup-proj-verify` uses: an index plus one file per feature, with those feature files in `leaves/`, each with those fields.
4. An incomplete feature map is not done. Do not finish until every feature you found is listed, and each has an observable end state. Every feature belongs in exactly one file, or in the single index if that allowed shape is in use.
5. After reconciling, apply the split and merge rules in `docs/for-agent/map-storage.md` (30-object leaf cap, 15-object hysteresis, path-prefixed files, meaningful type names). A feature stays its own file. Do not merge distinct features just to hit a count. Collapse only the type layer. If they are already one-file-per-feature and still under 30, keep that shape, with the feature files in `leaves/`. A leaf group over 30 feature files gets a subtype layer. "30 objects" here means feature files.

## after writing

List the updated map in your reply so the user can see it: the type index tree, not pasted feature bodies. If the map is still a single index with entries, or an index of features with no type split yet, you may list the index, then each feature and its observable end state, as before.

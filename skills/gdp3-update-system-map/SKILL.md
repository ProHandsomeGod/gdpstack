---
name: gdp3-update-system-map
description: Scan the game project and refresh the systems map so it lists every distinct system, then show the updated map. Use for /gdp3-update-system-map, or when the systems map is missing or incomplete.
---

# update system map

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the systems map entered at `.cursor/gdpstack/systems-map/systems-map.md`. Setup writes the initial single file at that home; this skill is the refresh and migration path, including split and merge. Layout, split, merge, and read rules are in `docs/for-agent/map-storage.md`. Mid-task and after-edit writes use the incremental patch in that file, not this skill, unless this map is missing, known-incomplete, or still on an old layout.

The systems map must include every distinct system in the project, not a sample, and not only the ones already shared. A distinct feature is a system even if it currently lives in one object script or has only one user. Still list it.

Understand both the single-file and the type-tree shapes. This update builds or migrates to the walkable type tree in `docs/for-agent/map-storage.md`. Move a root left at the old location (`.cursor/gdpstack/systems-map.md` beside the folder) into `.cursor/gdpstack/systems-map/systems-map.md`, then finish the rest of that migration. Do not invent an unused tree.

## update

1. Observe the project first. Walk it carefully for every distinct system. Do not treat the feature map or the inventory as the systems map.
2. Create `.cursor/gdpstack/systems-map/` and `leaves/` inside it if needed. If `.cursor/gdpstack/systems-map/systems-map.md` already exists, or a split tree already exists under `.cursor/gdpstack/systems-map/`, or the old root `.cursor/gdpstack/systems-map.md` is still beside the folder, do not wipe it. Keep existing entries, and add any system you find that is missing. Fill or correct Where, Interface, Users, Variants, and Exceptions from what you observe.
3. If the entry file is missing at both the new home and the old location, write a single `.cursor/gdpstack/systems-map/systems-map.md` using this shape (setup of a new project also starts as a single file at that path):

```markdown
# Systems map

Every system in this project must appear in the index below. Add a new system here before you implement it. If you find a system in the project that is not listed, add it.

## Index

- SystemName

## SystemName

- Where:
- Interface:
- Users:
- Variants:
- Exceptions:
```

4. An incomplete map is not done. Do not finish until every system you found is in exactly one type leaf, or in the single file if that allowed shape is in use. Do not list systems in a typed root.
5. After reconciling, apply the split and merge rules in `docs/for-agent/map-storage.md` (30-object leaf cap, 15-object hysteresis, path-prefixed files, meaningful type names). Finish migration so the only root is `.cursor/gdpstack/systems-map/systems-map.md`, indexes stay in that folder, files that list systems are in `leaves/`, there is no leftover root beside the folder and no nested type directories, and a previous flat all-files-in-the-top-folder layout has been moved into that shape. "30 objects" here means systems.

## after writing

List the updated map in your reply so the user can see it: the type index tree, not pasted leaf bodies. If the map is still a single entry file, you may list the index and the per-system entries as before.

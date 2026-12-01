---
name: gdp3-update-system-map
description: Scan the game project and refresh the systems map so it lists every distinct system, then show the updated map. Use for /gdp3-update-system-map, or when the systems map is missing or incomplete.
---

# update system map

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the systems map entered at `.cursor/gdpstack/systems-map.md`. Setup writes the initial single file; this skill is the refresh and migration path, including split and merge. Layout, split, merge, and read rules are in `docs/2-map-storage.md` in this plugin.

The systems map must include every distinct system in the project, not a sample, and not only the ones already shared. A distinct feature is a system even if it currently lives in one object script or has only one user. Still list it.

Understand both the single-file and the split-folder shapes. If a stale single file is over budget, this update splits it. Do not invent an unused tree.

## Update

1. Observe the project first. Walk it carefully for every distinct system. Do not treat the feature map or the inventory as the systems map.
2. Create `.cursor/gdpstack/` if needed. If `.cursor/gdpstack/systems-map.md` already exists, or a split tree already exists under `.cursor/gdpstack/systems-map/`, do not wipe it. Keep existing entries, and add any system you find that is missing. Fill or correct Where, Interface, Users, Variants, and Exceptions from what you observe.
3. If the entry file is missing, write a single `.cursor/gdpstack/systems-map.md` using this shape (setup of a new project also starts as a single file):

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

4. An incomplete map is not done. Do not finish until the index includes every system you found. Every system belongs in exactly one leaf, or in the single file.
5. After reconciling, apply the split and merge rules in `docs/2-map-storage.md`.

## After writing

List the updated map in your reply so the user can see it: the complete index tree (every system named as a pointer, or category + count when the index itself would exceed 100 lines of names). Do not paste every leaf body into the chat. If the map is still a single file under the 100-line budget, you may list the index and the per-system entries as before.

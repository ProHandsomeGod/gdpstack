---
name: gdp3-update-system-map
description: Scan the game project and refresh the systems map so it lists every distinct system, then show the updated map. Use for /gdp3-update-system-map, or when the systems map is missing or incomplete.
---

# update system map

Run this in the game project, not in the gdpstack plugin folder. This skill reads the project and updates the systems map at `.cursor/gdpstack/systems-map.md`. Setup writes the initial file; this skill is the refresh path.

The systems map must include every distinct system in the project, not a sample, and not only the ones already shared. A distinct feature is a system even if it currently lives in one object script or has only one user. Still list it.

## Update

1. Observe the project first. Walk it carefully for every distinct system. Do not treat the feature map or the inventory as the systems map.
2. Create `.cursor/gdpstack/` if needed. If `.cursor/gdpstack/systems-map.md` already exists, do not wipe it. Keep existing entries, and add any system you find that is missing. Fill or correct Where, Interface, Users, Variants, and Exceptions from what you observe.
3. If the file is missing, write it using this shape:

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

4. An incomplete map is not done. Do not finish until the index includes every system you found.

## After writing

List the updated systems map in your reply so the user can see it: the index, then the per-system entries. Do not summarize only a sample.

# map storage

inventory, the systems map, and the feature map share one storing shape, each at its existing home. the point of the maps is a walkable type tree with meaningful type names. the goal is to spend tokens only on the path you need: find the holy great sword model by opening `inventory.md` → tools → swords, and never opening characters, unused, or assets.

for how each map is used, see [inventory](2-inventory.md), [systems map](2-systems-map.md), and [feature map](2-feature-map.md).

## shape

the three homes:

- inventory: `.cursor/gdpstack/inventory.md` + `inventory/`
- systems map: `.cursor/gdpstack/systems-map.md` + `systems-map/`
- feature map: stays under `.cursor/skills/verify-<game>/`. do not move it to `.cursor/gdpstack/feature-map/`

`<entry>.md` is the always-read root index. indexes (the root and every mid-level folder) list child types with paths. indexes have no cap. they list types only, not object entries.

a leaf lists objects and caps at 100 objects, not 100 lines. if a leaf would go over 100, it becomes another index of subtypes. never split into numbered chunks: `swords-01.md`, `unused-01.md`, `campaign-01.md` are forbidden.

the root lists types only, not objects. exception: if the whole map is under 100 objects and there is no useful type split yet, a single entry file (index and entries together) is still allowed. setup of a new project still starts as a single file.

example after a type split:

```
.cursor/gdpstack/inventory.md              # types only: characters, tools, ...
.cursor/gdpstack/inventory/
  characters/
    ...
  tools/
    swords.md                              # leaf: holy great sword, ...
  unused.md                                # pointers only; not a root type

.cursor/gdpstack/systems-map.md            # types only
.cursor/gdpstack/systems-map/
  combat/
    attack.md

.cursor/skills/verify-<game>/
  (the existing index)                     # types only, once split
  combat/
    attack.md
```

setup of a new project starts inventory and the systems map as a single file. the feature map starts as an index plus one file per feature, as `/gdp1-setup-proj-verify` writes it. if a type tree already exists, do not wipe it. setup does not split or merge; the update skills own migration, including a stale single file that needs a type split, numbered chunks, unused as a root type, catch-all buckets, or objects dumped in the root.

## type names

type names must be meaningful domain names: characters, castles, tools, clothes, hammers, swords. not catch-all buckets (`assets`, `tmp`, `scratch`) and not numbered slices.

prefer the project's existing folder or taxonomy when those names are meaningful. if a folder name is not a meaningful type (for example `assets/`), do not use it as a type layer — group by what the objects actually are.

add a layer only when the 100-object cap is hit. there is no max depth.

inventory lists reusable objects (Godot: node scenes / placeable reusable objects), not every file under `assets/`. a holy great sword model belongs under tools → swords, not in an assets bucket.

systems use the same walkable type tree at the systems-map home, by distinct system, then a meaningful grouping the project already has if a leaf would go over 100 systems.

features stay one file per feature. do not merge distinct features just to hit a count. the feature index is a type tree with meaningful names. a leaf group over 100 feature files gets a subtype layer.

unused is a facet on the object in its type leaf, or one side `unused.md` of pointers into those leaves. it is not a root type and must not be chunked into `unused/unused-01.md` trees. do not invent an unused tree for systems or features. every system and every feature still belongs on the map.

folder and file names are filesystem-safe and follow the type names (lowercase kebab if you must sanitize).

## budgets

use 40-object hysteresis so files do not flap: split a leaf when it goes over 100 objects; merge a subtype layer when the objects under it fall below 40, so they fit in one leaf. if the whole map falls below 40 objects, collapse back to a single entry file.

for the feature map, collapse only the type layer. a feature stays its own file.

## how to read

- always start at the root index. open only the path you need.
- do not read the whole leaf folder unless you are the matching update or eval skill (for the feature map, `/gdp5-playtest-feature` when checking completeness) reconciling or checking completeness.
- view presents the current index (types and paths), not every leaf body, and tells the caller how to open a branch. if the map is still a single entry file, the index and the per-entry fields may be listed as before.
- update walks the project, reconciles without wiping, covers every entry, and builds or migrates to this tree (including repairing numbered chunks, unused as a root type, catch-all buckets, and objects dumped in the root). "list the updated map" means show the type index tree, not pasted leaf bodies.
- eval (and a full update) may read the whole tree. it also checks: every entry is in exactly one leaf (or in the single file if that allowed shape is in use); the index matches the leaves (no dangling pointers, no orphans); unused pointers are accurate when the inventory uses them; budgets are respected, without merging distinct features; existing completeness and consistency rules still hold.

named fails, not cannot playtest: numbered chunks; objects listed in a typed root; unused as a root type; catch-all or meaningless type names; a leaf over 100 objects; inventory that treats raw asset files as reusable objects. point to the matching `/gdp3-update-*`.

## writers

`/gdp3-update-inventory`, `/gdp3-update-system-map`, and `/gdp3-update-feature-map` are the migration. view, eval, revamp, setup, help, and playtest understand both the single-file and the type-tree shapes. if a stale tree still uses the old shape, the next update repairs it.

```mermaid
flowchart LR
    subgraph walk["read example"]
        A[need the holy great sword] --> B["start at inventory.md"]
        B --> C[open tools]
        C --> D[open swords]
        D --> E[read that leaf]
        B -.-> F["do not open characters, castles, clothes, etc."]
        C -.-> G["do not open bows, hammers, etc."]
    end
    subgraph split["write: split and merge"]
        U["/gdp3-update-*"] --> V[view without wiping]
        V --> W{a leaf is over 100 objects?}
        W -->|yes| X[that leaf becomes an index of meaningful subtypes]
        W -->|no| Y{objects under a subtype layer are under 40?}
        Y -->|yes| Z[collapse that layer into one leaf]
        Y -->|no| K[keep the current tree]
        X --> H[never numbered chunks or catch-all buckets]
        Z --> H
        K --> H
    end
```

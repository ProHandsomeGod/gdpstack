# map storage

inventory, the systems map, and the feature map share one storing shape. the point of the maps is a walkable type tree with meaningful type names.

the goal is to spend tokens only on the path you need: find the holy great sword model by opening `inventory.md` -> `tools.md` -> `leaves/tools-swords.md`, and never opening characters, unused, or assets.

for how each map is used, see [inventory](2-inventory.md), [systems map](2-systems-map.md), and [feature map](2-feature-map.md).

## shape

the three homes:

- inventory: `.cursor/gdpstack/inventory/` with root `inventory.md` and `leaves/` inside that folder
- systems map: `.cursor/gdpstack/systems-map/` with root `systems-map.md` and `leaves/` inside that folder
- feature map: stays under `.cursor/skills/verify-<game>/`, with the feature-map root and mid-indexes in that folder and `leaves/` inside it.

physical layout:

```
<map-home>/
  <root>.md                 # root index (types only), or the single entry file when the whole map is under 30 and there is no type split yet
  <mid-index>.md            # indexes only: child types with paths, no objects
  leaves/
    <path-prefixed-leaf>.md # leaves only: object lists, cap 30
```

indexes (the root and every mid-level type file) stay in the top folder with the root. they list child types with paths. indexes have no cap. they list types only, not object entries. there is no line cap.

a leaf lists objects and caps at 30 objects. if a leaf would go over 30, that leaf becomes an index of subtypes: the file moves from `leaves/tools.md` to `tools.md` in the top folder, and new subtype leaves go in `leaves/` (for example `leaves/tools-swords.md`).

filenames are path-prefixed. deeper types encode the type path: `tools-swords.md`. the prefix is what prevents same-folder collisions.

example after a type split:

```
.cursor/gdpstack/inventory/
  inventory.md              # types only: characters, tools, ...
  tools.md                  # mid-index: types only, once tools is split
  unused.md                 # pointers only; not a root type; not in leaves/
  leaves/
    characters.md           # leaf: object list
    tools-swords.md         # leaf: holy great sword, ...

.cursor/gdpstack/systems-map/
  systems-map.md            # types only
  combat.md                 # mid-index, once combat is split
  leaves/
    combat-attack.md

.cursor/skills/verify-<game>/
  (the existing index)      # types only, once split
  combat.md                 # mid-index, once that type is split
  leaves/
    combat-attack.md
```

setup does not split or merge, and does not edit old root or old flat layout; the update skills own editing,
  - including moving a root left at the old location (`.cursor/gdpstack/inventory.md` or `.cursor/gdpstack/systems-map.md` beside the folder),
  - flattening nested type directories,
  - renaming to path-prefixed siblings,
  - then moving files that list objects into `leaves/` and keeping indexes in the top folder.

## type names

- type names must be meaningful domain names: characters, castles, tools, clothes, hammers, swords.
- add a layer only when the 30-object cap is hit. there is no max depth.
- inventory lists reusable objects (Godot: node scenes / placeable reusable objects).
- systems use the same walkable type tree at the systems-map home, by distinct system.
- features stay one file per feature. "30 objects" on the systems map means systems; on the feature map it means feature files.

## budgets

split a leaf when it goes over 30 objects; merge a subtype layer when the objects under it fall below 15.

for the feature map, collapse only the type layer.

## how to read

- always start at the root index (e.g. inventory.md). open only the path you need (mid-indexes in the top folder, then the leaf in `leaves/`).

## writers

`/gdp3-update-inventory`, `/gdp3-update-system-map`, and `/gdp3-update-feature-map`. after an edit, patch only the affected entries and their index path (including a local 30/15 split or merge of that leaf). a full `/gdp3-update-*` is for completeness, migration, and repair. view, eval, revamp, setup, help, and playtest understand both the single-file and the type-tree shapes. if a tree still uses the old shape, the next update repairs it.

```mermaid
flowchart LR
    subgraph walk["read example"]
        A[need the holy great sword] --> B["start at inventory/inventory.md"]
        B --> C["open tools.md"]
        C --> D["open leaves/tools-swords.md"]
        D --> E[read that leaf]
        B -.-> F["do not open characters, castles, clothes, etc."]
        C -.-> G["do not open bows, hammers, etc."]
    end
    subgraph layout["index and leaves layout"]
        R["inventory/inventory.md"] --> T["tools.md"]
        R --> CH["leaves/characters.md"]
        R --> UP["unused.md pointers only"]
        T --> TS["leaves/tools-swords.md"]
        T --> TB["leaves/tools-bows.md"]
    end
    subgraph split["write: split and merge"]
        U["/gdp3-update-*, or a local patch of that leaf"] --> V[scan and view]
        V --> W{a leaf is over 30 objects?}
        W -->|yes| X[that leaf becomes an index of subtypes]
        W -->|no| Y{objects under a subtype layer are under 15?}
        Y -->|yes| Z[collapse that layer into one leaf]
        Y -->|no| K[keep the current tree]
        X --> H["structure: indexes in top folder, objects in /leaves"]
        Z --> H
        K --> H
    end
```

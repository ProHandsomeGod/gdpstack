# map storage

inventory, the systems map, and the feature map share this. the point of the maps is a walkable type tree with meaningful type names.

the goal is to spend tokens only on the path you need: find the holy great sword model by opening `INDEX.md` -> `tools.md` -> `tools-swords.md`, and never reading characters, castles, etc.

## shape

the three homes:
- inventory: `<project folder>/.gdpstack/maps/inventory/` with root `INDEX.md`, internal nodes md, and `leaves/`.
- systems map: `<project folder>/.gdpstack/maps/systems-map/` with root `INDEX.md`, internal nodes md, and `leaves/`.
- feature map: `<project folder>/.gdpstack/maps/feature-map/` with root `INDEX.md`, internal nodes md, and `leaves/`.

layout:
```
<map-home>/
  INDEX.md                    # root index (types), or single file when there is no type split
  <mid-index>.md              # indexes, paths
  leaves/
    <path-prefixed-leaf>.md   # leaves: object lists, cap 30
```

indexes (the root and mid-level files) stay in the top folder. they list child types with paths. indexes have no cap.

a leaf lists objects and caps at 30 objects. if a leaf go over 30, that leaf becomes an index of subtypes:
  - the file moves from `leaves/tools.md` to `tools.md` in the top folder.
  - new subtype leaves go in `leaves/` (for example `leaves/tools-swords.md`).

filenames are path-prefixed. deeper types encode the type path: `tools-swords.md`. the prefix is what prevents same-folder collisions.

example after a type split:
```
.gdpstack/maps/inventory/
  INDEX.md                  # types only: characters, tools, ...
  tools.md                  # mid-index: types only
  unused.md                 # pointers for unused items
  leaves/
    tools-swords.md         # leaf: holy great sword, ...
    characters.md

.gdpstack/maps/systems-map/
  INDEX.md                  # types only
  combat.md                 # mid-index
  leaves/
    combat-attack.md

.gdpstack/maps/feature-map/
  INDEX.md                  # types only
  combat.md                 # mid-index
  leaves/
    combat-attack.md
```

setup does not edit, the update skills does, including:
  - flattening nested type directories.
  - moving files that list objects into `leaves/` and keeping indexes in the top folder.

## type names

- type names must be meaningful domain names: characters, castles, tools, clothes, hammers, swords.
- add a layer only when the 30 objects cap is hit. there is no max depth.
- inventory lists reusable objects (Godot: node scenes / placeable reusable objects).
- systems use the same walkable type tree at the systems-map home, by distinct system.
- features stay one file per feature.
- "30 objects" on the systems map means systems, on the feature map means features.

## budgets

split a leaf when it goes over 30 objects, merge a subtype layer when the objects under it below 15.

for the feature map, collapse only the type layer.

## how to read

always start at the root index (e.g. INDEX.md). open only the path you need (mid-indexes in the top folder, then the leaf in `leaves/`).

## writers

- `/gdp3-update-inventory`, `/gdp3-update-system-map`, and `/gdp3-update-feature-map`.
- a full `/gdp3-update-*` is for completeness, migration, and repair.
- after an edit, patch only the affected entries and their index path (including split, merge).

```mermaid
flowchart LR
    subgraph layout["index and leaves layout"]
        R["inventory/INDEX.md"] --> T["tools.md"]
        R --> CH["leaves/characters.md"]
        R --> UP["unused.md: pointers"]
        T --> TS["leaves/tools-swords.md"]
        T --> TB["leaves/tools-bows.md"]
    end
    subgraph walk["read"]
        A[need the holy great sword] --> B["start at inventory/INDEX.md"]
        B --> C["open tools.md"]
        C --> D["open leaves/tools-swords.md"]
        D --> E[read that leaf]
        B -.-> F["do not open characters, castles, clothes, etc."]
        C -.-> G["do not open bows, hammers, etc."]
    end
    subgraph split["write: split and merge"]
        U["/gdp3-update-*, or a patch of that leaf"] --> V[scan and view]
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

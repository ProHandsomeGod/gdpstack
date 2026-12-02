# map storage

inventory, the systems map, and the feature map share one storing shape. the point of the maps is a walkable type tree with meaningful type names. the goal is to spend tokens only on the path you need: find the holy great sword model by opening `inventory.md` → `tools.md` → `leaves/tools-swords.md`, and never opening characters, unused, or assets.

map-use rules live in the matching inventory, systems, or feature skill.

## shape

the three homes:

- inventory: `.cursor/gdpstack/inventory/` with root `inventory.md` and `leaves/` inside that folder
- systems map: `.cursor/gdpstack/systems-map/` with root `systems-map.md` and `leaves/` inside that folder
- feature map: stays under `.cursor/skills/verify-<game>/`, with the feature-map root and mid-indexes in that folder and `leaves/` inside it. do not move it to `.cursor/gdpstack/feature-map/`, and do not mix it into the gdpstack folders

physical layout:

```
<map-home>/
  <root>.md                 # root index (types only), or the single entry file when the whole map is under 30 and there is no type split yet
  <mid-index>.md            # indexes only: child types with paths, no objects
  leaves/
    <path-prefixed-leaf>.md # leaves only: object lists, cap 30
```

indexes (the root and every mid-level type file) stay in the top folder with the root. they list child types with paths, types only, not objects. no cap, including no line cap.

a leaf lists objects and caps at 30 objects, not 30 lines. a type that lists objects is a leaf even if it is a first-level type: `leaves/tools.md`, not `tools.md` in the top folder. if a leaf would go over 30, that leaf becomes an index of subtypes. the file moves from `leaves/tools.md` to `tools.md` in the top folder, and new subtype leaves go in `leaves/` (for example `leaves/tools-swords.md`). never split into numbered chunks: `swords-01.md`, `unused-01.md`, `campaign-01.md` are forbidden.

the root file never goes in `leaves/`, even when it still lists objects as a single-file map. the root lists types only, not objects, except when the whole map is under 30 objects and there is no useful type split yet. a single entry file (index and entries together) is then still allowed, at the root path above.

filenames are path-prefixed, with no depth numbers. the root stays `inventory.md` / `systems-map.md` (and the existing feature-map root name). first-layer types are `tools.md`, `characters.md`. deeper types encode the type path: `tools-swords.md`, not `tools/swords.md`, not `2-swords.md`, not `1-tools-2-swords.md`. the prefix prevents same-folder collisions.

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

setup of a new project starts inventory and the systems map as a single file at those homes, and may create an empty `leaves/` there. the feature map starts as an index plus one file per feature, as `/gdp1-setup-proj-verify` writes it, with those feature files in `leaves/`. if a type tree already exists, do not wipe it. setup does not split, merge, or migrate an old root or an old flat layout. the update skills own migration.

## type names

type names must be meaningful domain names: characters, castles, tools, clothes, hammers, swords. not catch-all buckets (`assets`, `tmp`, `scratch`) and not numbered slices.

prefer the project's existing folder or taxonomy when those names are meaningful. if a folder name is not a meaningful type (for example `assets/`), do not use it as a type layer. group by what the objects actually are.

add a layer only when the 30-object cap is hit. there is no max depth.

inventory lists reusable objects (Godot: node scenes / placeable reusable objects), not every file under `assets/`. a holy great sword model belongs under tools → swords, not in an assets bucket.

systems use the same walkable type tree at the systems-map home, by distinct system, then a meaningful grouping the project already has if a leaf would go over 30 systems.

features stay one file per feature. do not merge distinct features just to hit a count. the feature index is a type tree with meaningful names. a leaf group over 30 feature files gets a subtype layer. "30 objects" on the systems map means systems; on the feature map it means feature files.

unused is a facet on the object in its type leaf, or one side `unused.md` of pointers in the inventory top folder, not in `leaves/`. it is not a root type and must not be chunked into `unused-01.md` trees. do not invent an unused tree for systems or features. every system and every feature still belongs on the map.

folder and file names are filesystem-safe and follow the type names (lowercase kebab if you must sanitize). deeper files use the path-prefixed form above.

## budgets

use 15-object hysteresis so files do not flap: split a leaf when it goes over 30 objects; merge a subtype layer when the objects under it fall below 15, so they fit in one leaf. when a layer collapses below 15, the index moves into `leaves/` if it now lists objects. if the whole map falls below 15 objects, collapse back to a single entry file at the root (never into `leaves/`).

for the feature map, collapse only the type layer. never merge distinct features just to hit a count. a feature stays its own file.

## how to read

- always start at the root index. open only the path you need (mid-indexes in the top folder, then the leaf in `leaves/`).
- do not read the whole map folder unless you are the matching update or eval skill (for the feature map, `/gdp5-playtest-feature` when checking completeness) reconciling or checking completeness. eval and a full update may read the whole tree including `leaves/`.
- view presents the current index (types and paths), not every leaf body, and tells the caller how to open a branch. if the map is still a single entry file, the index and the per-entry fields may be listed as before. if only an old-location root exists, view may present that file, points to `/gdp3-update-*`, and does not migrate.
- update walks the project, reconciles without wiping, covers every entry, and builds or migrates to this tree. "list the updated map" means show the type index tree, not pasted leaf bodies.
- eval also checks: every entry is in exactly one leaf (or in the single file if that allowed shape is in use); the index matches the leaves (no dangling pointers, no orphans); unused pointers are accurate when the inventory uses them; budgets are respected, without merging distinct features; existing completeness and consistency rules still hold; leaves sit in `leaves/`; indexes sit in the top folder; the root is never in `leaves/`.

named fails, not cannot playtest: numbered chunks; objects listed in a typed root; unused as a root type; catch-all or meaningless type names; a leaf over 30 objects; inventory that treats raw asset files as reusable objects; nested type folders when the map should be flat; a root index left at the old location (`.cursor/gdpstack/inventory.md` or `.cursor/gdpstack/systems-map.md` beside the folder); depth-numbered or unprefixed colliding names; a leaf sitting in the top folder (except the unsplit root); an index sitting in `leaves/`. point to the matching `/gdp3-update-*`.

## incremental patch

after each edit that creates, changes, moves, or removes a reusable object, system, or feature, patch only those entries and their index path. apply a local 30/15 split or merge of that leaf, same rules as above. leave unrelated maps and leaves alone. open only the path you need; do not scan the rest of the map or the whole project for this patch.

adding a new system to the map before it is written, a new reusable object when you make it, or a feature map entry and its observable end state before that feature can pass, is this same patch, not a second procedure.

`/gdp3-update-*` stays the completeness, migration, and repair tool: a full project scan. do not invent a slash command for the patch. call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout (old root beside the folder, flat all-files-in-the-top-folder, typed subfolders). if the affected entries were already patched and that map is already in the current allowed layout (a single file, or indexes at the root plus a `leaves/` tree), skip the full update.

## writers

`/gdp3-update-inventory`, `/gdp3-update-system-map`, and `/gdp3-update-feature-map` are the migration, completeness scan, and repair. mid-task and after-edit writes use the incremental patch above, not a full update by default. view, eval, revamp, setup, help, and playtest understand both the single-file and the type-tree shapes.

update migrates a stale tree, including: moving a root left at the old location (`.cursor/gdpstack/inventory.md` or `.cursor/gdpstack/systems-map.md` beside the folder); flattening nested type directories; renaming to path-prefixed siblings; moving files that list objects into `leaves/` and keeping indexes in the top folder; a stale single file that needs a type split; numbered chunks; unused as a root type; catch-all buckets; objects dumped in the root (except the unsplit single-file root); old 100/40 or any other caps; and the previous flat all-files-in-the-top-folder layout. if a stale tree still uses any of that old shape, the next update repairs it.

```mermaid
flowchart LR
    subgraph walk["read example"]
        A[need the holy great sword] --> B["start at inventory/inventory.md"]
        B --> C["open tools.md"]
        C --> D["open leaves/tools-swords.md"]
        D --> E[read that leaf]
        B -.-> F["do not open characters, unused, or assets"]
        C -.-> G["do not open leaves/tools-bows, leaves/tools-hammers, etc."]
    end
    subgraph layout["index and leaves layout"]
        R["inventory/inventory.md"] --> T["tools.md"]
        R --> CH["leaves/characters.md"]
        R --> UP["unused.md pointers only"]
        T --> TS["leaves/tools-swords.md"]
        T --> TB["leaves/tools-bows.md"]
    end
    subgraph split["write: split and merge"]
        U["/gdp3-update-*, or a local patch of that leaf"] --> V[view without wiping]
        V --> W{a leaf is over 30 objects?}
        W -->|yes| X[that leaf becomes an index of meaningful subtypes]
        W -->|no| Y{objects under a subtype layer are under 15?}
        Y -->|yes| Z[collapse that layer into one leaf]
        Y -->|no| K[keep the current tree]
        X --> H["indexes in the top folder, leaves in leaves/; path-prefixed names; never numbered chunks or catch-all buckets"]
        Z --> H
        K --> H
    end
```

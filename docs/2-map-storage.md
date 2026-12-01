# map storage

inventory, the systems map, and the feature map share one storing shape, each at its existing home. the goal is to spend tokens only on the path you need, not the whole map.

for how each map is used, see [inventory](2-inventory.md), [systems map](2-systems-map.md), and [feature map](2-feature-map.md).

## shape

`<entry>.md` is the always-read entry point. it is the full map (index and entries together) while under 100 lines; a thin index only (tree, counts, one-line pointers / links) once split. leaf entries live in a same-named folder.

the three homes:

- inventory: `.cursor/gdpstack/inventory.md` + `inventory/`
- systems map: `.cursor/gdpstack/systems-map.md` + `systems-map/`
- feature map: stays under `.cursor/skills/verify-<game>/`.

example after a split:

```
.cursor/gdpstack/inventory.md              # thin index
.cursor/gdpstack/inventory/
  characters/
    mobs/
      skeleton.md
  unused.md                                # pointers only; inventory-specific

.cursor/gdpstack/systems-map.md            # thin index
.cursor/gdpstack/systems-map/
  combat/
    attack.md

.cursor/skills/verify-<game>/
  (the existing index)                     # thin index
  combat/
    attack.md
```

setup of a new project starts inventory and the systems map as a single file. the feature map starts as an index plus one file per feature, as `/gdp1-setup-proj-verify` writes it.

if a split tree already exists, do not wipe it. setup does not split or merge; the update skills own that, including a stale single file that is over budget.

## budgets

- split a file when it exceeds 100 lines (whole file).
- merge a leaf back into its parent when that leaf falls below 40 lines.
- if the whole map fits under 40 lines in one file, collapse the folder back into a single entry file and remove emptied split files.

inventory collapse → `inventory.md`. systems collapse → `systems-map.md`. for the feature map, a single index file with entries in it is allowed if the whole map fits under 40 lines; if they are already one-file-per-feature and still small, keep that shape.

do not merge distinct features into one file just to hit a line count. grouping is only for the index/tree when there are many features.

## taxonomy

use a grouping the project already has. do not invent a taxonomy. never split by arbitrary line chunks. max depth 4 under the same-named folder (for the feature map, under `verify-<game>/`). 

folder and file names are filesystem-safe and follow the project's names (lowercase kebab).

- inventory: by object type (Godot: node scenes / existing scene folders). first split is by top-level type. if a type file still exceeds 100 lines, split by the next existing subtype. last resort: a stable key (for example alphabetical ranges).
- systems: by distinct system, then a grouping the project already has if one system file is still over budget.
- features: stay one file per feature, with typed subfolders when the index (or a group) exceeds 100 lines.

unused.md pointers are inventory-only: each inventory entry still records users (or no user); the index shows in-use vs unused counts;
- `inventory/unused.md` is pointers into the same type files, not a second copy of entries. do not invent an unused tree for systems or features. every system and every feature still belongs on the map.

## how to read

- always start at the index. open only the leaf on the path you need (for example character → mobs → skeleton).

- do not read the whole leaf folder unless you are the matching update or eval skill (for the feature map, `/gdp5-playtest-feature` when checking completeness) reconciling or checking completeness.

- view presents the index (tree, counts, paths), not every leaf body. tell the caller how to open a branch. if the map is still a single file under the 100-line budget, the index and the per-entry fields may be listed as before.

- update still walks the project, reconciles without wiping, covers every entry, splits or merges as needed, and lists the updated map. "list the updated map" means show the complete index tree (every item named as a pointer, or category + count when the index itself would exceed 100 lines of names). do not paste every leaf body into the chat.

- eval (and a full update) may read the whole tree. it also checks: every entry is in exactly one leaf (or the single file, or, for features, the single index if that allowed shape is in use); the index matches the leaves (no dangling pointers, no orphans); unused pointers are accurate when the inventory uses them; split/merge budgets are respected, without merging distinct features; existing completeness and consistency rules still hold.

## writers

`/gdp3-update-inventory`, `/gdp3-update-system-map`, and `/gdp3-update-feature-map`. view, eval, revamp, setup, help, and playtest understand both the single-file and the split-folder shapes. if a stale single file or index is over budget, the next update splits it.

```mermaid
flowchart LR
    subgraph read["read"]
        A[need an entry] --> B[start at the index]
        B --> C{small or large map?}
        C -->|small| D[index and entries are in that file]
        C -->|large| E[follow the type path]
        E --> F[open only that one leaf]
    end
    subgraph update["update"]
        U["/gdp3-update-*"] --> V[reconcile without wiping]
        V --> W{a file exceeds 100 lines?}
        W -->|yes| X[split by the next existing type]
        W -->|no| Y{a leaf is under 40 lines?}
        Y -->|yes| Z[merge it into its parent]
        Y -->|no| K[keep the current shape]
        X --> H{whole map fits under 40 lines?}
        Z --> H
        K --> H
        H -->|yes| I[collapse back to one entry file]
        H -->|no| J[keep the split tree]
    end
```

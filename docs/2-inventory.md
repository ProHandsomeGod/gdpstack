# inventory

the inventory lists every reusable object in the project (in Godot: node scenes). enter it at `.gdpstack/maps/inventory/inventory.md`. storing shape, budgets, and how to read are in [map storage](2-map-storage.md).

- `/gdp2-view-inventory` reads the index and tells you how to open a branch.
- `/gdp3-update-inventory` scans the project and refreshes it so every reusable object is listed, and splits or merges files as needed.
- `/gdp5-eval-inventory` evals whether anything should be made a reusable object, whether current objects are flexible enough for variable edits, and whether something that can be placed or tuned in the engine's scene is generated from code. it also checks the index and the split layout. a composition miss is a named fail, not cannot playtest.
- `/gdp4-revamp-inventory` does that revamp, including moving placeable structure into the scene.

if something can be placed or tuned in the engine's scene, put it there. do not generate that structure from code. a value tuned in a scene reads its number from the stats control scripts and keeps no copy. code is for behavior and for true runtime spawns.

```mermaid
flowchart TD
    A[before any edit] --> B["/gdp2-view-inventory"]
    B --> C{what does this task change?}
    C -->|existing reusable object| D[place and tune / reuse it]
    C -->|can be placed or tuned in the scene| P[place it there, do not generate from code]
    C -->|should be reusable, or used more than once| E[extract, add to the inventory]
    C -->|new reusable object| F[add it to the inventory, then make it]
    D --> G[all users of that object get the change]
    P --> G
    E --> G
    F --> G
    G --> H["patch affected inventory entries"]
    H --> I{"/gdp5-eval-inventory"}
    I -->|should be reusable, generated from code, or not flexible enough| J["fail, or /gdp4-revamp-inventory"]
    I -->|ok| K[continue]
```

the inventory lists reusable objects (Godot: node scenes / placeable reusable objects), not every file under `assets/`. `unused.md` stays in the inventory top folder, not in `leaves/`. it is not a root type and must not be chunked.

unused objects may be `/gdp4-trash-clean` uncertain candidates only if they also fail the future-use test (no planned or upcoming note in the maps). they wait for the user and are not auto-deleted after a passing test.

see [trash clean](4-trash-clean.md).
see [map storage](2-map-storage.md).

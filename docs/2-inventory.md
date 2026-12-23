# inventory: `<project folder>/.gdpstack/maps/`

the inventory lists every reusable object in the project (e.g. Godot node scenes, Unity prefabs).

if something can be placed or tuned in the engine's scene, put it there. do not generate that structure from code. code is for behavior and for true runtime spawns.

- `/gdp2-view-inventory` reads the index.
- `/gdp3-update-inventory` scans the project and refreshes it so every reusable object is listed, and splits or merges files as needed.
- `/gdp5-eval-inventory` evals whether anything should be made a reusable object, whether current objects are flexible enough for variable edits, and whether something that can be placed or tuned in the engine's scene is generated from code. it also checks the index and the split layout.
- `/gdp4-revamp-inventory` does that revamp.

```mermaid
flowchart TD
    A[before any edit] --> B["/gdp2-view-inventory"]
    B --> C{what does this task change?}
    C -->|existing inventory object| D[tune / reuse it]
    C -->|in code: can be placed in the scene| P[place it there, not generate from code]
    C -->|in scene: should be reusable| E[extract, add to the inventory]
    C -->|new reusable object| F[add it to the inventory, then make it]
    D --> G[all users of that object get the change]
    P --> G
    E --> G
    F --> G
    G --> H["patch affected inventory entries"]
    H --> I{"/gdp5-eval-inventory"}
    I -->|should be reusable, generated from code, or not flexible enough| J["/gdp4-revamp-inventory"]
    I -->|ok| K[continue]
```

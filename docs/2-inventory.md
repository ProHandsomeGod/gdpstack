# inventory

the inventory lists every reusable object in the project (in Godot: node scenes). enter it at `.cursor/gdpstack/inventory.md`. storing shape, budgets, and how to read are in [map storage](2-map-storage.md).

- `/gdp2-view-inventory` reads the index and tells you how to open a branch.
- `/gdp3-update-inventory` scans the project and refreshes it so every reusable object is listed, and splits or merges files as needed.
- `/gdp5-eval-inventory` evals whether anything should be made a reusable object, and whether current objects are flexible enough for variable edits. it also checks the index and the split layout.
- `/gdp4-revamp-inventory` does that revamp.

```mermaid
flowchart TD
    A[before any edit] --> B["/gdp2-view-inventory"]
    B --> C{what this task change?}
    C -->|existing reusable object| D[place and tune / reuse it]
    C -->|should be reusable, or used more than once| E[extract, add to the inventory]
    C -->|new reusable object| F[add it to the inventory, then make it]
    D --> G[all users of that object get the change]
    E --> G
    F --> G
    G --> H["/gdp3-update-inventory, confirm it lists every reusable object"]
    H --> I{"/gdp5-eval-inventory"}
    I -->|should be reusable, or not flexible enough| J["fail, or /gdp4-revamp-inventory"]
    I -->|ok| K[continue]
```

each entry records users (or no user). the index shows in-use vs unused counts. a short `inventory/unused.md` lists unused items as pointers into the same type files. do not split the tree into have-user / no-user copies of the same types.

see [map storage](2-map-storage.md).

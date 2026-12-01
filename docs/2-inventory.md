# inventory

the inventory (`.cursor/gdpstack/inventory.md`) lists every reusable object in the project (in Godot: node scenes).

- `/gdp2-view-inventory` reads it.
- `/gdp3-update-inventory` scans the project and refreshes it so every reusable object is listed.
- `/gdp5-eval-inventory` evals whether anything should be made a reusable object, and whether current objects are flexible enough for variable edits.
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

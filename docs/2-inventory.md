# inventory

the inventory (`.cursor/gdpstack/inventory.md`) lists every reusable object in the project (in Godot: node scenes).

- `/gdp2-view-inventory` reads it.
- `/gdp3-update-inventory` scans the project and refreshes it so every reusable object is listed.
- `/gdp5-eval-inventory` evals whether anything should be made a reusable object, and whether current objects are flexible enough for variable edits.
- `/gdp4-revamp-inventory` does that revamp.

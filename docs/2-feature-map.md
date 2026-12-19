# feature map

the feature map lists every feature and its observable end state, from the player's point of view. it stays under `.gdpstack/maps/feature-map/`.

a feature stays its own file. `/gdp1-setup` writes an index plus one file per seeded feature. an eval or playtest gets the feature map and the target; see [verify playtest](3-verify-playtest.md).

- `/gdp2-view-feature-map` reads the index and tells you how to open a branch.
- `/gdp3-update-feature-map` scans the project and refreshes it so every feature is listed with an observable end state, and splits or merges the index tree as needed.
- `/gdp5-playtest-feature` playtests features against that map, and may fail if the map is incomplete.
- `/gdp1-setup` writes the first map (an index plus one file per seeded feature).

```mermaid
flowchart TD
    A[before a playtest] --> B["/gdp2-view-feature-map"]
    B --> C{map complete for this scope?}
    C -->|missing or incomplete| D["/gdp3-update-feature-map"]
    D --> E{"/gdp5-playtest-feature: same playtester eval-and-fix"}
    C -->|yes| E
    E -->|finished after a fix| ENEW["spawn new playtester"]
    ENEW --> E
    E -->|pass, no fix| G[continue]
    E -->|cannot playtest| H[cannot playtest]
```

the index is a type tree with meaningful names. storing shape, budgets, and how to read are in [map storage](2-map-storage.md).

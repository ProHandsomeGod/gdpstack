# feature map

the feature map lists every feature and its observable end state, from the player's point of view. it stays under `.cursor/skills/verify-<game>/`.

a feature stays its own file. `/gdp1-setup-proj-verify` writes an index plus one file per seeded feature. `verify-<game>` is also the playtest bind; see [verify playtest](3-verify-playtest.md).

- `/gdp2-view-feature-map` reads the index and tells you how to open a branch.
- `/gdp3-update-feature-map` scans the project and refreshes it so every feature is listed with an observable end state, and splits or merges the index tree as needed.
- `/gdp5-playtest-feature` playtests features against that map, and may fail if the map is incomplete.
- `/gdp1-setup-proj-verify` writes the first map (an index plus one file per seeded feature).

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

the index is a type tree with meaningful names. a feature stays its own file. do not move the map to `.cursor/gdpstack/feature-map/`. storing shape, budgets, and how to read are in [map storage](2-map-storage.md).

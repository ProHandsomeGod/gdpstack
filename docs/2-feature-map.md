# feature map: `<project folder>/.gdpstack/maps/feature-map/`

the feature map lists every feature and its observable end state, from the player's point of view.

- `/gdp2-view-feature-map` reads the index.
- `/gdp3-update-feature-map` scans the project and refreshes it so every feature is listed with an observable end state, and splits or merges the index tree as needed.
- `/gdp5-playtest-feature` playtests features against that map, and may fail if the map is incomplete.
- `/gdp1-setup` writes the first map (an index and one file per feature).

```mermaid
flowchart TD
    A[before a playtest] --> B["/gdp2-view-feature-map"]
    B --> C{map complete for this scope?}
    C -->|missing or incomplete map| D["/gdp3-update-feature-map"]
    D --> E{"/gdp5-playtest-feature: eval and fix"}
    C -->|yes| E
    E -->|finished after a fix| ENEW["spawn new subagent"]
    ENEW --> E
    E -->|pass, no fix| G[continue]
    E -->|cannot playtest| H[cannot playtest]
```

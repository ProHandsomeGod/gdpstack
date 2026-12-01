# systems map

the systems map lists every system in the project. enter it at `.cursor/gdpstack/systems-map/systems-map.md`.
- a new system is added there before it is written.
- edit a system in one place, and everyone who uses it gets the change.
---
- `/gdp2-view-system-map` reads the index and tells you how to open a branch.
- `/gdp3-update-system-map` scans the project and refreshes it so every system is listed, and splits or merges files as needed.
- `/gdp5-eval-system` evals whether any system should be revamped. it also checks the index and the split layout.
- `/gdp4-revamp-system` does that revamp.

```mermaid
flowchart TD
    A[before any edit] --> B["/gdp2-view-system-map"]
    B --> C{what this task change?}
    C -->|existing system| D[edit only that system]
    C -->|new user, or a similar system exists| E[wire the existing system]
    C -->|new distinct system| F[add it to the map, then implement]
    D --> G[all users get the change]
    E --> G
    F --> G
    G --> H["/gdp3-update-system-map, confirm map lists every system"]
    H --> I{"/gdp5-eval-system"}
    I -->|missing, fork, or object-tied| J[fail]
    I -->|complete and consistent| PS{"/gdp5-playtest-system"}
    PS -->|fail| J
    PS -->|pass| PF{"/gdp5-playtest-feature"}
    PF -->|fail| J
    PF -->|pass| K[continue]
    PS -->|cannot playtest| CPT[cannot playtest]
    PF -->|cannot playtest| CPT
```

a missing system on the map, a second similar system, or a change that does not apply to all users, fails `/gdp5-eval-system`.

after the map update, the gate is `/gdp5-eval-system`, then `/gdp5-playtest-system`, then `/gdp5-playtest-feature`. a fail on any of them fails this flow.

storing shape, budgets, and how to read are in [map storage](2-map-storage.md).

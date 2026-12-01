# systems map

the systems map (`.cursor/gdpstack/systems-map.md`) lists every system in the project.
- a new system is added there before it is written.
- edit a system in one place, and everyone who uses it gets the change.
---
- `/gdp2-view-system-map` reads it.
- `/gdp3-update-system-map` scans the project and refreshes it so every system is listed.
- `/gdp5-eval-system` evals whether any system should be revamped.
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
    H --> I{"/gdp5-playtest-feature: completeness and consistency"}
    I -->|missing, fork, or object-tied| J[fail]
    I -->|complete and consistent| K[continue the playtest]
```

a missing system on the map, a second similar system, or a change that does not apply to all users, fails `/gdp5-playtest-feature`.

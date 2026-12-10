# edit checkpoint

before a mutating edit, the agent requests a local git snapshot with a job file, and the open engine add-on runs git. if that edit breaks the game (it will not boot, crashes, or cannot be played), the agent rolls back and tries a different approach, up to 3 times, then stays on the last working tree.

this does not need GitHub. if the project already has git, that repo is left alone. if it does not, the open engine add-on may create a temporary local git repo, and deletes it when the edit run finishes.

```mermaid
flowchart TD
  A[snapshot at the start of the mutating attempt] --> B[edit]
  B --> C{did the attempt leave the game playable?}
  C -->|yes| D[keep the tree]
  C -->|broke playability, and it used to be fine| E[restore the snapshot]
  E --> F{restore-and-retry cycles under cap?}
  F -->|yes| G[retry the same step, different approach]
  G --> A
  F -->|cap hit| H[stay on the last working tree and report]
```

a feel, fun, or other playtest fail does not roll back while the game still runs. `/gdp4-trash-clean` still uses its own holding and restore path.

the default flow is in [work flow](1-work-flow.md).

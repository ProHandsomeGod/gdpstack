# edit checkpoint

before a mutating edit, the agent takes a local git snapshot. if that edit breaks the game (it will not boot, crashes, or cannot be played), the agent rolls back and tries a different approach, up to 3 times.

this does not need GitHub. if the project already has git, that repo is left alone. if it does not, the agent may create a temporary local git repo, and deletes it when the edit run finishes.

```mermaid
flowchart TD
  A[snapshot at the start of the mutating edit] --> B[edit]
  B --> C{did the attempt leave the game playable?}
  C -->|yes| D[keep the tree]
  C -->|broke playability, and it used to be fine| E[restore the snapshot]
  E --> F{restore and retry cycles under cap?}
  F -->|not cap| G[retry the same step, different approach]
  G --> A
  F -->|cap| H[stay and report]
```

# verify playtest

game's feature map **`verify-<game>`**, a skill generated for this game.

this is the bind, the same way pstack's `verify-<app>` binds to a software project. the flow:

```mermaid
flowchart TD
  A["verify-game starts (for playtest)"] --> B{what kind of test is this?}
  B -->|logic| C[launch brain test]
  B -->|exported game| D[launch the game]
  B -->|visual| E[launch game engine window]
  C --> F{is the game ready to play?}
  D --> F
  E --> F
  F -->|not ready| X[fail closed]
  F -->|ready| G{agent know how to play the game?}
  G -->|yes| H[play and get evidence]
  G -->|no| I[waits for a human to play]
  H --> J[close the game, save evidences]
  I --> J
```

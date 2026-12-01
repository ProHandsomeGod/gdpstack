# verify playtest

game's feature map **`verify-<game>`**, a skill generated for this game. the feature map stays under that skill folder; see [feature map](2-feature-map.md). storing shape is in [map storage](2-map-storage.md).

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
  G -->|no| I[figure out how to play]
  I -->|figured out| H
  I -->|can't| X
  H --> J[close the game, save evidences]
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed.
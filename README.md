# gdpstack

A companion to [pstack](https://github.com/cursor/plugins/tree/main/pstack) for any game project, on any engine.

## How to use

### One time setup
1. Add pstack `/add-plugin pstack` -> `/setup-pstack`.
2. In Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import.
    - If can't import: clone repo to `~/.cursor/plugins/local/` -> reload cursor.
### Per project setup
3. Open the game project folder.
4. Run `/gdp1-setup`. It writes `.cursor/rules/gdpstack.mdc` in this project.
5. Run `/gdp1-proj-verify-skills`. It writes `.cursor/skills/verify-<game>/`, and test it once.
### To use
6. `/poteto-mode`, give a checkable pass or fail like "Add a double jump so the player can reach the high ledge".
7. `/gdp3-ultimate-check` for heavy gameplay checking and editing.

- After you update gdpstack, re-run `Per project setup` in the game project.

## Skills

- `/gdp1-setup` for initial setup (for each project).
- `/gdp1-proj-verify-skills` for advanced setup (for each project).
- `/gdp1-help` to seek help.
---
- `/gdp2-feature-check` to playtest existing features.
- `/gdp2-feel-fun` to playtest feel & fun.
- `/gdp2-full-check` to playtest everything.
---
- `/gdp3-ultimate-check` to call `/gdp2-feature-check`, `/gdp2-feel-fun`, and `/gdp2-full-check`, on playable `verify-<game>`. It loops on edits until all pass as default.

## Work flow

Start with `/poteto-mode` + what you want:

```mermaid
flowchart TD
    A["/poteto-mode"] --> B["matches a pstack playbook"]
    B --> C[Asks for control skills]
    C --> D["Project .mdc"]
    subgraph gdpstack["gdpstack"]
        D --> D1["Rebinds control-ui, control-cli to verify-game"]
        D --> D2[Check what exists for reuse/extend]
        D --> D3[etc.]
        D1 & D2 & D3 --> F["Do the tasks"]
        F --> FG1["/gdp2-feature-check: within blast radius"]
        subgraph verify-game["verify-game: playtests"]
            FG1 -->|Failed, <3 rounds| FFIX[Fix named issues]
            FFIX --> FG1
            FG1 -->|"Passed || >=3 rounds"| S1["/gdp2-feel-fun"]
            S1 -->|Failed, <3 rounds| FIX["Fix named issues"]
            FIX --> S1
            S1 -->|"Passed || >=3 rounds"| S3["/gdp2-full-check"]
            S3 -->|Failed, <3 rounds| S3FIX[Fix named issues]
            S3FIX --> S3
        end
    end
    FG1 -->|Cannot playtest| REV["Return to the pstack playbook"]
    S3 -->|"Passed || >=3 rounds"| REV
```

- During the work:
    - if something can be placed or tuned in the engine's scene, not generate from code.
    - An object used more than once becomes a reusable object.
    - It does not use text when a visual, audio, or alternative can say the same thing.

- During the eval:
    - The main agent and a fresh verifier both playtest. Only both passing is a pass.
    - For real-time games, agents may slow the game so it can finish an action, then set speed back.
    - Feel and fun have no fixed rubric.

### Verify playtest

Game's feature map **`verify-<game>`**, a skill generated for this game. This is the bind, the same way pstack's `verify-<app>` binds to a software project. The flow:

```mermaid
flowchart TD
  A["verify-game starts (for playtest)"] --> B{What kind of test is this?}
  B -->|Logic| C[Launch the invisible brain-test mode]
  B -->|Final exported game| D[Launch the game]
  B -->|Visual| E[Launch a visible game window]
  C --> F[Doctor: Is the game ready to play?]
  D --> F
  E --> F
  F -->|Not ready| X[Fail closed.]
  F -->|Ready| G{Agent know how to play the game?}
  G -->|Yes, and proved| H[Play and get evidence]
  G -->|No| I[Waits for a human to play]
  H --> J[Close the game, save evidences]
  I --> J
```

### Ultimate check & edit

`/gdp3-ultimate-check`, you may declare loop cap when calling.

```mermaid
flowchart TD
    A["/gdp3-ultimate-check"] --> FG1["/gdp2-feature-check: full map"]
    subgraph verify-game["verify-game: playtests"]
        FG1 -->|Failed| FFIX[Fix named issues]
        FFIX --> FG1
        FG1 -->|"Passed || unfixable || >declared cap"| S1["/gdp2-feel-fun"]
        S1 -->|Failed| FIX[Fix named issues]
        FIX --> S1
        S1 -->|"Passed || unfixable || >declared cap"| S3["/gdp2-full-check: whole game flow, full map"]
        S3 -->|Failed| S3FIX[Fix named issues]
        S3FIX --> S3
    end
    FG1 -->|Cannot playtest| NR["Failed"]
    S3 -->|"Unfixable || >declared cap"| NR
    S3 -->|All sections passed| OK["Passed"]
```

Since edits made during testing processes could affect the results of other tests, a full test covering all items is scheduled for the final stage.

## Godot

This plugin was made and tested with Godot (with mcp).

Adapter details in `adapters/godot/`.

---

This plugin is free to use under the MIT license.

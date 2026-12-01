# work flow

start with `/poteto-mode` + what you want.

this is the default per-task playtest flow, not a revamp loop. it does not auto-run `/gdp4-revamp-inventory`, `/gdp4-revamp-system`, or `/gdp4-more-fun`.

those skills, and `/gdp5-eval-inventory`, `/gdp5-eval-system`, and `/gdp5-playtest-system`, are available to call. the heavy eval edit is in [ultimate.md](4-ultimate.md).

```mermaid
flowchart TD
    A["/poteto-mode"] --> B["matches a pstack playbook"]
    B --> C[asks for control skills]
    C --> D["project .mdc"]
    subgraph gdpstack["gdpstack"]
        D --> D1["rebinds control-ui, control-cli to verify-game"]
        D --> D2[check what exists for reuse/extend]
        D --> D3[etc.]
        D1 & D2 & D3 --> F["do the tasks"]
        F --> FG1{"/gdp5-playtest-feature: within blast radius"}
        subgraph verify-game["verify-game: playtests"]
            FG1 -->|failed, <3 rounds| FFIX[fix named issues]
            FFIX --> FG1
            FG1 -->|"passed || >=3 rounds"| S1{"/gdp5-playtest-feel-fun"}
            S1 -->|failed, <3 rounds| FIX["fix named issues"]
            FIX --> S1
            S1 -->|"passed || >=3 rounds"| S3{"/gdp5-playtest-eval-full"}
            S3 -->|failed, <3 rounds| S3FIX[fix named issues]
            S3FIX --> S3
        end
    end
    FG1 -->|cannot playtest| REV["return to the pstack playbook"]
    S3 -->|"passed || >=3 rounds"| REV
```

- during the work:
    - if something can be placed or tuned in the engine's scene, not generate from code.
    - an object used more than once becomes a reusable object.
    - a distinct system is its own system, not a script tied to one object.
    - write a system once. everyone related uses it. editing it changes all users.
    - the systems map list every system. add a new system there before writing it.
    - the inventory lists every reusable object. add a new one there when you make it.
    - it does not use text when a visual, audio, or alternative can say the same thing.

- during the eval:
    - the main agent and a fresh verifier both playtest. only both passing is a pass.
    - for real-time games, agents may slow the game so it can finish an action, then set speed back.
    - feel and fun have no fixed rubric.

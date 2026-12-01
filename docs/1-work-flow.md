# work flow

start with `/poteto-mode` + what you want.

this is the default per-task flow. after edits, call `/gdp2-what-happened`, then update the maps, then the project rule only runs `/gdp5-playtest-eval-full` on the blast radius. it does not also auto-run the individual gdp5 skills as sibling steps. those skills stay callable on their own. `/gdp4-trash-clean` is on-demand; it is not on this main-thread graph. see [trash clean](4-trash-clean.md).

`/gdp5-playtest-eval-full` does [eval inventory, system loop] → [playtest feature, system, feel fun, and perf at the same time loop] (and every future gdp5 eval and playtest will be included). see [full test](3-full-test.md). the heavy eval edit is in [ultimate](4-ultimate.md).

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
        F --> WH["/gdp2-what-happened"]
        WH --> UM["/gdp3-update-inventory, /gdp3-update-system-map"]
        UM --> S3{"/gdp5-playtest-eval-full: blast radius"}
        subgraph verify-game["verify-game: playtests"]
            S3 -->|failed, <3 rounds| S3FIX[fix named issues]
            S3FIX --> S3
        end
    end
    S3 -->|cannot playtest| REV["return to the pstack playbook"]
    S3 -->|done| REV
```

go on to the next step only if inventory eval, system eval, and feature eval and playtest all passed, or cannot playtest in a playtest stage. a cap without those passes is not a pass; the main thread still returns so work does not hang. details in [full test](3-full-test.md).

- during the work:
    - if something can be placed or tuned in the engine's scene, not generate from code.
    - an object used more than once becomes a reusable object.
    - a distinct system is its own system, not a script tied to one object.
    - write a system once. everyone related uses it. editing it changes all users.
    - the systems map list every system. add a new system there before writing it.
    - the inventory lists every reusable object. add a new one there when you make it.
    - it does not use text when a visual, audio, or alternative can say the same thing.

- during the eval:
    - the main thread only evals and playtests the blast radius.
    - the main agent and `playtester` both playtest. only both passing is a pass. see [verify playtest](3-verify-playtest.md).
    - for real-time games, agents may slow the game so it can finish an action, then set speed back.
    - feel and fun have no fixed rubric.

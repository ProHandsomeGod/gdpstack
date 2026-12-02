# work flow

start with `/poteto-mode` + what you want.

this is the default per-task flow. after edits, call `/gdp2-what-happened`, then patch affected map entries (a full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout), then the project rule runs `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-feel-fun`, and `/gdp5-playtest-perf` together on the blast radius.

it does not auto-run `/gdp5-playtest-eval-full`, `/gdp5-eval-inventory`, or `/gdp5-eval-system`. those skills stay callable on their own. `/gdp4-trash-clean` is on-demand; it is not on this main-thread graph. see [trash clean](4-trash-clean.md).

the main-thread playtests run all criteria at once from one shared play; see [verify playtest](3-verify-playtest.md). `/gdp5-playtest-eval-full` is a callable full eval (inventory and systems eval, then that same playtest group). see [full test](3-full-test.md). the heavy eval edit is in [ultimate](4-ultimate.md).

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
        WH --> UM["patch affected map entries"]
        UM --> S3{"playtests: feature, system, feel-fun, perf"}
        subgraph verify-game["verify-game: playtests"]
            S3 -->|failed| S3FIX[fix named issues]
            S3FIX --> S3
        end
    end
    S3 -->|cannot playtest| REV["return to the pstack playbook"]
    S3 -->|done| REV
```

go on to the next step if feature playtest and system playtest passed, or cannot playtest in a playtest stage. a full pass of this playtest set also needs feel, fun, and perf. if those have not passed, go on as not a full pass only on unfixable or a declared cap.

there is no default cap. the main thread still returns so work does not hang. details in [verify playtest](3-verify-playtest.md).

- during the work:
    - if something can be placed or tuned in the engine's scene, not generate from code.
    - an object used more than once becomes a reusable object.
    - a distinct system is its own system, not a script tied to one object.
    - write a system once. everyone related uses it. editing it changes all users.
    - the systems map list every system. add a new system there before writing it.
    - the inventory lists every reusable object. add a new one there when you make it.
    - it does not use text when a visual, audio, or alternative can say the same thing.
    - before a mutating edit, the agent checkpoints and may roll back if the game breaks. see [edit checkpoint](1-edit-checkpoint.md).

- during the eval:
    - the main thread only playtests the blast radius (feature, system, feel-fun, and perf). it does not auto-run inventory or systems eval.
    - the main agent and `playtester` both playtest. only both passing is a pass. see [verify playtest](3-verify-playtest.md).
    - for real-time games, agents may slow the game so it can finish an action, then set speed back.
    - feel and fun: see [feel and fun](3-feel-fun.md).

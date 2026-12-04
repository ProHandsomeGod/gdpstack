# work flow

start with `/poteto-mode` + what you want.

this is the default per-task flow. after edits, call `/gdp2-what-happened`, then patch affected map entries (a full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout). the post-task hook then follows [settings](1-settings.md): light stops there; medium runs `/gdp6-evalp-medium` on the blast radius; full runs `/gdp6-evalp-full`; ultimate runs `/gdp6-evalp-ultimate`. feel-fun is in those hooks only when that setting is on.

`/gdp5-eval-inventory` and `/gdp5-eval-system` stay callable on their own, and are not on the medium hook. `/gdp4-trash-clean` is on-demand; it is not on this main-thread graph. see [trash clean](4-trash-clean.md).

the medium playtests run all criteria in the set at once from one shared play; see [verify playtest](3-verify-playtest.md). `/gdp6-evalp-medium` is that same playtest group as a callable skill (full map on a direct call). `/gdp6-evalp-full` is a callable full eval (inventory and systems eval, then that same playtest group). see [full test](3-full-test.md). the heavy eval edit is in [ultimate](4-ultimate.md).

```mermaid
flowchart TD
    A["/poteto-mode"] --> B["matches a pstack playbook"]
    B --> C[asks for control skills]
    C --> D["project .mdc rebinds control-ui, control-cli to verify-game"]
    subgraph gdpstack["gdpstack"]
        D --> F["do the assigned task, under in-task rules"]
        F --> WH["/gdp2-what-happened"]
        WH --> UM["patch affected map entries"]
        UM --> HOOK{"post-task hook by main thread effort"}
        HOOK -->|medium| MED["/gdp6-evalp-medium on the blast radius"]
        HOOK -->|full| FULL["/gdp6-evalp-full"]
        HOOK -->|ultimate| ULT["/gdp6-evalp-ultimate"]
        MED -->|failed| MFIX[fix named issues]
        MFIX --> MED
        FULL -->|failed| FFIX[fix named issues]
        FFIX --> FULL
        ULT -->|failed| UFIX[fix named issues]
        UFIX --> ULT
    end
    HOOK -->|light| REV["return to the already-running pstack playbook"]
    MED -->|cannot playtest| REV
    MED -->|done| REV
    FULL -->|cannot playtest| REV
    FULL -->|done| REV
    ULT -->|cannot playtest| REV
    ULT -->|done| REV
```

"done" means a full pass, or go on as not a full pass on unfixable or a declared cap. when a playtest hook ran, go on to the next step if feature playtest and system playtest passed, or cannot playtest in a playtest stage. a full pass of the medium set also needs perf, logic, and feel and fun when feel-fun is in the set. if those have not passed, go on as not a full pass only on unfixable or a declared cap.

if a mutating attempt broke a game that used to play, restore first. cannot playtest is not the exit after a successful restore. do not stop `/poteto-mode`.

there is no default cap. the main thread still returns so work does not hang. details in [verify playtest](3-verify-playtest.md). effort and the feel-fun flag are in [settings](1-settings.md).

- during the work:
    - if something can be placed or tuned in the engine's scene, not generate from code.
    - an object used more than once becomes a reusable object.
    - a distinct system is its own system, not a script tied to one object.
    - write a system once. everyone related uses it. editing it changes all users.
    - the systems map lists every system. add a new system there before writing it.
    - the inventory lists every reusable object. add a new one there when you make it.
    - it does not use text when a visual, audio, or alternative can say the same thing.
    - before a mutating edit, the agent checkpoints and may roll back if the game breaks. see [edit checkpoint](1-edit-checkpoint.md).

- during the eval:
    - at medium, the main thread only playtests the blast radius (feature, system, perf, and logic; plus feel-fun if that setting is on). it does not auto-run inventory or systems eval.
    - the main agent and `playtester` both playtest. only both passing is a pass. see [verify playtest](3-verify-playtest.md).
    - for real-time games, agents may slow the game so it can finish an action, then set speed back.
    - feel and fun: see [feel and fun](3-feel-fun.md).

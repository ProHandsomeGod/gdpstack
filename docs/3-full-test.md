# full test

`/gdp5-playtest-eval-full` playtests and evals everything: every current gdp5 eval and playtest, and every future gdp5 eval and playtest will be included here when added.

the flow: [eval inventory, system loop] -> [playtest feature, system, feel fun, and perf at the same time loop].

```mermaid
flowchart TD
    A["/gdp5-playtest-eval-full"] --> I{"/gdp5-eval-inventory"}
    I -->|revamp or fail| IR["fix, including /gdp4-revamp-inventory"]
    IR --> I
    I -->|passed| S{"/gdp5-eval-system"}
    I -->|unfixable or declared cap, not a pass| S
    S -->|revamp or fail| SR["fix, including /gdp4-revamp-system"]
    SR --> S
    S -->|passed| P["playtest feature, system, feel fun, and perf at the same time"]
    S -->|unfixable or declared cap, not a pass| P
    subgraph play["one playtest round"]
        P --> PF["/gdp5-playtest-feature"]
        P --> PS["/gdp5-playtest-system"]
        P --> FUN["/gdp5-playtest-feel-fun"]
        P --> PERF["/gdp5-playtest-perf"]
    end
    PF & PS & FUN & PERF --> R{all four passed?}
    R -->|no| FIX["fix named issues, including /gdp4-more-fun if feel or fun failed"]
    FIX --> P
    R -->|cannot playtest| CPT["go on as cannot playtest, not a pass"]
    R -->|yes, and both evals passed| OK["passed"]
    R -->|unfixable or declared cap, or an eval did not pass| NP["go on, not a pass"]
```

scope:
- the project rule does not call this skill after a task. the main-thread playtest set is in [work flow](1-work-flow.md).
- a direct call of `/gdp5-playtest-eval-full` uses the full map / whole game, not a blast radius.
- when `/gdp6-eval-edit-ultimate` runs this skill as the final full test, it also uses the full map, same as a direct call.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one, or if ultimate owns a declared cap.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or cannot playtest happened in a playtest stage.
- feel, fun, and perf are part of the simultaneous playtest loop, and a full skill pass needs them too. if they have not passed, but inventory, system, and feature eval and playtest have, go on as not a full pass only on unfixable or a declared cap.

those skills stay callable on their own.

`/gdp5-playtest-perf` measures frame time, hitches, and load spikes. procedure is in that skill. evidence is notes plus an in-engine timing log, not video. play, take evidence, then eval; playtester call, verdict, and that flow are in [verify playtest](3-verify-playtest.md).

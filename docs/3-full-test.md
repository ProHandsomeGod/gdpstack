# full test

`/gdp6-evalp-full` playtests and evals everything: every current gdp5 eval and playtest, and every future gdp5 eval and playtest will be included here when added. feel-fun playtest and `/gdp4-more-fun` are in this skill only when that setting is on; see [settings](1-settings.md).

the flow: [eval inventory, system loop] -> [playtest feature, system, perf, logic, and feel fun if on, at the same time loop]. inventory and system evals are scan-only and may run in parallel. before driving the game, follow the `playtest-busy.md` gate.

```mermaid
flowchart TD
    A["/gdp6-evalp-full"] --> I{"/gdp5-eval-inventory"}
    I -->|revamp or fail| IR["fix, including /gdp4-revamp-inventory"]
    IR --> I
    I -->|passed| S{"/gdp5-eval-system"}
    I -->|unfixable or declared cap, not a pass| S
    S -->|revamp or fail| SR["fix, including /gdp4-revamp-system"]
    SR --> S
    S -->|passed| P["playtest set at the same time"]
    S -->|unfixable or declared cap, not a pass| P
    subgraph play["one playtest round"]
        P --> PF["/gdp5-playtest-feature"]
        P --> PS["/gdp5-playtest-system"]
        P --> FUN["/gdp5-playtest-feel-fun, if on"]
        P --> PERF["/gdp5-playtest-perf"]
        P --> LOGIC["/gdp5-evalp-logic"]
    end
    PF & PS & FUN & PERF & LOGIC --> R{all in the set passed?}
    R -->|no| FIX["fix named issues, including /gdp4-more-fun if feel or fun failed"]
    FIX --> P
    R -->|cannot playtest| CPT["go on as cannot playtest, not a pass"]
    R -->|yes, and both evals passed| OK["passed"]
    R -->|unfixable or declared cap, or an eval did not pass| NP["go on, not a pass"]
```

scope:
- the project rule calls this skill after a task when main-thread effort is full. other effort levels are in [work flow](1-work-flow.md) and [settings](1-settings.md).
- a direct call of `/gdp6-evalp-full` uses the full map / whole game, not a blast radius.
- when `/gdp6-evalp-ultimate` runs this skill as the final full test, it also uses the full map, same as a direct call.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one, or if ultimate owns a declared cap.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or cannot playtest happened in a playtest stage.
- perf, logic, and feel and fun when feel-fun is in the set, are part of the simultaneous playtest loop, and a full skill pass needs them too. if they have not passed, but inventory, system, and feature eval and playtest have, go on as not a full pass only on unfixable or a declared cap.

the gdp5 skills stay callable on their own. `/gdp6-evalp-medium` is the playtest group without inventory or systems eval.

`/gdp5-playtest-perf` measures frame time, hitches, and load spikes. procedure is in that skill. evidence is notes plus an in-engine timing log, not video. play, take evidence, then eval; playtester call, verdict, and that flow are in [verify playtest](3-verify-playtest.md).

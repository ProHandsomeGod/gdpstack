# full test

`/gdp6-evalp-full` playtests and evals everything: every current gdp5 eval and playtest, and every future gdp5 eval and playtest will be included here when added, then `/gdp5-eval-code`, then `/gdp5-eval-rules` last. feel-fun playtest and `/gdp4-more-fun` are in this skill only when that setting is on; see [settings](1-settings.md).

the flow: [eval inventory, system loop] -> [one playtest set: feature, system, visual, perf, logic, and feel fun if on] -> [code eval] -> [rules eval last] -> [run cleanup]. inventory and system evals stay on the calling thread. runs stay serial: one playtester at a time, one worker at a time.

this playtest stage is still one set and one run. before the shared play, run the code-logic eval and the desk review one by one. for an evidence-based eval, record all evidence for the set, then eval each metric one by one from that recorded evidence. for a playtesting-based eval, stay in the same playtest gameplay and eval each metric one by one. metric order: feature, system, feel-fun when on, visual, perf, then logic.

```mermaid
flowchart TD
    A["/gdp6-evalp-full"] --> I{"/gdp5-eval-inventory"}
    I -->|revamp or fail| IR["fix, including /gdp4-revamp-inventory"]
    IR --> I
    I -->|passed| S{"/gdp5-eval-system"}
    I -->|unfixable or declared cap, not a pass| S
    S -->|revamp or fail| SR["fix, including /gdp4-revamp-system"]
    SR --> S
    S -->|passed| P["one playtest set"]
    S -->|unfixable or declared cap, not a pass| P
    subgraph play["one playtest round"]
        P --> PF["/gdp5-playtest-feature"]
        P --> PS["/gdp5-playtest-system"]
        P --> FUN["/gdp5-evalp-feel-fun, if on"]
        P --> VIS["/gdp5-playtest-visual"]
        P --> PERF["/gdp5-playtest-perf"]
        P --> LOGIC["/gdp5-evalp-logic"]
    end
    PF & PS & FUN & VIS & PERF & LOGIC --> R{all in the set passed?}
    R -->|no| FIX["fix named issues, including /gdp4-more-fun if feel or fun failed"]
    FIX --> P
    R -->|cannot playtest, unfixable, declared cap, or an earlier eval did not pass| CODE
    R -->|yes, and both evals passed| CODE{"/gdp5-eval-code"}
    CODE -->|fail| CFIX["worker fixes"]
    CFIX --> CODE
    CODE -->|done| RULES{"/gdp5-eval-rules"}
    RULES -->|fail| RFIX["worker fixes named rules issues"]
    RFIX --> RULES
    RULES -->|"passed / done"| CU["run cleanup"]
```

scope:
- `/game-dev-mode` calls this skill after a task when main-thread effort is full, on the blast radius. other effort levels are in [work flow](1-work-flow.md) and [settings](1-settings.md).
- a direct call of `/gdp6-evalp-full` uses the full map / whole game, not a blast radius.
- when `/gdp6-evalp-ultimate` runs this skill as the final full test, it uses the scope that caller named (full map on a distinct ultimate call; blast radius when ultimate came from `/game-dev-mode`).

rounds and go on:
- there is no default cap. honor a cap only if the user declared one, or if ultimate owns a declared cap.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or cannot playtest happened in a playtest stage, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the batch is finished. before it concludes, still run `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup. this applies to every go on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass.
- any early exit that still finishes this containing flow still runs `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup, then goes on with that earlier outcome. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. that is not a full pass.
- visual, perf, logic, code eval, rules eval, and feel and fun when feel-fun is in the set, are part of a full skill pass. if they have not passed, but inventory, system, and feature eval and playtest have, go on as not a full pass only on unfixable or a declared cap.

the gdp5 skills stay callable on their own. `/gdp6-evalp-light` and `/gdp6-evalp-medium` are lighter batches; see [light test](3-light-test.md) and [medium test](3-medium-test.md).

`/gdp5-playtest-perf` measures frame time, hitches, and load spikes. procedure is in that skill. evidence is notes plus an in-engine timing log, not video. play, take evidence, then eval; playtester call, verdict, and that flow are in [verify playtest](3-verify-playtest.md).

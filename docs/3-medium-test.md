# medium test

`/gdp6-evalp-medium` is the medium batch: one eval set, then a headless playtest set, then auto evalp, then `/gdp5-eval-rules`. the eval set is every eval skill except rules and auto, including each evalp skill's eval part, code eval, and eval performance. the playtest set is headless only. skip a playtest that headless cannot test; see [verify playtest](3-verify-playtest.md).

the flow: [eval set] -> [playtest set headless only] -> [auto evalp] -> [rules eval last] -> [run cleanup]. the eval set runs in one owning Task eval-and-fix subagent. after a fix, that subagent rechecks the whole set. runs stay serial: one owning eval-and-fix subagent at a time.

```mermaid
flowchart TD
  A["/gdp6-evalp-medium"] --> ESET
  subgraph eset["1. eval set"]
    ESET["1. eval set"] --> EINV["/gdp5-eval-inventory"]
    ESET --> ESYS["/gdp5-eval-system"]
    ESET --> EFF["feel-fun desk review if on"]
    ESET --> ELOGIC["/gdp5-evalp-logic code-logic eval"]
    ESET --> EPERF["/gdp5-eval-performance"]
    ESET --> ECODE["/gdp5-eval-code"]
    EINV & ESYS & EFF & ELOGIC & EPERF & ECODE --> ER{"set: same Task eval-and-fix"}
    ER -->|finished after a fix| ERNEW["spawn new subagent"]
    ERNEW --> ER
  end
  ER -->|pass, no fix| P["2. playtest set headless only"]
  ER -->|unfixable or declared cap| P
  subgraph play["one headless playtest round"]
    P --> PF["/gdp5-playtest-feature"]
    P --> PS["/gdp5-playtest-system"]
    P --> LPT["/gdp5-evalp-logic playtest"]
    PF & PS & LPT --> R{"set: same playtester eval-and-fix"}
    R -->|finished after a fix| RNEW["spawn new playtester"]
    RNEW --> R
  end
  R -->|cannot playtest, unfixable, declared cap, or an earlier eval did not pass| AUTO
  R -->|pass, no fix| AUTO{"/gdp5-evalp-auto"}
  AUTO -->|finished after a fix| ANEW["spawn new subagent"]
  ANEW --> AUTO
  AUTO -->|pass, no fix| RULES{"/gdp5-eval-rules"}
  AUTO -->|cannot playtest, unfixable, or declared cap| RULES
  RULES -->|finished after a fix| RUNEW["spawn new subagent"]
  RUNEW --> RULES
  RULES -->|pass, no fix| CU["whole-run what-happened; run cleanup"]
  RULES -->|unfixable or declared cap| CU
```

scope:
- the user can declare a scope. a declared scope wins over the default.
- `/game-dev-mode` calls this skill after a task when main-thread effort is medium, on the blast radius. other effort levels are in [work flow](1-work-flow.md) and [settings](1-settings.md).
- a direct call with no declared scope uses the full map / whole game.
- recompute the blast radius after every edit, including edits inside eval and playtest loops.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or cannot playtest happened in a playtest stage or in auto evalp, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the batch is finished. before it concludes, still run `/gdp5-evalp-auto` if it has not run, then `/gdp5-eval-rules`, then cleanup. that applies to every go on and every early exit, then go on with that earlier outcome. that is not a full pass.
- every skill in the eval set, every skill in the playtest set, auto evalp, and rules eval are part of a full skill pass.

the gdp5 skills stay callable on their own. `/gdp6-evalp-full` adds driver and real-time control, and feel-fun, visual, and performance playtests; see [full test](3-full-test.md).

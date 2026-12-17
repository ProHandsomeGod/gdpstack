# full test

`/gdp6-evalp-full` is the full batch: one eval set, then one playtest set, then auto evalp, then `/gdp5-eval-rules`. the eval set is every eval skill except rules and auto, including each evalp skill's eval part, code eval, and eval performance. playtests run headless, then driver, then real time. judge the metrics distinctly; see [verify playtest](3-verify-playtest.md).

the flow: [eval set] -> [one playtest set: feature, system, visual, performance, logic, and feel fun if on] -> [auto evalp] -> [rules eval last] -> [run cleanup]. the eval set runs in one owning Task eval-and-fix subagent. after a fix, that subagent rechecks the whole set. runs stay serial: one owning eval-and-fix subagent at a time.

```mermaid
flowchart TD
  A["/gdp6-evalp-full"] --> ESET
  subgraph eset["1. eval set"]
    ESET["1. eval set"] --> EINV["inventory"]
    ESET --> ESYS["system"]
    ESET --> EFF["feel-fun desk review if on"]
    ESET --> ELOGIC["code-logic eval"]
    ESET --> EPERF["eval performance"]
    ESET --> ECODE["code eval"]
    EINV & ESYS & EFF & ELOGIC & EPERF & ECODE --> ER{"set: same Task eval-and-fix"}
    ER -->|finished after a fix| ERNEW["spawn new subagent"]
    ERNEW --> ER
  end
  ER -->|pass, no fix| P["2. one playtest set"]
  ER -->|unfixable or declared cap| P
  subgraph play["one playtest round"]
    P --> CTRL["headless, then driver, then real time"]
    CTRL --> PF["feature"]
    CTRL --> PS["system"]
    CTRL --> FFPT["feel-fun playtest if on"]
    CTRL --> VIS["visual"]
    CTRL --> PPERF["performance"]
    CTRL --> LPT["logic"]
    PF & PS & FFPT & VIS & PPERF & LPT --> R{"same playtester eval-and-fix; judge feature, then system, then feel-fun if on, then visual, then performance, then logic"}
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
- `/game-dev-mode` calls this skill after a task when main-thread effort is full, on the blast radius. other effort levels are in [work flow](1-work-flow.md) and [settings](1-settings.md).
- a direct call of `/gdp6-evalp-full` with no declared scope uses the full map / whole game, not a blast radius.
- `/gdp6-evalp-ultimate` may call this skill as its final full test on the scope that caller named.
- recompute the blast radius after every edit, including edits inside eval and playtest loops.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if inventory eval, system eval, feature playtest, and system playtest all passed, or cannot playtest happened in a playtest stage or in auto evalp, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the batch is finished. before it concludes, still run `/gdp5-evalp-auto` if it has not run, then `/gdp5-eval-rules`, then cleanup. that applies to every go on and every early exit, then go on with that earlier outcome. that is not a full pass.
- every skill in the eval set, every skill in the playtest set, auto evalp, and rules eval are part of a full skill pass.

the gdp5 skills stay callable on their own. ultimate runs everything distinctly, then an extra full; see [ultimate](4-ultimate.md).

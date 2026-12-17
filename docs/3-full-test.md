# full test

`/gdp6-evalp-full` is the full batch: one eval set, then one playtest set, then auto evalp, then `/gdp5-eval-rules`. the eval set is every eval skill except rules and auto, including each evalp skill's eval part, code eval, and eval performance. playtests run headless, then driver, then real time. judge the metrics distinctly; see [verify playtest](3-verify-playtest.md).

the flow: [eval set] -> [one playtest set: feature, system, visual, performance, logic, and feel fun if on] -> [auto evalp] -> [rules eval last] -> [run cleanup]. inventory and system evals run in an owning eval-and-fix subagent. runs stay serial: one owning eval-and-fix subagent at a time.

```mermaid
flowchart TD
  A["/gdp6-evalp-full"] --> INV{"eval inventory"}
  INV -->|finished after a fix| INVNEW["spawn new subagent"]
  INVNEW --> INV
  INV -->|pass, no fix| SYS{"eval system"}
  INV -->|unfixable or declared cap| SYS
  SYS -->|finished after a fix| SYSNEW["spawn new subagent"]
  SYSNEW --> SYS
  SYS -->|pass, no fix| EVAL["other eval-set skills"]
  SYS -->|unfixable or declared cap| EVAL
  EVAL --> P["one playtest set"]
  subgraph play["one playtest round"]
    P --> PF["/gdp5-playtest-feature"]
    P --> PS["/gdp5-playtest-system"]
    P --> FF["/gdp5-evalp-feel-fun if on"]
    P --> VIS["/gdp5-playtest-visual"]
    P --> PERF["/gdp5-playtest-performance"]
    P --> LOGIC["/gdp5-evalp-logic playtest"]
  end
  PF & PS & FF & VIS & PERF & LOGIC --> R{"set: same playtester eval-and-fix"}
  R -->|finished after a fix| RNEW["spawn new playtester"]
  RNEW --> R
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

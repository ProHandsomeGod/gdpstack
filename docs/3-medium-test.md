# medium test

`/gdp6-evalp-medium` is the medium batch: inventory and system evals together, then the playtest set at the same time, then `/gdp5-eval-code`, then `/gdp5-eval-rules` last. the playtest set is feature, system, visual, perf, and logic, plus feel-fun only when that setting is on; see [settings](1-settings.md). unlike light, medium uses driver and real-time control when headless cannot help that playtest, so feel-fun, perf, and visual do run; see [verify playtest](3-verify-playtest.md).

the flow: [eval inventory, system loop] -> [code optimization naming pass] -> [playtest feature, system, visual, perf, logic, and feel fun if on, at the same time loop] -> [code eval] -> [rules eval last] -> [run cleanup]. inventory and system evals run in an owning eval-and-fix subagent. runs stay serial: one owning eval-and-fix subagent at a time.

```mermaid
flowchart TD
  A["/gdp6-evalp-medium"] --> E{"eval inventory and system subagent"}
  E -->|finished after a fix| ENEW["spawn new subagent"]
  ENEW --> E
  E -->|pass, no fix| OPT["code optimization naming pass"]
  OPT --> P["playtest set"]
  subgraph play["one shared playtest round"]
    P --> PF["/gdp5-playtest-feature"]
    P --> PS["/gdp5-playtest-system"]
    P --> VIS["/gdp5-playtest-visual"]
    P --> PERF["/gdp5-playtest-perf"]
    P --> LOGIC["/gdp5-evalp-logic"]
    P --> FF["feel-fun when on"]
  end
  PF & PS & VIS & PERF & LOGIC & FF --> R{"set: same playtester eval-and-fix"}
  R -->|finished after a fix| RNEW["spawn new playtester"]
  RNEW --> R
  R -->|cannot playtest, unfixable, declared cap, or an earlier eval did not pass| CODE
  R -->|pass, no fix| CODE{"/gdp5-eval-code"}
  CODE -->|finished after a fix| CNEW["spawn new subagent"]
  CNEW --> CODE
  CODE -->|pass, no fix| RULES{"/gdp5-eval-rules"}
  CODE -->|unfixable or declared cap| RULES
  RULES -->|finished after a fix| RUNEW["spawn new subagent"]
  RUNEW --> RULES
  RULES -->|pass, no fix| CU["whole-run what-happened; run cleanup"]
  RULES -->|unfixable or declared cap| CU
```


scope:
- the user can declare a scope. a declared scope wins over the default.
- `/game-dev-mode` calls this skill after a task when main-thread effort is medium, on the blast radius when no scope was declared.
- a direct call with no declared scope uses the full map / whole game.
- recompute the blast radius after every edit, including edits inside eval and playtest loops.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or cannot playtest happened in a playtest stage, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the batch is finished. before it concludes, still run `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup. that applies to every go on and every early exit, then go on with that earlier outcome. that is not a full pass.
- inventory eval, system eval, visual, perf, logic, code eval, rules eval, and feel and fun when feel-fun is in the set, are part of a full skill pass. if they have not passed, but feature and system playtest have, go on as not a full pass only on unfixable or a declared cap.

the gdp5 skills stay callable on their own. the lighter batch is in [light test](3-light-test.md). heavier batches are in [full test](3-full-test.md) and [ultimate](4-ultimate.md).

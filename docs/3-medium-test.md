# medium test

`/gdp6-evalp-medium` is the medium batch: inventory and system evals together, then the playtest set at the same time, then `/gdp5-eval-code`, then `/gdp5-eval-rules` last. the playtest set is feature, system, visual, perf, and logic, plus feel-fun only when that setting is on; see [settings](1-settings.md). unlike light, medium uses driver and real-time control when headless cannot help that playtest, so feel-fun, perf, and visual do run; see [verify playtest](3-verify-playtest.md).

the flow: [eval inventory, system loop] -> [playtest feature, system, visual, perf, logic, and feel fun if on, at the same time loop] -> [code eval] -> [rules eval last] -> [run cleanup]. inventory and system evals stay on the calling thread. runs stay serial: one playtester at a time, one worker at a time.

```mermaid
flowchart TD
  A["/gdp6-evalp-medium"] --> E{"eval inventory and system on calling thread"}
  E -->|fail| EF["worker fixes named issues"]
  EF --> E
  E -->|passed or go on| P["playtest set"]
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
  R -->|yes| CODE{"/gdp5-eval-code"}
  CODE -->|fail| CFIX["worker fixes named issues"]
  CFIX --> CODE
  CODE -->|done| RULES{"/gdp5-eval-rules"}
  RULES -->|fail| RFIX["worker fixes named rules issues"]
  RFIX --> RULES
  RULES -->|"passed / done"| CU["run cleanup"]
```

scope:
- `/game-dev-mode` calls this skill after a task when main-thread effort is medium, on the blast radius. other effort levels are in [work flow](1-work-flow.md) and [settings](1-settings.md).
- a direct call of `/gdp6-evalp-medium` uses the full map / whole game, not a blast radius.
- recompute the blast radius after every edit, including edits inside eval and playtest loops.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or cannot playtest happened in a playtest stage, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the batch is finished. before it concludes, still run `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup. this applies to every go on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass.
- any early exit that still finishes this containing flow still runs `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup, then goes on with that earlier outcome. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. that is not a full pass.
- inventory eval, system eval, visual, perf, logic, code eval, rules eval, and feel and fun when feel-fun is in the set, are part of a full skill pass. if they have not passed, but feature and system playtest have, go on as not a full pass only on unfixable or a declared cap.

the gdp5 skills stay callable on their own. the lighter batch is in [light test](3-light-test.md). heavier batches are in [full test](3-full-test.md) and [ultimate](4-ultimate.md).

# light test

`/gdp6-evalp-light` is the light batch: inventory and system evals together, then headless-only playtests that headless can do, then `/gdp5-eval-code`, then `/gdp5-eval-rules` last. feel-fun and perf are skipped: feel-fun cannot pass on headless, and perf has no headless run; see [verify playtest](3-verify-playtest.md).

the flow: [eval inventory, system loop] -> [playtest feature, system, and logic, headless only, at the same time loop] -> [code eval] -> [rules eval last] -> [run cleanup]. inventory and system evals stay on the calling thread.

```mermaid
flowchart TD
  A["/gdp6-evalp-light"] --> E{"eval inventory and system on calling thread"}
  E -->|fail| EF["worker fixes named issues"]
  EF --> E
  E -->|passed or go on| P["playtest set headless only"]
  subgraph play["one headless playtest round"]
    P --> PF["/gdp5-playtest-feature"]
    P --> PS["/gdp5-playtest-system"]
    P --> LOGIC["/gdp5-evalp-logic"]
  end
  PF & PS & LOGIC --> R{set passed?}
  R -->|no| FIX["worker fixes named issues"]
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
- `/game-dev-mode` calls this skill after a task when main-thread effort is light, on the blast radius. other effort levels are in [work flow](1-work-flow.md) and [settings](1-settings.md).
- a direct call of `/gdp6-evalp-light` uses the full map / whole game, not a blast radius.
- recompute the blast radius after every edit, including edits inside eval and playtest loops.

rounds and go on:
- there is no default cap. honor a cap only if the user declared one.
- cannot playtest is not a thing in the eval stage. an incomplete map is a named fail, then `/gdp3-update-*`, not cannot playtest.
- go on only if `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or cannot playtest happened in a playtest stage, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the batch is finished. before it concludes, still run `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup. this applies to every go on: cannot playtest, unfixable, a declared cap on an earlier section, and go on as not a full pass.
- any early exit that still finishes this containing flow still runs `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup, then goes on with that earlier outcome. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. that is not a full pass.
- inventory eval, system eval, logic, code eval, and rules eval are part of a full skill pass. if they have not passed, but feature and system playtest have, go on as not a full pass only on unfixable or a declared cap.

the gdp5 skills stay callable on their own. `/gdp6-evalp-medium` adds driver and real-time control, and feel-fun and perf; see [medium test](3-medium-test.md). heavier batches are in [full test](3-full-test.md) and [ultimate](4-ultimate.md).

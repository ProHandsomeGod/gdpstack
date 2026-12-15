# ultimate check & edit

`/gdp6-evalp-ultimate`. you may declare a loop cap when calling.

inventory and system evals run in an owning eval-and-fix subagent. runs stay serial: one owning eval-and-fix subagent at a time. playtest-and-edit order stays sequential as below. a distinct call with no declared scope is a full-map pre-release check. a declared scope wins. when `/game-dev-mode` at ultimate calls this skill with no declared scope, scope is blast radius only; recompute after every edit.

the flow, in this order: eval-revamp inventory, then systems; update the feature, inventory, and systems maps; a code optimization naming pass (likely performance costs only; not a perf pass); then playtest-and-edit features, systems, fun when feel-fun is on, then visual, then logic, then perf, then the full game; then code eval, then rules eval last. if feel-fun is off, visual still runs, after system and before logic. after each edit section that changed something, call `/gdp2-what-happened` and name which section the table belongs to. if that section did not edit, skip it or let that skill say nothing was edited and stop. see [what happened](2-what-happened.md). feel-fun playtest and `/gdp4-more-fun` are skipped in this flow when that setting is off; see [settings](1-settings.md).

```mermaid
flowchart TD
  A["/gdp6-evalp-ultimate"] --> INV{"eval-revamp inventory"}
  INV -->|finished after a fix| INVNEW["spawn new subagent"]
  INVNEW --> INV
  INV -->|pass, no fix| SYS{"eval-revamp systems"}
  INV -->|unfixable or declared cap| SYS
  SYS -->|finished after a fix| SYSNEW["spawn new subagent"]
  SYSNEW --> SYS
  SYS -->|pass, no fix| MAP["worker updates maps"]
  SYS -->|unfixable or declared cap| MAP
  MAP --> OPT["code optimization naming pass"]
  OPT --> FEAT{"feature playtest-edit"}
  FEAT -->|finished after a fix| FEATNEW["spawn new playtester"]
  FEATNEW --> FEAT
  FEAT -->|pass, no fix| SYSP{"system playtest-edit"}
  FEAT -->|unfixable or declared cap| SYSP
  FEAT -->|cannot playtest| CODE
  SYSP -->|finished after a fix| SYSPNEW["spawn new playtester"]
  SYSPNEW --> SYSP
  SYSP -->|pass, no fix, and feel-fun on| FUN{"feel-fun when on"}
  SYSP -->|unfixable or declared cap, and feel-fun on| FUN
  SYSP -->|pass, no fix, and feel-fun off| VIS
  SYSP -->|unfixable or declared cap, and feel-fun off| VIS
  SYSP -->|cannot playtest| CODE
  FUN -->|finished after a fix| FUNNEW["spawn new playtester"]
  FUNNEW --> FUN
  FUN -->|pass, no fix| VIS{"visual playtest-edit"}
  FUN -->|unfixable or declared cap| VIS
  FUN -->|cannot playtest| CODE
  VIS -->|finished after a fix| VISNEW["spawn new playtester"]
  VISNEW --> VIS
  VIS -->|pass, no fix| LOG{"logic playtest-edit"}
  VIS -->|unfixable or declared cap| LOG
  VIS -->|cannot playtest| CODE
  LOG -->|finished after a fix| LOGNEW["spawn new playtester"]
  LOGNEW --> LOG
  LOG -->|pass, no fix| PERF{"perf playtest-edit"}
  LOG -->|unfixable or declared cap| PERF
  LOG -->|cannot playtest| CODE
  PERF -->|finished after a fix| PERFNEW["spawn new playtester"]
  PERFNEW --> PERF
  PERF -->|pass, no fix| FULL{"/gdp6-evalp-full"}
  PERF -->|unfixable or declared cap| FULL
  PERF -->|cannot playtest| CODE
  FULL -->|finished after a fix| FULLNEW["spawn new subagent"]
  FULLNEW --> FULL
  FULL -->|pass, no fix| CODE{"/gdp5-eval-code"}
  FULL -->|unfixable or declared cap| CODE
  FULL -->|cannot playtest| CODE
  CODE -->|finished after a fix| CNEW["spawn new subagent"]
  CNEW --> CODE
  CODE -->|pass, no fix| RULES{"/gdp5-eval-rules"}
  CODE -->|unfixable or declared cap| RULES
  RULES -->|finished after a fix| RUNEW["spawn new subagent"]
  RUNEW --> RULES
  RULES -->|all sections passed| OK["passed"]
  RULES -->|cannot playtest, unfixable, declared cap, or an earlier section did not pass| NR["failed"]
  OK --> CU["whole-run what-happened; run cleanup"]
  NR --> CU
```


edits during earlier playtests can change later results, so the final stages re-check what this run includes.

visual is its own playtest-and-edit section after feel-fun and before logic. if feel-fun is off, visual still runs, after system and before logic. logic is its own playtest-and-edit section immediately before perf, not gated by feel-fun. perf is its own playtest-and-edit section immediately before the full test, not gated by feel-fun. that full test is `/gdp6-evalp-full`. rules eval is last. see [full test](3-full-test.md). called skills have no default cap; honor a declared cap if you set one.

the release check passes only if every section this run included passed: inventory eval, systems eval, all playtest sections, code eval, and rules eval. a blast-radius ultimate from `/game-dev-mode` is not a release pass; run a distinct `/gdp6-evalp-ultimate` for that.

hitting unfixable or a declared cap is not a pass for that section and not a release pass, even if later sections pass. any early exit that still finishes this check still runs `/gdp5-eval-code`, then `/gdp5-eval-rules` before cleanup, then cleanup, then goes on with that earlier outcome. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. that is not a release pass. cannot playtest skips later playtest stages. `/gdp6-evalp-ultimate` may also skip later playtest stages after unfixable. neither exit skips code eval or rules eval.

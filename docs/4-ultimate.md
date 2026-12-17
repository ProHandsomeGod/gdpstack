# ultimate

`/gdp6-evalp-ultimate` is the pre-release check. it evals and playtests everything distinctly, then runs an extra full evalp. inventory and system evals run in an owning eval-and-fix subagent. runs stay serial: one owning eval-and-fix subagent at a time.

the flow, in this order: inventory eval; systems eval; update the feature, inventory, and systems maps; non-play eval parts one by one (feel-fun desk review when feel-fun is on, logic code-logic eval, eval performance, code eval); playtests one by one (feature, system, feel-fun when on, visual, logic, performance); auto evalp; rules eval; full evalp. do not run code eval and rules eval again after the extra full evalp. if feel-fun is off, visual still runs, after system and before logic. after each edit section that changed something, call `/gdp2-what-happened` and name which section the table belongs to. if that section did not edit, skip it or let that skill say nothing was edited and stop. see [what happened](2-what-happened.md). feel-fun playtest and `/gdp4-more-fun` are skipped in this flow when that setting is off; see [settings](1-settings.md).

```mermaid
flowchart TD
  A["/gdp6-evalp-ultimate"] --> INV{"inventory eval"}
  INV --> SYS{"systems eval"}
  SYS --> MAP["update three maps"]
  MAP --> NPE["non-play evals one by one"]
  NPE --> PT["playtests one by one"]
  PT --> AUTO["/gdp5-evalp-auto"]
  AUTO --> RULES["/gdp5-eval-rules"]
  RULES --> FULL["/gdp6-evalp-full"]
  FULL --> CU["whole-run what-happened; run cleanup"]
```

scope:
- the user can declare a scope. a declared scope wins over the default.
- `/game-dev-mode` calls this skill after a task when main-thread effort is ultimate, on the blast radius.
- a distinct call with no declared scope is a full-map pre-release check.
- recompute the blast radius after every edit when the run is blast-radius scoped.

rounds and go on follow `/gdp6-evalp-ultimate` and [verify playtest](3-verify-playtest.md).

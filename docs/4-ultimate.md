# ultimate

`/gdp6-evalp-ultimate` is the pre-release check. it evals and playtests everything distinctly, then runs an extra full evalp. inventory and system evals run in an owning eval-and-fix subagent. runs stay serial: one owning eval-and-fix subagent at a time.

the flow, in this order: inventory eval; systems eval; update the feature, inventory, and systems maps; non-play eval parts one by one (feel-fun desk review when feel-fun is on, logic code-logic eval, eval performance, code eval); playtests one by one (feature, system, feel-fun when on, visual, logic, performance); auto evalp; rules eval; full evalp. do not run code eval and rules eval again after the extra full evalp. if feel-fun is off, visual still runs, after system and before logic. after each edit section that changed something, call `/gdp2-what-happened` and name which section the table belongs to. if that section did not edit, skip it or let that skill say nothing was edited and stop. see [what happened](2-what-happened.md). feel-fun playtest and `/gdp4-more-fun` are skipped in this flow when that setting is off; see [settings](1-settings.md).

```mermaid
flowchart TD
  A["/gdp6-evalp-ultimate"] --> INV{"1. inventory eval"}
  INV -->|finished after a fix| INVNEW["spawn new subagent"]
  INVNEW --> INV
  INV -->|pass, no fix| SYS{"2. systems eval"}
  INV -->|unfixable or declared cap| SYS
  SYS -->|finished after a fix| SYSNEW["spawn new subagent"]
  SYSNEW --> SYS
  SYS -->|pass, no fix| MAP["3. update feature, inventory, systems maps"]
  SYS -->|unfixable or declared cap| MAP
  MAP --> NPE["4. non-play evals one by one"]
  subgraph npe["non-play eval parts"]
    NPE --> FF{"feel-fun desk review if on"}
    FF -->|finished after a fix| FFNEW["spawn new subagent"]
    FFNEW --> FF
    FF -->|pass, no fix| LOGIC{"logic code-logic eval"}
    FF -->|skipped, unfixable, or declared cap| LOGIC
    LOGIC -->|finished after a fix| LNEW["spawn new subagent"]
    LNEW --> LOGIC
    LOGIC -->|pass, no fix| EPERF{"eval performance"}
    LOGIC -->|unfixable or declared cap| EPERF
    EPERF -->|finished after a fix| EPNEW["spawn new subagent"]
    EPNEW --> EPERF
    EPERF -->|pass, no fix| CODE{"code eval"}
    EPERF -->|unfixable or declared cap| CODE
    CODE -->|finished after a fix| CNEW["spawn new subagent"]
    CNEW --> CODE
  end
  CODE -->|pass, no fix| PT["5. playtests one by one"]
  CODE -->|unfixable or declared cap| PT
  subgraph pts["playtest sections"]
    PT --> PF{"feature playtest"}
    PF -->|finished after a fix| PFNEW["spawn new playtester"]
    PFNEW --> PF
    PF -->|pass, no fix| PS{"system playtest"}
    PF -->|unfixable or declared cap| PS
    PF -->|cannot playtest| AUTO
    PS -->|finished after a fix| PSNEW["spawn new playtester"]
    PSNEW --> PS
    PS -->|pass, no fix| FFPT{"feel-fun playtest if on"}
    PS -->|unfixable or declared cap| FFPT
    PS -->|cannot playtest| AUTO
    FFPT -->|finished after a fix| FFPTN["spawn new playtester"]
    FFPTN --> FFPT
    FFPT -->|pass, no fix| VIS{"visual playtest"}
    FFPT -->|skipped, unfixable, or declared cap| VIS
    FFPT -->|cannot playtest| AUTO
    VIS -->|finished after a fix| VISNEW["spawn new playtester"]
    VISNEW --> VIS
    VIS -->|pass, no fix| LPT{"logic playtest"}
    VIS -->|unfixable or declared cap| LPT
    VIS -->|cannot playtest| AUTO
    LPT -->|finished after a fix| LPTN["spawn new playtester"]
    LPTN --> LPT
    LPT -->|pass, no fix| PPERF{"performance playtest"}
    LPT -->|unfixable or declared cap| PPERF
    LPT -->|cannot playtest| AUTO
    PPERF -->|finished after a fix| PPERFN["spawn new playtester"]
    PPERFN --> PPERF
  end
  PPERF -->|pass, no fix| AUTO{"6. /gdp5-evalp-auto"}
  PPERF -->|cannot playtest, unfixable, or declared cap| AUTO
  AUTO -->|finished after a fix| ANEW["spawn new subagent"]
  ANEW --> AUTO
  AUTO -->|pass, no fix| RULES{"7. /gdp5-eval-rules"}
  AUTO -->|cannot playtest, unfixable, or declared cap| RULES
  RULES -->|finished after a fix| RUNEW["spawn new subagent"]
  RUNEW --> RULES
  RULES -->|pass, no fix| FULL["8. /gdp6-evalp-full; skip code eval and rules eval again"]
  RULES -->|unfixable or declared cap| FULL
  RULES -->|earlier cannot playtest| CU
  FULL --> CU["whole-run what-happened; run cleanup"]
```

scope:
- the user can declare a scope. a declared scope wins over the default.
- `/game-dev-mode` calls this skill after a task when main-thread effort is ultimate, on the blast radius.
- a distinct call with no declared scope is a full-map pre-release check.
- recompute the blast radius after every edit when the run is blast-radius scoped.

rounds and go on follow `/gdp6-evalp-ultimate` and [verify playtest](3-verify-playtest.md).

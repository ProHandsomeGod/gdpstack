# ultimate: `/gdp6-evalp-ultimate`

it evals and playtests everything distinctly, then runs an extra full eval:
1. inventory eval
2. systems eval
3. update the feature, inventory, and systems maps
4. non-play eval parts one by one (feel fun, logic, performance, code)
5. playtests one by one (feature, system, feel fun, visual, logic, performance)
6. auto evalp
7. rules eval
8. full evalp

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
  
  RULES -->|pass, no fix| FULL["8. /gdp6-evalp-full"]
  RULES -->|unfixable or declared cap| FULL
  RULES -->|earlier cannot playtest| OUT
  FULL --> OUT["output what why where edited"]
  OUT --> CU["cleanup"]
```

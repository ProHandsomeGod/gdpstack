# full test: `/gdp6-evalp-full`

- eval set -> playtest set -> auto eval -> rules eval.
- the eval set is every eval (and applicable evalp) skills, except rules and auto.
- the playtest set is every playtest (and applicable evalp) skills.
- playtests run headless, then driver, then real time.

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
    EINV & ESYS & EFF & ELOGIC & EPERF & ECODE --> ER{"set eval and fix"}
    ER -->|finished after a fix| ERNEW["spawn new subagent"]
    ERNEW --> ER
  end

  ER -->|pass, no fix| P["2. playtest set"]
  ER -->|unfixable or declared cap| P
  subgraph play["one playtest round"]
    P --> CTRL["headless, then driver, then real time"]
    CTRL --> PF["feature"]
    CTRL --> PS["system"]
    CTRL --> FFPT["feel-fun playtest if on"]
    CTRL --> VIS["visual"]
    CTRL --> PPERF["performance"]
    CTRL --> LPT["logic"]
    PF & PS & FFPT & VIS & PPERF & LPT --> R{"set eval and fix"}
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
  RULES -->|pass, no fix| OUT["output what why where edited"]
  RULES -->|unfixable or declared cap| OUT
  OUT --> CU["cleanup"]
```

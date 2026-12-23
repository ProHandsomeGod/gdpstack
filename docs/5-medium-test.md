# medium test: `/gdp6-evalp-medium`

- eval set -> playtest set -> auto eval -> rules eval.
- the eval set is every eval (and applicable evalp) skills, except rules and auto.
- the playtest set is every headless applicable playtest and evalp skills.
- playtests run headless only.

```mermaid
flowchart TD
  A["/gdp6-evalp-medium"] --> ESET

  subgraph eset["eval set"]
    ESET["1. eval set"] --> EINV["/gdp5-eval-inventory"]
    ESET --> ESYS["/gdp5-eval-system"]
    ESET --> EFF["feel-fun desk review if on"]
    ESET --> ELOGIC["/gdp5-evalp-logic code-logic eval"]
    ESET --> EPERF["/gdp5-eval-performance"]
    ESET --> ECODE["/gdp5-eval-code"]
    EINV & ESYS & EFF & ELOGIC & EPERF & ECODE --> ER{"set: same Task eval-and-fix"}
    ER -->|finished after a fix| ERNEW["spawn new subagent"]
    ERNEW --> ER
  end

  ER -->|pass, no fix| P["2. playtest set headless only"]
  ER -->|unfixable or declared cap| P
  subgraph play["headless playtest set"]
    P --> PF["/gdp5-playtest-feature"]
    P --> PS["/gdp5-playtest-system"]
    P --> LPT["/gdp5-evalp-logic playtest"]
    PF & PS & LPT --> R{"set: same playtester eval-and-fix"}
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

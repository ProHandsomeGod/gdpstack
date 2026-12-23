# light test: `/gdp6-evalp-light`

- eval set -> rules eval.
- the eval set is every eval (and applicable evalp) skills, except rules and auto.

```mermaid
flowchart TD
  A["/gdp6-evalp-light"] --> ESET
  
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

  ER -->|pass, no fix| RULES{"/gdp5-eval-rules"}
  ER -->|unfixable or declared cap| RULES
  RULES -->|finished after a fix| RUNEW["spawn new subagent"]
  RUNEW --> RULES
  RULES -->|pass, no fix| OUT["output what why where edited"]
  RULES -->|unfixable or declared cap| OUT
  OUT --> CU["cleanup"]
```

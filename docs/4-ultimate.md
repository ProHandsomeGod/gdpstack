# ultimate check & edit

`/gdp6-evalp-ultimate`. you may declare a loop cap when calling.

inventory and system evals are scan-only and may run in parallel before edits. playtest reviewers may run in parallel within a stage behind `playtest-busy.md`. playtest-and-edit order stays sequential as below.

the flow, in this order: eval-revamp inventory, then systems; update the feature, inventory, and systems maps; then playtest-and-edit features, systems, fun when feel-fun is on, then logic, then perf, then the full game. after each edit section that changed something, call `/gdp2-what-happened`. if that section did not edit, skip it or let that skill say nothing was edited and stop. see [what happened](2-what-happened.md). feel-fun playtest and `/gdp4-more-fun` are skipped in this flow when that setting is off; see [settings](1-settings.md).

```mermaid
flowchart TD
    A["/gdp6-evalp-ultimate"] --> I{"/gdp5-eval-inventory"}
    I -->|revamp| IR["/gdp4-revamp-inventory"]
    IR --> I
    I -->|"passed || unfixable || declared cap"| S{"/gdp5-eval-system"}
    S -->|revamp| SR["/gdp4-revamp-system"]
    SR --> S
    S -->|"passed || unfixable || declared cap"| U["/gdp3-update-feature-map, /gdp3-update-inventory, /gdp3-update-system-map"]
    U --> FG1{"/gdp5-playtest-feature: full map"}
    subgraph playtestEdit["playtest-and-edit"]
        FG1 -->|failed| FFIX[fix named issues]
        FFIX --> FG1
        FG1 -->|"passed || unfixable || declared cap"| PS{"/gdp5-playtest-system: full map"}
        PS -->|failed| PSFIX[fix named issues]
        PSFIX --> PS
        PS -->|"passed || unfixable || declared cap"| S1{"/gdp5-playtest-feel-fun, if on"}
        S1 -->|failed| FUN["/gdp4-more-fun, and named feel/fun fixes"]
        FUN --> S1
        S1 -->|"passed || unfixable || declared cap, or skipped"| LOGIC{"/gdp5-evalp-logic: full map"}
        LOGIC -->|failed| LFIX[fix named issues]
        LFIX --> LOGIC
        LOGIC -->|"passed || unfixable || declared cap"| PERF{"/gdp5-playtest-perf: full map"}
        PERF -->|failed| PFIX[fix named issues]
        PFIX --> PERF
        PERF -->|"passed || unfixable || declared cap"| S3{"/gdp6-evalp-full: full test, full map"}
        S3 -->|failed| S3FIX[fix named issues]
        S3FIX --> S3
    end
    FG1 -->|cannot playtest| NR["failed"]
    PS -->|cannot playtest| NR
    S1 -->|cannot playtest| NR
    LOGIC -->|cannot playtest| NR
    PERF -->|cannot playtest| NR
    S3 -->|cannot playtest| NR
    S3 -->|"this or an earlier section unfixable or hit a declared cap"| NR
    S3 -->|all sections passed| OK["passed"]
```

edits during earlier playtests can change later results, so the final stage is a full test of everything this run includes.

logic is its own playtest-and-edit section immediately before perf, not gated by feel-fun. perf is its own playtest-and-edit section immediately before that last stage, not gated by feel-fun. that last stage is `/gdp6-evalp-full` as a full-map full test (same scope as a direct call). it covers every current gdp5 eval and playtest this run includes, including `/gdp5-playtest-perf` in that skill's playtest group. see [full test](3-full-test.md). called skills have no default cap; honor a declared cap if you set one.

the release check passes only if every section this run included passed: inventory eval, systems eval, and all playtest sections.

hitting unfixable or a declared cap is not a pass for that section and not a release pass, even if later sections pass. only cannot playtest stops the check immediately.

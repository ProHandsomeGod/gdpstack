# ultimate check & edit

`/gdp6-eval-edit-ultimate`, you may declare loop cap when calling.

the flow, in this order: eval-revamp inventory, then systems; update the feature, inventory, and systems maps; then playtest-and-edit features, systems, fun, and the full game. after each edit section that changed something, call `/gdp2-what-happened`. if that section did not edit, skip it or let that skill say nothing was edited and stop. see [what happened](2-what-happened.md).

```mermaid
flowchart TD
    A["/gdp6-eval-edit-ultimate"] --> I{"/gdp5-eval-inventory"}
    I -->|revamp| IR["/gdp4-revamp-inventory"]
    IR --> I
    I -->|"passed || unfixable || declared cap"| S{"/gdp5-eval-system"}
    S -->|revamp| SR["/gdp4-revamp-system"]
    SR --> S
    S -->|"passed || unfixable || declared cap"| U["/gdp3-update-feature-map, /gdp3-update-inventory, /gdp3-update-system-map"]
    U --> FG1{"/gdp5-playtest-feature: full map"}
    subgraph verify-game["verify-game: playtests"]
        FG1 -->|failed| FFIX[fix named issues]
        FFIX --> FG1
        FG1 -->|"passed || unfixable || declared cap"| PS{"/gdp5-playtest-system: full map"}
        PS -->|failed| PSFIX[fix named issues]
        PSFIX --> PS
        PS -->|"passed || unfixable || declared cap"| S1{"/gdp5-playtest-feel-fun"}
        S1 -->|failed| FUN["/gdp4-more-fun, and named feel/fun fixes"]
        FUN --> S1
        S1 -->|"passed || unfixable || declared cap"| S3{"/gdp5-playtest-eval-full: full test, full map"}
        S3 -->|failed| S3FIX[fix named issues]
        S3FIX --> S3
    end
    FG1 -->|cannot playtest| NR["failed"]
    PS -->|cannot playtest| NR
    S1 -->|cannot playtest| NR
    S3 -->|cannot playtest| NR
    S3 -->|"this or an earlier section unfixable or hit a declared cap"| NR
    S3 -->|all sections passed| OK["passed"]
```

since edits made during testing processes could affect the results of other tests, a full test covering all items is scheduled for the final stage.

that last stage is `/gdp5-playtest-eval-full` as a full-map full test (same scope as a direct call). it covers every current gdp5 eval and playtest, including `/gdp5-playtest-perf` in that skill's playtest group. see [full test](3-full-test.md). called skills have no default cap; honor a declared cap if you set one.

the release check passes only if every section passed: inventory eval, systems eval, and all playtest sections.

hitting unfixable or a declared cap is not a pass for that section and not a release pass, even if later sections pass. only cannot playtest should direct quit.

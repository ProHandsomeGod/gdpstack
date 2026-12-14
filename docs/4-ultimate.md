# ultimate check & edit

`/gdp6-evalp-ultimate`. you may declare a loop cap when calling.

inventory and system evals stay on the calling thread. runs stay serial: one playtester at a time, one worker at a time. playtest-and-edit order stays sequential as below. a distinct call is a full-map pre-release check. when `/game-dev-mode` at ultimate calls this skill, scope is blast radius only; recompute after every edit.

the flow, in this order: eval-revamp inventory, then systems; update the feature, inventory, and systems maps; a code optimization naming pass (likely performance costs only; not a perf pass); then playtest-and-edit features, systems, fun when feel-fun is on, then visual, then logic, then perf, then the full game; then code eval, then rules eval last. if feel-fun is off, visual still runs, after system and before logic. after each edit section that changed something, call `/gdp2-what-happened` and name which section the table belongs to. if that section did not edit, skip it or let that skill say nothing was edited and stop. see [what happened](2-what-happened.md). feel-fun playtest and `/gdp4-more-fun` are skipped in this flow when that setting is off; see [settings](1-settings.md).

```mermaid
flowchart TD
    A["/gdp6-evalp-ultimate"] --> I{"/gdp5-eval-inventory"}
    I -->|revamp| IR["/gdp4-revamp-inventory"]
    IR --> I
    I -->|"passed || unfixable || declared cap"| S{"/gdp5-eval-system"}
    S -->|revamp| SR["/gdp4-revamp-system"]
    SR --> S
    S -->|"passed || unfixable || declared cap"| U["/gdp3-update-feature-map, /gdp3-update-inventory, /gdp3-update-system-map"]
    U --> FG1{"/gdp5-playtest-feature"}
    subgraph playtestEdit["playtest-and-edit"]
        FG1 -->|failed| FFIX[fix named issues]
        FFIX --> FG1
        FG1 -->|"passed || unfixable || declared cap"| PS{"/gdp5-playtest-system"}
        PS -->|failed| PSFIX[fix named issues]
        PSFIX --> PS
        PS -->|"passed || unfixable || declared cap"| S1{"/gdp5-evalp-feel-fun, if on"}
        S1 -->|failed| FUN["/gdp4-more-fun, and named feel/fun fixes"]
        FUN --> S1
        S1 -->|"passed || unfixable || declared cap, or skipped"| VIS{"/gdp5-playtest-visual"}
        VIS -->|failed| VFIX[fix named visual issues]
        VFIX --> VIS
        VIS -->|"passed || unfixable || declared cap"| LOGIC{"/gdp5-evalp-logic"}
        LOGIC -->|failed| LFIX[fix named issues]
        LFIX --> LOGIC
        LOGIC -->|"passed || unfixable || declared cap"| PERF{"/gdp5-playtest-perf"}
        PERF -->|failed| PFIX[fix named issues]
        PFIX --> PERF
        PERF -->|"passed || unfixable || declared cap"| S3{"/gdp6-evalp-full"}
        S3 -->|failed| S3FIX[fix named issues]
        S3FIX --> S3
        S3 -->|"passed || unfixable || declared cap"| CODE{"/gdp5-eval-code"}
        CODE -->|failed| CFIX[fix named issues]
        CFIX --> CODE
        CODE -->|done| RULES{"/gdp5-eval-rules"}
        RULES -->|failed| RFIX[fix named rules issues]
        RFIX --> RULES
    end
    PS -->|cannot playtest| CODE
    S1 -->|cannot playtest| CODE
    VIS -->|cannot playtest| CODE
    LOGIC -->|cannot playtest| CODE
    PERF -->|cannot playtest| CODE
    S3 -->|cannot playtest| CODE
    RULES -->|all sections passed| OK["passed"]
    RULES -->|cannot playtest, unfixable, declared cap, or an earlier section did not pass| NR["failed"]
    OK --> CU["run cleanup"]
    NR --> CU
```

edits during earlier playtests can change later results, so the final stages re-check what this run includes.

visual is its own playtest-and-edit section after feel-fun and before logic. if feel-fun is off, visual still runs, after system and before logic. logic is its own playtest-and-edit section immediately before perf, not gated by feel-fun. perf is its own playtest-and-edit section immediately before the full test, not gated by feel-fun. that full test is `/gdp6-evalp-full`. rules eval is last. see [full test](3-full-test.md). called skills have no default cap; honor a declared cap if you set one.

the release check passes only if every section this run included passed: inventory eval, systems eval, all playtest sections, code eval, and rules eval. a blast-radius ultimate from `/game-dev-mode` is not a release pass; run a distinct `/gdp6-evalp-ultimate` for that.

hitting unfixable or a declared cap is not a pass for that section and not a release pass, even if later sections pass. any early exit that still finishes this check still runs `/gdp5-eval-code`, then `/gdp5-eval-rules` before cleanup, then cleanup, then goes on with that earlier outcome. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. that is not a release pass. cannot playtest skips later playtest stages. `/gdp6-evalp-ultimate` may also skip later playtest stages after unfixable. neither exit skips code eval or rules eval.

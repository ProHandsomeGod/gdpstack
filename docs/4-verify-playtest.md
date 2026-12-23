# verify playtest

you can declare a scope on playtest skills. with no declared scope, a direct call uses the full project, and a call from `/game-dev-mode` uses the blast radius.

if the agent does not know how to play, it figures it out. if it cannot, fail closed.

## play, take evidence, then eval

playtester plays, writes its own notes, captures the required artifact, then evals from those.

1. play and write notes as observations. record video for the playtests that need it.
    - for feature, system, feel-fun, visual, and logic: headless edit loop -> driver edit loop -> real-time control edit loop if available.
    - driver always runs in the windowed path. write a per run driver, and delete that after the test.
    - perf: one windowed run only (driver or real-time), no headless.
2. evaluate from the notes and artifacts (notes + video, or notes + timing log for perf).
3. playtest -> eval loop if needed.

cleanup: delete each disposable as soon as the test that used it is done.

```mermaid
flowchart TD
  A["a playtest starts"] --> F{is the game ready to play?}
  F -->|not ready| X[fail closed]
  F -->|ready| G{does the agent know how to play?}
  G -->|no| I[figure out how to play]
  I -->|figured out| H{feature, system, feel-fun, logic, or perf?}
  I -->|can't| X
  G -->|yes| H

  H -->|feature, system, feel-fun, or logic| CH[control chain]
  H -->|perf| L[one windowed run: notes and timing log]

  subgraph chain["control chain except perf"]
    CH --> HL{"headless: eval and fix"}
    HL -->|finished after a fix| HLN["spawn new subagent"]
    HLN --> HL
    HL -->|pass, no fix| DR{"driver: eval and fix"}
    DR -->|finished after a fix| DRN["spawn new subagent"]
    DRN --> DR

    DR -->|pass, no fix| RT{real-time control available?}
    RT -->|yes| RTC{"real-time: eval and fix"}
    RT -->|no| EV
    RTC -->|finished after a fix| RTCN["spawn new subagent"]
    RTCN --> RTC
    RTC -->|pass, no fix| EV[eval from notes and artifacts]
  end
  L --> EV
  EV --> CU[cleanup]
```

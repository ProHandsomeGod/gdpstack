# verify playtest

the user can declare a scope on eval, playtest, and evalp skills. a declared scope wins over the default. with no declared scope, a direct call uses the full project, and a call from `/game-dev-mode` uses the blast radius.

`verify-<game>` is the playtest bind for this game, the same way pstack's `verify-<app>` binds to a software project. the feature map stays under that skill folder; see [feature map](2-feature-map.md). storing shape is in [map storage](2-map-storage.md).

the flow:

```mermaid
flowchart TD
  A["verify-game starts for playtest"] --> B{what kind of test is this?}
  B -->|logic| C[launch brain test]
  B -->|exported game| D[launch the game]
  B -->|visual| E[launch game engine window]
  C --> F{is the game ready to play?}
  D --> F
  E --> F
  F -->|not ready| X[fail closed]
  F -->|ready| G{does the agent know how to play?}
  G -->|no| I[figure out how to play]
  I -->|figured out| H{feature, system, feel-fun, logic, or perf?}
  I -->|can't| X
  G -->|yes| H
  H -->|feature, system, feel-fun, or logic| CH[control chain]
  H -->|perf| L[one windowed run: notes and timing log]
  subgraph chain["control chain except perf"]
    CH --> HL{"headless: same subagent eval-and-fix"}
    HL -->|finished after a fix| HLN["spawn new subagent"]
    HLN --> HL
    HL -->|pass, no fix| DR{"driver: same subagent eval-and-fix"}
    DR -->|finished after a fix| DRN["spawn new subagent"]
    DRN --> DR
    DR -->|pass, no fix| RT{real-time control available?}
    RT -->|yes| RTC{"real-time: same subagent eval-and-fix"}
    RT -->|no| EV
    RTC -->|finished after a fix| RTCN["spawn new subagent"]
    RTCN --> RTC
    RTC -->|pass, no fix| EV[eval from notes and artifact]
  end
  L --> EV
  EV --> CU[run cleanup]
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed.

## roles

scan evals run in an owning eval-and-fix subagent. runs stay serial: one owning eval-and-fix subagent at a time. a playtest set is still one shared play per review.

## playtester

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, `/gdp5-playtest-performance`, `/gdp5-playtest-visual`, the logic playtest stage of `/gdp5-evalp-logic`, and therefore `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` (via those skills), spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent for every playtest check, including headless.

when they run as one shared set (`/game-dev-mode` at light or medium, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, or the playtest group inside `/gdp6-evalp-full`), play once and spawn one `playtester` for the set, not one per criterion. before the shared play, light and medium run the eval stages that do not need play together, and full runs those stages one by one. those stages are the code-logic eval and the desk review when feel-fun is in the set. after that play, light and medium judge every criterion in one eval pass. full is still one set and one run. for an evidence-based eval, full records all evidence for the set, then evals each criterion one by one from that recorded evidence. for a playtesting-based eval, full stays in the same playtest gameplay and evals each criterion one by one. feel-fun is in that set only when that setting is on; see [settings](1-settings.md). light drops every playtest skill; auto evalp may still playtest. medium is headless-only and skips feel-fun, performance, and visual. this agent is not a user-facing command.

`/gdp5-eval-performance` evals performance from code `/gdp5-eval-performance` evals performance from code in the eval set before playtests. `/gdp5-eval-rules` stays last after auto evalp. cover target items in one run; shortcut middle steps that are not under test, and record those shortcuts in the notes. keep one installed debug driver; each test writes a plan for it.

pass the test plan, launch and controls from `verify-<game>`. when you can pick a model, use a different model family from the author. the agent's rules are in `agents/playtester.md`.

## play, take evidence, then eval

this flow is for both the eval-and-fix play and the `playtester` pass, independently. playtester plays, writes its own notes, captures the required artifact, then evals from those.

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, and the logic playtest stage of `/gdp5-evalp-logic` need both testing notes and video on windowed runs. `/gdp5-playtest-performance` needs no video: evidence is testing notes plus an in-engine timing log.

1. play first on the control chain that applies, and write notes as observations. record video only for the playtests that need it on windowed runs.
    - for feature, system, feel-fun, visual, and logic: headless edit loop, then driver edit loop, then real-time control edit loop if available. after a later-loop fix, re-run earlier gates. driver always runs in the windowed path. real-time control is an extra run when available; both must pass. use the one installed debug driver with a per-test plan for the driver loop, and delete that plan after the test.
    - perf: one windowed run only (driver or real-time), no headless.

2. then evaluate from the notes and the required artifact together (notes + video, or notes + timing log for perf). rewatch or reread as needed.

3. then the existing playtest -> eval loop if needed. the owning `playtester` edits fixes in the same run when it owns the loop.

append disposable paths to `.cursor/gdpstack/trash-holding/run-cleanup.md`. delete each disposable as soon as the test that used it is done. keep fewer than 30 files for that test. keep the installed debug driver. treat evidence as temporary unless the user said to keep it. in a shared set, do not delete a shared artifact before the last metric that needs it. do not leave those artifacts under `.cursor/` after the run. when the run ends, delete every path still on that list, then delete empty leftover folders, unless the user asked to keep an artifact as evidence.

feel and fun scope, oracle, and maximize are in [feel and fun](3-feel-fun.md). agent procedure is in `docs/for-agent/verify-playtest.md`.


## the driver is not the rule

the playtest driver plays the game and captures evidence. the driver is not the rule. judge expected behavior from the assigned task, the feature and system maps, and project rules. do not judge it from a string hardcoded in the driver or in a driver plan.

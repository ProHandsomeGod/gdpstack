# verify playtest

`verify-<game>` is the skill generated for this game, and it holds the feature map. the feature map stays under that skill folder. map-use rules live in the matching feature skill. storing shape is in [map storage](map-storage.md).

this is the bind, the same way pstack's `verify-<app>` binds to a software project.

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
    CH --> HL[headless edit loop]
    HL --> DR[driver edit loop]
    DR --> RT{real-time control available?}
    RT -->|yes| RTC[real-time control edit loop]
    RT -->|no| EV
    RTC --> EV[eval from notes and artifact]
  end
  L --> EV
  EV --> CU[run cleanup]
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed. do not wait for a human to play.

## roles

main owns scheduling (see [coordinator](coordinator.md)). the calling skill runs the author play pass and scan evals; `playtester` is the fresh play verdict. playtester and desk evals return verdicts only; they do not edit. any editing agent is a single-threaded worker. fixes spawn `worker`. scan evals stay on the calling thread. there is no scan-only eval agent. runs stay serial: one playtester at a time, one worker at a time. a playtest set is still one shared play per review. ultimate's playtest-edit order still applies: feature, then system, then feel-fun when on, then logic, then perf, then `/gdp6-evalp-full`, then `/gdp5-eval-code`. do not skip ahead in that edit order. do not invent an MCP API.

## playtester

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, `/gdp5-playtest-perf`, the logic playtest stage of `/gdp5-evalp-logic`, and therefore `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` (via those skills), and the `/game-dev-mode` playtest set when that hook runs, use `playtester` after the author play. spawn `Task` with `subagent_type: "playtester"`. this agent is not a user-facing command.

pass the test plan, launch and controls from `verify-<game>`, and the blast radius or full map. do not pass the author's verdict. when you can pick a model, use a different model family from the author. the agent's rules are in `agents/playtester.md`.

when feel-fun is in scope, also pass the scope, the game-type N/A list, and the oracle and lens catalog from `/gdp5-evalp-feel-fun` in the brief.

when a playtest skill is run alone, it does its own author play plus one `playtester` for that one criterion. fixes spawn `worker`. when the shared playtest set runs (`/game-dev-mode` at light or medium, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, and the simultaneous playtest group inside `/gdp6-evalp-full` or ultimate's full test), spawn one `playtester` for the whole set, not one per criterion. the set is `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic`, plus `/gdp5-evalp-feel-fun` only when the feel-fun setting is true; follow [settings](settings.md). light from `/game-dev-mode` or `/gdp6-evalp-light` runs that set headless-only and skips playtests headless cannot do (feel-fun cannot pass on headless; perf has no headless run). `/gdp5-evalp-logic` still runs its code-logic eval on the scope, then evals the logic playtest from the shared play. if a skill is running inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay, and do not spawn another `playtester`. the `/game-dev-mode` hook follows [settings](settings.md): minimal has no post-task playtest; light through ultimate call the matching `/gdp6-evalp-*` on the blast radius.

both the author verdict and the `playtester` verdict must pass. only both verdicts together are a pass, per criterion. if the author already cannot playtest, do not spawn `playtester`. return that exit. if the author returns a named fail, still spawn `playtester`. fixes spawn `worker` on the calling skill; playtester never patches and retries on its own. playtester must not pass because the author passed.

## play control chain

there is no headless-mode setting. play method is per skill below.

for `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, and the logic playtest stage of `/gdp5-evalp-logic`, run this chain when the caller allows the full windowed path:

1. headless edit loop.
2. driver edit loop (windowed).
3. real-time control edit loop if an MCP or the game engine actually allows real-time control.

after a fix in a later loop, re-run earlier gates in that chain. driver always runs in the windowed path. do not treat real-time control as a substitute for the driver. if real-time control is available, that is one extra run; both the driver run and the real-time run must pass. if real-time control is unavailable, say so; driver-only is enough for the windowed path. do not invent an MCP API. create a per-test driver for this test only when you need a driver, and delete it after the test. do not reuse a leftover driver across tests.

headless is not visual proof and is not perf proof: no real pixels, and not honest perf. feel-fun cannot pass on headless alone; feel and fun still need the playtest and a real-time sample when that run exists. feature and system may use headless as a cheap state or crash filter; driver and real-time still prove what you can see.

`/gdp5-playtest-perf` is the exception: no headless, and not the three-step chain. run once, windowed, with a driver or with real-time control, to get performance stats. evidence is testing notes plus an in-engine timing log on that same run. do not invent a logger API. the log is the instrument for frame time, hitch length, and load spikes. the notes say what was going on when a hitch or spike showed up. perf needs a real renderer and real time, not bullet-time. do not invent an fps cap. fail on unplayable hitches or sustained drops, or against a declared project budget.

when `/game-dev-mode` at light, or `/gdp6-evalp-light`, runs playtests, run only the headless loop. skip playtests headless cannot do: feel-fun and perf. medium and above use the full chain for each included playtest, and use driver and real-time when headless cannot help that playtest (so feel-fun and perf do run).

## play, take evidence, then eval

this flow is for both the author play pass and the `playtester` pass, independently, including when a skill is run alone. play first, and write notes as observations, not a verdict. capture the required artifact. then evaluate from the notes and that artifact together. do not treat the live play as the thing you evaluate once the artifact exists. playtester writes its own notes, captures its own artifact, then evals from those.

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, and the logic playtest stage of `/gdp5-evalp-logic` need both testing notes and video on windowed runs. `/gdp5-playtest-perf` needs no video: testing notes plus an in-engine timing log, captured on the same run.

1. play first on the control chain that applies, and write notes as observations, not a verdict. record video only for the playtests that need it on windowed runs.

2. then evaluate from the notes and the required artifact together (notes + video, or notes + timing log for perf). rewatch or reread as needed. if both a driver run and a real-time-control run exist, both must pass. a fail on either is a fail. for feature, system, feel-fun, and logic, that means both videos with their notes. for perf, that means the one windowed notes-plus-log run.

3. then the existing playtest -> eval loop if needed. playtester never patches.

## engine job files

engine work uses three files, for any engine:

- status: `.cursor/gdpstack/engine-jobs/status`
- job: `.cursor/gdpstack/engine-jobs/job`
- result: `.cursor/gdpstack/engine-jobs/result`

a debug editor add-on runs while the editor is open. it writes the status file while the editor is open, and it deletes the status file when the editor closes. the status file records the time of its last write. `verify-<game>` states how often the add-on refreshes that time.

read the status file to see whether the engine is open. do not use a terminal command to check whether the engine process is running.

if the status file is missing, or its recorded time is older than the refresh interval in `verify-<game>`, the engine is not open. open the engine only as the last option, with the launch recipe in `verify-<game>`. after the engine is open, continue with the job file.

write one verb in the job file to request doctor, drive, `drive suite`, cleanup, composition pin, or packed export. do not use a terminal command for those requests.

the add-on does that job inside the open engine, then writes the result file. read the result file.

the job file and the result file are one-time files. the add-on deletes the job file after it reads the job. the add-on deletes the result file when it starts the next job, when it runs cleanup, and when the editor closes. when either file is created, append its path to `.cursor/gdpstack/trash-holding/run-cleanup.md`. do not use a terminal command to delete them.

do not use a terminal command to append an audit log, to copy evidence, or to scan inventory or composition. use file read and write for those. do not create an audit log unless the run requires one.

## run cleanup

do not leave disposable playtest artifacts under `.cursor/` after the run. append each disposable path (images, test scripts, per-test drivers, playtest recordings, timing logs, the job file, and the result file) to `.cursor/gdpstack/trash-holding/run-cleanup.md` when you create it. store those files outside `.cursor/` when practical, or under `trash-holding/` only for the duration of the run. do not commit them.

when the run ends, including a fail, cannot playtest, or unfixable exit, the debug editor add-on deletes the job file and the result file. delete every other path on that run-cleanup list, then delete empty leftover folders those paths left behind, then clear the list. this is not a trash-clean isolate set, and it does not wait for confirm-delete on files the run itself created to test. keep notes that already live in the verdict or report. for a shared set, run cleanup after the set's verdicts. if the user requested an artifact as evidence, keep that path and remove it from the cleanup list before clearing. main and every playtest-included flow own cleanup at end of run.

missing notes, or a missing video on a playtest that needs one, or a missing timing log for perf, is a named fail, not cannot playtest, unless they also could not play. no artifact means the play pass is incomplete; do not pass. inconclusive is not a pass.

do not fill gaps in a video, log, or notes with assumptions. if the checkable end state (or the perf signal) is not actually visible, audible, or present in the required artifact, that criterion fails. a short, cropped, or incomplete artifact that does not complete the drive path is not enough: replay or recapture only if the play or artifact missed info or was not enough, then fail if still insufficient. partial or unclear evidence is not a pass. do not soften "close enough."

## shared play

when the shared playtest set runs (`/game-dev-mode` at light or medium, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, and the simultaneous playtest group inside `/gdp6-evalp-full` or ultimate's full test):

1. play once on the control path that caller allows (headless-only for light; full chain for medium and above on the skills in the set). create a fresh per-test driver for the driver loop when that loop runs, and delete it after this test. also run real-time control when that loop is allowed and available; if unavailable, say so.
2. from that same play path, capture the required artifacts: video for feature, system, feel-fun, and logic on windowed runs; an in-engine timing log for perf when perf is in the set (no video for perf). notes are observations, not a verdict.
3. then each criterion is evaluated from those shared notes and the required artifact. do not treat the live play as the thing you evaluate once the artifact exists.
4. the one `playtester` for the set also plays once on the same allowed control path and returns a verdict per criterion. if both a driver run and a real-time-control run exist, both must pass for that criterion (both videos+notes, or the notes+log for perf).
5. replay or recapture only if the play, video, or timing log missed info or was not enough. if the artifact is still insufficient after that, fail.
6. run cleanup when the set ends.

when the set includes feel-fun, if that shared play is not enough to judge the feel-fun lenses for the scope, `/gdp5-evalp-feel-fun` may play more in the scope and recapture before its verdict; feature, system, perf, and logic may still eval from the original shared evidence. recapture the shared play for `/gdp5-evalp-logic` only if the play or video missed info or was not enough to judge the logic checks; if still insufficient, fail. a recapture for missing evidence is the same round, not a new loop.

the evidence rules above still apply. a missing required artifact or missing notes is a named fail, not cannot playtest, unless they also could not play.

## caps

eval and playtest skills, in every calling situation, have no default cap. honor a cap only if the user declared one on that call, or the outer caller that owns a declared cap. still exit on unfixable or cannot playtest. "tried three times" is not unfixable. unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall.

the owner of the loop (the skill when run alone, `/game-dev-mode` for the outer hook, `/gdp6-evalp-light` or `/gdp6-evalp-medium` for its set, `/gdp6-evalp-full` for its sections, `/gdp6-evalp-ultimate` for its sections) loops until pass, unfixable, cannot playtest, or a declared cap. on the outer `/game-dev-mode` thread, finish the outer wrap-up on those exits, or after a completed pass, including after minimal, which has no post-task playtest. leave the game working. if this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook; return to it at the next step.

## cannot playtest

cannot playtest is an exit gate in a playtest stage only. no playable surface can be launched or observed, so you cannot judge. the check is not a pass. do not loop it as a feature, systems, feel, logic, or perf fail.

a missing drive path is not cannot playtest. unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. if a playtest is possible, do it. a skip, missing notes, missing video, missing timing log, missing drive path, incomplete map, or consistency fail is not cannot playtest. a skip or missing notes is not an exit.

if this attempt broke a game that used to play at the checkpoint, restore first from [edit checkpoint](edit-checkpoint.md). cannot playtest is not the exit after a successful restore. a mutating fix in an eval or edit loop that changes the game, including a worker fix of named issues, takes one snapshot at the start of that attempt, per that doc. if the game was never playable, cannot playtest is still the exit; do not invent a rollback.

code eval is the containing flow's wrap-up for the code itself. it is not a reward for earlier evals or playtests passing. so in `/game-dev-mode` hooks and in `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate`, any early exit that still finishes that containing flow still runs code eval before cleanup. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. after that exit, run `/gdp5-eval-code`, and loop that code-eval loop until it passes, is unfixable, or hits a declared cap. then run comment sicko if this run includes it. then cleanup. then go on with that earlier outcome. that is not a full pass. a declared cap on an earlier section still starts code eval. a declared cap or unfixable inside the code-eval loop itself ends that loop after it ran, and the flow then continues to comment sicko, if this run includes it, and to cleanup. ultimate may skip later playtest stages after cannot playtest or unfixable, but it still runs code eval before cleanup. a lone playtest or eval skill that does not include code eval stays as it is.

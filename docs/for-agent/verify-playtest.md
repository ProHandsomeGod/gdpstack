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
    CH --> HL{headless edit loop}
    HL -->|failed| HLF[worker fixes]
    HLF --> HL
    HL -->|passed| DR{driver edit loop}
    DR -->|failed| DRF[worker fixes]
    DRF --> DR
    DR -->|passed| RT{real-time control available?}
    RT -->|yes| RTC{real-time control edit loop}
    RT -->|no| EV
    RTC -->|failed| RTCF[worker fixes]
    RTCF --> RTC
    RTC -->|passed| EV[eval from notes and artifact]
  end
  L --> EV
  EV --> CU[run cleanup]
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed. do not wait for a human to play.

## roles

main owns scheduling (see [coordinator](coordinator.md)). the calling skill runs the author play pass and scan evals; `playtester` is the fresh play verdict. playtester and desk evals return verdicts only; they do not edit. any editing agent is a single-threaded worker. fixes spawn `worker`. scan evals stay on the calling thread. there is no scan-only eval agent. runs stay serial: one playtester at a time, one worker at a time. a playtest set is still one shared play per review. ultimate's playtest-edit order still applies: feature, then system, then feel-fun when on, then visual, then logic, then perf, then `/gdp6-evalp-full`, then `/gdp5-eval-code`, then `/gdp5-eval-rules`. if feel-fun is off, visual still runs, after system and before logic. do not skip ahead in that edit order. do not invent an MCP API.

## playtester

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, `/gdp5-playtest-perf`, `/gdp5-playtest-visual`, the logic playtest stage of `/gdp5-evalp-logic`, and therefore `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` (via those skills), and the `/game-dev-mode` playtest set when that hook runs, use `playtester` after the author play. spawn `Task` with `subagent_type: "playtester"` for every fresh playtest, including headless. author play stays on the calling skill. this agent is not a user-facing command.

pass the test plan, launch and controls from `verify-<game>`, and the blast radius or full map. do not pass the author's verdict. when you can pick a model, use a different model family from the author. the agent's rules are in `agents/playtester.md`.

when feel-fun is in scope, also pass the scope, the game-type N/A list, and the oracle and lens catalog from `/gdp5-evalp-feel-fun` in the brief.

when a playtest skill is run alone, it does its own author play plus one `playtester` for that one criterion. fixes spawn `worker`. when the shared playtest set runs (`/game-dev-mode` at light or medium, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, and the playtest set inside `/gdp6-evalp-full` or ultimate's full test), spawn one `playtester` for the whole set, not one per criterion. the set is `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic`, plus `/gdp5-evalp-feel-fun` only when the feel-fun setting is true; follow [settings](settings.md). medium and above also include `/gdp5-playtest-visual` in that same round. light from `/game-dev-mode` or `/gdp6-evalp-light` runs that set headless-only and skips playtests headless cannot do (feel-fun cannot pass on headless; perf has no headless run; visual needs a real renderer). `/gdp5-evalp-logic` still runs its code-logic eval on the scope, then evals the logic playtest from the shared play. if a skill is running inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay, and do not spawn another `playtester`. the `/game-dev-mode` hook follows [settings](settings.md): minimal has no post-task playtest; light through ultimate call the matching `/gdp6-evalp-*` on the blast radius.

both the author verdict and the `playtester` verdict must pass. only both verdicts together are a pass, per criterion. if the author already cannot playtest, do not spawn `playtester`. return that exit. if the author returns a named fail, still spawn `playtester`. fixes spawn `worker` on the calling skill; playtester never patches and retries on its own. playtester must not pass because the author passed.

## play control chain

there is no headless-mode setting. play method is per skill below.

for `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, `/gdp5-playtest-visual`, and the logic playtest stage of `/gdp5-evalp-logic`, run this chain when the caller allows the full windowed path:

1. headless edit loop.
2. driver edit loop (windowed).
3. real-time control edit loop if an MCP or the game engine actually allows real-time control.

after a fix in a later loop, re-run earlier gates in that chain. driver always runs in the windowed path. do not treat real-time control as a substitute for the driver. if real-time control is available, that is one extra run; both the driver run and the real-time run must pass. if real-time control is unavailable, say so; driver-only is enough for the windowed path. do not invent an MCP API.

keep one installed debug driver for all playtests. each test writes a plan for that driver (which items to check, which shortcuts to use, what to capture). do not create a new driver script per test. the plan is a one-time file: append it to `.cursor/gdpstack/trash-holding/run-cleanup.md`, and delete it when that test is done. reset the installed driver between tests so one test's state does not leak into the next. the driver is debug-only and must not ship in the player release.

cover the target items in one run when they share a play. shortcut middle steps that are not under test (example: teleport if walking is not the criterion). record in the testing notes that a shortcut was used. do not shortcut the behavior under test.

if `playtester` wants an extra check on one or some items, it may use extra headless, its own extra test script, or an extra real-time control play. the method is `playtester`'s judgment. those extras are test scripts, not game edits. delete them when that extra test is done.

headless is not visual proof and is not perf proof: no real pixels, and not honest perf. feel-fun cannot pass on headless alone; feel and fun still need the playtest and a real-time sample when that run exists. feature and system may use headless as a cheap state or crash filter; driver and real-time still prove what you can see.

`/gdp5-playtest-perf` is the exception: no headless, and not the three-step chain. run once, windowed, with a driver or with real-time control, to get performance stats. evidence is testing notes plus an in-engine timing log on that same run. do not invent a logger API. the log is the instrument for frame time, hitch length, and load spikes. the notes say what was going on when a hitch or spike showed up. perf needs a real renderer and real time, not bullet-time. do not invent an fps cap. fail on unplayable hitches or sustained drops, or against a declared project budget.

when `/game-dev-mode` at light, or `/gdp6-evalp-light`, runs playtests, run only the headless loop. skip playtests headless cannot do: feel-fun, perf, and visual. medium and above use the full chain for each included playtest, and use driver and real-time when headless cannot help that playtest (so feel-fun, perf, and visual do run).

## code optimization before playtest

before playtest, run a code optimization pass on the playtest scope. name only likely performance costs in the code. it is not a perf pass, and it does not replace `/gdp5-playtest-perf`. do not move `/gdp5-eval-code`. that skill stays last and still judges correctness, readability, and reduction.

`/gdp5-playtest-visual` judges publishable visual quality. it reads video and images from play, or evals polish during play. it does not replace feature, system, or feel-fun. headless is not visual proof. include it in every viewable playtest flow: medium, full, ultimate, and `/game-dev-mode` when that hook is medium or above. in ultimate's sequential playtest-edit order, run it after feel-fun and before logic. if feel-fun is off, run it after system and before logic. in the medium and full playtest sets, run it in the same round as the other playtests. light is headless-only, so light skips it.

## play, take evidence, then eval

this flow is for both the author play pass and the `playtester` pass, independently, including when a skill is run alone. play first, and write notes as observations, not a verdict. capture the required artifact. then evaluate from the notes and that artifact together. do not treat the live play as the thing you evaluate once the artifact exists. playtester writes its own notes, captures its own artifact, then evals from those. `playtester` may write a test plan for the installed driver, or a small analysis or control script, so one subagent run can finish the test. do not break out to spawn `worker` for that script. prefer a plan for the one installed driver over a new driver script. `playtester` still must not edit the game (code, scenes, maps, or rules that ship).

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

do not leave disposable playtest artifacts under `.cursor/` after the run. append each disposable path (images, test plans, analysis or control scripts, playtest recordings, timing logs, the job file, and the result file) to `.cursor/gdpstack/trash-holding/run-cleanup.md` when you create it. store those files outside `.cursor/` when practical, or under `trash-holding/` only for the duration of the run. do not commit them. the installed debug driver stays installed; do not list it as a disposable.

delete each disposable as soon as the test that used it is done, not only at the end of the outer run. for a playtest, keep fewer than 30 files for that test. delete the rest after that test is done. treat evidence as temporary unless the user said to keep it. required evidence (notes, video, timing log) stays until that test's eval is done, then delete it unless the user said to keep it. in a shared set, do not delete a shared artifact before the last metric that needs it. delete when the set, or the last needing metric, finishes, unless the user needs it. if the user requested an artifact as evidence, keep that path and remove it from the cleanup list. prefer the engine add-on and the job or file path for deletes. do not use a terminal command to delete engine job files or result files.

when the run ends, including a fail, cannot playtest, or unfixable exit, the debug editor add-on deletes the job file and the result file. delete every other path still on that run-cleanup list, then delete empty leftover folders those paths left behind, then clear the list. leave no leftovers from the run. this is not a trash-clean isolate set, and it does not wait for confirm-delete on files the run itself created to test. keep notes that already live in the verdict or report. for a shared set, run cleanup after the set's verdicts. main and every playtest-included flow own cleanup at end of run.

missing notes, or a missing video on a playtest that needs one, or a missing timing log for perf, is a named fail, not cannot playtest, unless they also could not play. no artifact means the play pass is incomplete; do not pass. inconclusive is not a pass.

do not fill gaps in a video, log, or notes with assumptions. if the checkable end state (or the perf signal) is not actually visible, audible, or present in the required artifact, that criterion fails. a short, cropped, or incomplete artifact that does not complete the drive path is not enough: replay or recapture only if the play or artifact missed info or was not enough, then fail if still insufficient. partial or unclear evidence is not a pass. do not soften "close enough."

## shared play

when the shared playtest set runs (`/game-dev-mode` at light or medium, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, and the playtest set inside `/gdp6-evalp-full` or ultimate's full test):

before the shared play, light and medium run the eval stages that do not need play together. full runs those stages one by one, still inside the one set. those stages are the code-logic eval in `/gdp5-evalp-logic`, and the desk review in `/gdp5-evalp-feel-fun` when feel-fun is in the set.

1. play once on the control path that caller allows (headless-only for light; full chain for medium and above on the skills in the set). use the one installed debug driver with a plan for this shared play when the driver loop runs, and delete that plan after this test. shortcut middle steps that are not under test, and record those shortcuts in the notes. also run real-time control when that loop is allowed and available; if unavailable, say so.
2. from that same play path, capture the required artifacts: video for feature, system, feel-fun, and logic on windowed runs; an in-engine timing log for perf when perf is in the set (no video for perf). notes are observations, not a verdict.
3. light and medium judge every criterion in the set in one eval pass, from the shared notes and the required artifact. full is still one set and one run. for an evidence-based eval, record all evidence for the set, then full evals each criterion one by one from that recorded evidence. once that artifact exists, do not judge an evidence-based eval from the live play. for a playtesting-based eval, full stays in the same playtest gameplay and evals each criterion one by one. full uses this order: feature, system, feel-fun when on, visual, perf, then logic.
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

code eval and rules eval are the containing flow's wrap-up for the code itself and for rules alignment. they are not a reward for earlier evals or playtests passing. so in `/game-dev-mode` hooks and in `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate`, any early exit that still finishes that containing flow still runs `/gdp5-eval-code`, then `/gdp5-eval-rules`, before cleanup. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. after that exit, run `/gdp5-eval-code`, and loop that code-eval loop until it passes, is unfixable, or hits a declared cap. then run `/gdp5-eval-rules`, and loop that rules-eval loop until it passes, is unfixable, or hits a declared cap. then cleanup. then go on with that earlier outcome. that is not a full pass. a declared cap on an earlier section still starts code eval and rules eval. a declared cap or unfixable inside either of those loops ends that loop after it ran, and the flow then continues to the next wrap-up step and to cleanup. ultimate may skip later playtest stages after cannot playtest or unfixable, but it still runs code eval and rules eval before cleanup. a lone playtest or eval skill that does not include those wrap-ups stays as it is. a lone `/gdp5-eval-code` call does not run rules eval.

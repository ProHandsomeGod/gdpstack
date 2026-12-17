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
    CH --> HL{"headless: same subagent eval-and-fix"}
    HL -->|finished after a fix| HLN[spawn new subagent]
    HLN --> HL
    HL -->|pass, no fix| DR{"driver: same subagent eval-and-fix"}
    DR -->|finished after a fix| DRN[spawn new subagent]
    DRN --> DR
    DR -->|pass, no fix| RT{real-time control available?}
    RT -->|yes| RTC{"real-time: same subagent eval-and-fix"}
    RT -->|no| EV
    RTC -->|finished after a fix| RTCN[spawn new subagent]
    RTCN --> RTC
    RTC -->|pass, no fix| EV[eval from notes and artifact]
  end
  L --> EV
  EV --> CU[run cleanup]
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed. do not wait for a human to play.

## scope

the user can declare the scope when they call an eval, playtest, or evalp skill. a declared scope wins over the default. a declared scope is a folder, a system, a feature, or a file set, as the user names it.

defaults when no scope is declared:
- a direct call uses the full project.
- a call from `/game-dev-mode` uses the blast radius.

when a gdp6 skill receives a declared scope, it passes that scope to each skill it calls. recompute the blast radius after every edit when the run is blast-radius scoped. items outside the scope stay untested this run: name them, and do not treat them as passes.

## roles

main owns scheduling (see [coordinator](coordinator.md)). main does not run heavy work. heavy work includes headless play, scan evals, and eval performance. main does not rerun a headless check after a subagent returns. a direct pass from a subagent is enough.

## eval-and-fix loop

every playtest-edit and eval-edit loop uses this shape:

1. spawn a subagent that owns the check. that subagent evals. if it finds issues, it edits the fix itself and re-evals until it judges the check done. it does not return to main for a separate `worker` after each fail. it does not spawn `worker` to write that fix.
2. after that subagent finishes, spawn a new subagent for the same check. the new subagent runs the same eval-and-fix loop.
3. the loop ends when one subagent passes on its first eval and fixes nothing.

keep the exits: unfixable, cannot playtest, and a declared cap. the task-done loop in `/game-dev-mode` still has no general exit. keep one editing agent at a time. these subagents run one after another.

for playtests, that owning subagent is `playtester`. for scan evals, eval performance, code eval, and rules eval, spawn a Task subagent with that skill's procedure. the main assigned task still uses `worker` for edits. map patches and other non-eval edit jobs still use `worker`.

do not add a second confirmation after a subagent passes without any fix. there is no author play on main.

runs stay serial: one owning eval-and-fix subagent at a time. a playtest set is still one shared play per review. ultimate's order still applies: inventory eval, systems eval, update the three maps, non-play eval parts one by one, playtests one by one, auto evalp, rules eval, then full evalp. if feel-fun is off, visual still runs, after system and before logic. do not skip ahead in that edit order. do not invent an MCP API.

## playtester

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, `/gdp5-playtest-performance`, `/gdp5-playtest-visual`, the logic playtest stage of `/gdp5-evalp-logic`, and therefore `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` (via those skills), and the `/game-dev-mode` playtest set when that hook runs, spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent for that playtest check, including headless. this agent is not a user-facing command.

pass the test plan, launch and controls from `verify-<game>`, and the scope (declared scope, blast radius, or full project). when you can pick a model for a new subagent after a finished-after-fix run, prefer a different model family from the previous subagent. the agent's rules are in `agents/playtester.md`.

when feel-fun is in scope, also pass the scope, the game-type N/A list, and the oracle and lens catalog from `/gdp5-evalp-feel-fun` in the brief.

when a playtest skill is run alone, it owns the outer loop and spawns `playtester` as the eval-and-fix subagent for that criterion. when the shared playtest set runs (`/gdp6-evalp-medium`, and the playtest set inside `/gdp6-evalp-full` or ultimate's full test), spawn one `playtester` for the whole set in that eval-and-fix round, not one per criterion. the set is `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-performance`, and `/gdp5-evalp-logic`, plus `/gdp5-evalp-feel-fun` only when the feel-fun setting is true and that caller runs feel-fun playtest; follow [settings](settings.md). full also includes `/gdp5-playtest-visual` in that same round. `/gdp6-evalp-medium` runs that set headless-only and skips playtests headless cannot do (feel-fun cannot pass on headless; performance has no headless run; visual needs a real renderer). `/gdp6-evalp-light` drops every playtest skill; `/gdp5-evalp-auto` may still playtest. `/gdp5-evalp-logic` runs its code-logic eval in the eval set, then evals the logic playtest from the shared play when the playtest set runs. if a skill is running inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay, and do not spawn another `playtester` for the same round. the `/game-dev-mode` hook follows [settings](settings.md): minimal has no post-task playtest; light through ultimate call the matching `/gdp6-evalp-*` on the blast radius.

a direct pass is when that `playtester` passes on its first eval and fixed nothing. if it finished after fixes, spawn a new `playtester` for the same check. do not add a second confirmation after a direct pass.

## play control chain

there is no headless-mode setting. play method is per skill below.

for `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, `/gdp5-playtest-visual`, and the logic playtest stage of `/gdp5-evalp-logic`, run this chain when the caller allows the full windowed path. each step is an eval-and-fix loop on that control path:

1. headless eval-and-fix loop.
2. driver eval-and-fix loop (windowed).
3. real-time control eval-and-fix loop if an MCP or the game engine actually allows real-time control.

after a fix in a later loop, re-run earlier gates in that chain. driver always runs in the windowed path. do not treat real-time control as a substitute for the driver. if real-time control is available, that is one extra run; both the driver run and the real-time run must pass. if real-time control is unavailable, say so; driver-only is enough for the windowed path. do not invent an MCP API.

keep one installed debug driver for all playtests. each test writes a plan for that driver (which items to check, which shortcuts to use, what to capture). do not create a new driver script per test. the plan is a one-time file: append it to `.cursor/gdpstack/trash-holding/run-cleanup.md`, and delete it when that test is done. reset the installed driver between tests so one test's state does not leak into the next. the driver is debug-only and must not ship in the player release.

the driver plays the game and captures evidence. the driver is not the rule. judge expected behavior from the assigned task, the feature and system maps, and project rules. do not judge it from a string hardcoded in the driver or in a driver plan.

cover the target items in one run when they share a play. shortcut middle steps that are not under test (example: teleport if walking is not the criterion). record in the testing notes that a shortcut was used. do not shortcut the behavior under test.

if `playtester` wants an extra check on one or some items, it may use extra headless, its own extra test script, or an extra real-time control play. the method is `playtester`'s judgment. those extras are test scripts, not game edits, unless that check owns an eval-and-fix fix. delete them when that extra test is done.

headless is not visual proof and is not perf proof: no real pixels, and not honest perf. feel-fun cannot pass on headless alone; feel and fun still need the playtest and a real-time sample when that run exists. feature and system may use headless as a cheap state or crash filter; driver and real-time still prove what you can see.

`/gdp5-playtest-performance` is the exception: no headless, and not the three-step chain. run once, windowed, with a driver or with real-time control, to get performance stats. evidence is testing notes plus an in-engine timing log on that same run. do not invent a logger API. the log is the instrument for frame time, hitch length, and load spikes. the notes say what was going on when a hitch or spike showed up. perf needs a real renderer and real time, not bullet-time. do not invent an fps cap. fail on unplayable hitches or sustained drops, or against a declared project budget.

when `/gdp6-evalp-medium` runs playtests, run only the headless loop. skip playtests headless cannot do: feel-fun, performance, and visual. `/gdp6-evalp-light` drops every playtest skill. `/gdp6-evalp-full` and `/gdp6-evalp-ultimate` use the full chain for each included playtest, and use driver and real-time when headless cannot help that playtest (so feel-fun, performance, and visual do run).

## eval performance

`/gdp5-eval-performance` evals performance from code. a fail is followed by a fix in the eval-and-fix loop. it does not replace `/gdp5-playtest-performance`. in light, medium, and full, it runs inside the eval set before playtests and before auto evalp. in ultimate, it runs with the other non-play evals before the distinct playtests.

`/gdp5-playtest-visual` judges publishable visual quality. it reads video and images from play, or evals polish during play. it does not replace feature, system, or feel-fun. headless is not visual proof. include it in full, ultimate, and `/game-dev-mode` when that hook is full or ultimate. in ultimate's sequential playtest-edit order, run it after feel-fun and before logic. if feel-fun is off, run it after system and before logic. in the full playtest set, run it in the same round as the other playtests. medium is headless-only, so medium skips it. light drops every playtest skill.

## play, take evidence, then eval

this flow is for the owning `playtester` pass, including when a skill is run alone. play first, and write notes as observations, not a verdict. capture the required artifact. then evaluate from the notes and that artifact together. do not treat the live play as the thing you evaluate once the artifact exists. `playtester` may write a test plan for the installed driver, or a small analysis or control script, so one subagent run can finish the test. prefer a plan for the one installed driver over a new driver script.

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-evalp-feel-fun`, and the logic playtest stage of `/gdp5-evalp-logic` need both testing notes and video on windowed runs. `/gdp5-playtest-performance` needs no video: testing notes plus an in-engine timing log, captured on the same run.

1. play first on the control chain that applies, and write notes as observations, not a verdict. record video only for the playtests that need it on windowed runs.
2. then evaluate from the notes and the required artifact together (notes + video, or notes + timing log for perf). rewatch or reread as needed. if both a driver run and a real-time-control run exist, both must pass. a fail on either is a fail. for feature, system, feel-fun, and logic, that means both videos with their notes. for perf, that means the one windowed notes-plus-log run.
3. then the eval-and-fix loop if needed. the owning `playtester` edits fixes in the same run.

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

when the run ends, including a fail, cannot playtest, or unfixable exit, the debug editor add-on deletes the job file and the result file. delete every other path still on that run-cleanup list, then delete empty leftover folders those paths left behind, then clear the list. leave no leftovers from the run. this is not a trash-clean isolate set, and it does not wait for confirm-delete on files the run itself created to test. keep notes that already live in the verdict or report. for a shared set, run cleanup after the set's verdicts. main schedules cleanup at end of run. every playtest-included flow still owns cleanup.

missing notes, or a missing video on a playtest that needs one, or a missing timing log for perf, is a named fail, not cannot playtest, unless they also could not play. no artifact means the play pass is incomplete; do not pass. inconclusive is not a pass.

do not fill gaps in a video, log, or notes with assumptions. if the checkable end state (or the perf signal) is not actually visible, audible, or present in the required artifact, that criterion fails. a short, cropped, or incomplete artifact that does not complete the drive path is not enough: replay or recapture only if the play or artifact missed info or was not enough, then fail if still insufficient. partial or unclear evidence is not a pass. do not soften "close enough."


## eval set

when `/gdp6-evalp-light`, `/gdp6-evalp-medium`, or `/gdp6-evalp-full` runs the eval set, spawn one Task subagent for the whole eval set in that eval-and-fix round, not one per eval. that subagent runs the evals in order: inventory and system, then the feel-fun desk review when feel-fun is on, then the code-logic eval, then eval performance, then code eval. on light and medium, inventory and system stay one first-scan batch inside that subagent. on full, inventory still runs before system inside that same subagent.

the owning eval subagent fixes named issues in the same run. after a fix, it rechecks the whole eval set, not only the eval that failed. after that subagent finishes, spawn a new Task subagent for the same whole eval set. the set loop ends on a direct pass with no fix. a direct pass means the first check of the whole set passed and nothing was fixed. the set passes only when every eval in the set passes. do not spawn a playtester for the eval set.

auto evalp and rules eval stay their own later steps, each with its own owning subagent loop. ultimate's own inventory, systems, map updates, and non-play eval parts stay one by one. ultimate's nested `/gdp6-evalp-full` follows this full grouping.

## shared play

when the shared playtest set runs (`/gdp6-evalp-medium`, and the playtest set inside `/gdp6-evalp-full` or ultimate's full test):

before the shared play, medium and full already ran the eval set as one owning Task subagent. those stages include the code-logic eval in `/gdp5-evalp-logic`, and the desk review in `/gdp5-evalp-feel-fun` when feel-fun is in the set.

1. the owning `playtester` plays once on the control path that caller allows (headless only for medium; full chain for full and above on the skills in the set). use the one installed debug driver with a plan for this shared play when the driver loop runs, and delete that plan after this test. shortcut middle steps that are not under test, and record those shortcuts in the notes. also run real-time control when that loop is allowed and available; if unavailable, say so.
2. from that same play path, capture the required artifacts: video for feature, system, feel-fun, and logic on windowed runs; an in-engine timing log for perf when perf is in the set (no video for perf). notes are observations, not a verdict.
3. medium judges every criterion in the set in one eval pass, from the shared notes and the required artifact. full is still one set and one run. for an evidence-based eval, record all evidence for the set, then full evals each criterion one by one from that recorded evidence. once that artifact exists, do not judge an evidence-based eval from the live play. for a playtesting-based eval, full stays in the same playtest gameplay and evals each criterion one by one. full uses this order: feature, system, feel-fun when on, visual, perf, then logic.
4. if both a driver run and a real-time-control run exist, both must pass for that criterion (both videos+notes, or the notes+log for perf).
5. replay or recapture only if the play, video, or timing log missed info or was not enough. if the artifact is still insufficient after that, fail.
6. if the set fails, the same `playtester` edits fixes and re-evals until it judges the set done. then spawn a new `playtester` for the same set. the set loop ends on a direct pass with no fix.
7. run cleanup when the set ends.

when the set includes feel-fun, if that shared play is not enough to judge the feel-fun lenses for the scope, `/gdp5-evalp-feel-fun` may play more in the scope and recapture before its verdict; feature, system, perf, and logic may still eval from the original shared evidence. recapture the shared play for `/gdp5-evalp-logic` only if the play or video missed info or was not enough to judge the logic checks; if still insufficient, fail. a recapture for missing evidence is the same round, not a new loop.

the evidence rules above still apply. a missing required artifact or missing notes is a named fail, not cannot playtest, unless they also could not play.

## caps

eval and playtest skills, in every calling situation, have no default cap. honor a cap only if the user declared one on that call, or the outer caller that owns a declared cap. still exit on unfixable or cannot playtest. "tried three times" is not unfixable. unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall.

the owner of the outer loop (the skill when run alone, `/game-dev-mode` for the outer hook, `/gdp6-evalp-light` or `/gdp6-evalp-medium` for its set, `/gdp6-evalp-full` for its sections, `/gdp6-evalp-ultimate` for its sections) keeps spawning eval-and-fix subagents until a direct pass, unfixable, cannot playtest, or a declared cap. on the outer `/game-dev-mode` thread, finish the outer wrap-up on those exits, or after a completed pass, including after minimal, which has no post-task playtest. leave the game working. if this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook; return to it at the next step.

## cannot playtest

cannot playtest is an exit gate in a playtest stage only. no playable surface can be launched or observed, so you cannot judge. the check is not a pass. do not loop it as a feature, systems, feel, logic, or perf fail.

a missing drive path is not cannot playtest. unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. if a playtest is possible, do it. a skip, missing notes, missing video, missing timing log, missing drive path, incomplete map, or consistency fail is not cannot playtest. a skip or missing notes is not an exit.

if this attempt broke a game that used to play at the checkpoint, restore first from [edit checkpoint](edit-checkpoint.md). cannot playtest is not the exit after a successful restore. a mutating fix in an eval-and-fix loop that changes the game takes one snapshot at the start of that attempt, per that doc. if the game was never playable, cannot playtest is still the exit; do not invent a rollback.

rules eval is the containing flow's last wrap-up for rules alignment. code eval runs in the eval set before playtests and before auto evalp. so in `/game-dev-mode` hooks and in `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate`, any early exit that still finishes that containing flow still runs `/gdp5-evalp-auto` if it has not run, then `/gdp5-eval-rules` if it has not run, before cleanup, as that gdp6 skill states. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. after that exit, run each remaining wrap-up as an eval-and-fix loop until a direct pass, unfixable, or a declared cap. then cleanup. then go on with that earlier outcome. that is not a full pass. after cannot playtest, ultimate skips later distinct playtest stages, still runs auto evalp and rules eval when those have not run, and does not start nested full. after unfixable or a declared cap, ultimate goes to the next step, then nested full when that step still applies. ultimate does not run code eval and rules eval again after that nested full. a lone playtest or eval skill that does not include those wrap-ups stays as it is. a lone `/gdp5-eval-code` call does not run rules eval.

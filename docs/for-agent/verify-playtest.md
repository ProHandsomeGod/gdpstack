# verify playtest

`verify-<game>` is the skill generated for this game, and it holds the feature map. the feature map stays under that skill folder. map-use rules live in the matching feature skill. storing shape is in [map storage](map-storage.md).

this is the bind, the same way pstack's `verify-<app>` binds to a software project.

```mermaid
flowchart TD
  A["verify-game starts (for playtest)"] --> B{what kind of test is this?}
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
  H -->|feature, system, feel-fun, or logic| V[play: notes and video]
  H -->|perf| L[play: notes and timing log]
  V --> J[eval from the notes and the artifact]
  L --> J
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed. do not wait for a human to play.

## playtest busy gate and roles

main owns scheduling (see [coordinator](coordinator.md)). the calling skill runs the author play pass and scan evals; `playtester` is the fresh play verdict. reviewers return verdicts only; they do not edit. any editing agent is a single-threaded worker. fixes spawn `worker`. scan-only evals and playtest reviewers may run in parallel. ultimate's playtest-edit order still applies: feature, then system, then feel-fun when on, then logic, then perf, then `/gdp6-evalp-full`. within a stage, parallel is ok. do not skip ahead in that edit order.

before driving the game, a playtest subagent must check `.cursor/gdpstack/playtest-busy.md`. if that file exists, wait, then check again. if it does not exist, write it, drive the game, then delete it when that play finishes, including on fail or cannot playtest. prep work (reading maps, writing a plan, creating a per-test driver) may run in parallel before the marker is taken. only the live game-driving window is gated. do not invent an MCP API. do not rely on agents polling each other with no shared state.

## playtester

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-feel-fun`, `/gdp5-playtest-perf`, the logic playtest stage of `/gdp5-evalp-logic`, and therefore `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and `/gdp6-evalp-ultimate` (via those skills), and the `/game-dev-mode` playtest set when that hook runs, use `playtester` after the author play. spawn `Task` with `subagent_type: "playtester"`. this agent is not a user-facing command.

pass the test plan, launch and controls from `verify-<game>`, and the blast radius or full map. do not pass the author's verdict. when you can pick a model, use a different model family from the author. the agent's rules are in `agents/playtester.md`.

when feel-fun is in scope, also pass the scope, the game-type N/A list, and the oracle and lens catalog from `/gdp5-playtest-feel-fun` in the brief.

when a playtest skill is run alone, it does its own author play plus one `playtester` for that one criterion. fixes spawn `worker`. when the shared playtest set runs (`/game-dev-mode` at medium, `/gdp6-evalp-medium`, and the simultaneous playtest group inside `/gdp6-evalp-full` or ultimate's full test), spawn one `playtester` for the whole set, not one per criterion. the set is `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic`, plus `/gdp5-playtest-feel-fun` only when the feel-fun setting is true; follow [settings](settings.md). `/gdp5-evalp-logic` still runs its code-logic eval on the scope, then evals the logic playtest from the shared play. if a skill is running inside a shared set and shared evidence was already captured for this round, eval from that evidence; do not replay, and do not spawn another `playtester`. the `/game-dev-mode` hook follows [settings](settings.md): light has no post-task playtest; medium uses this set on the blast radius; full and ultimate call those skills.

both the author verdict and the `playtester` verdict must pass. only both verdicts together are a pass, per criterion. if the author already cannot playtest, do not spawn `playtester`. return that exit. if the author returns a named fail, still spawn `playtester`. fixes spawn `worker` on the calling skill; playtester never patches and retries on its own. playtester must not pass because the author passed.

## play, take evidence, then eval

this flow is for both the author play pass and the `playtester` pass, independently, including when a skill is run alone. play first, and write notes as observations, not a verdict. capture the required artifact. then evaluate from the notes and that artifact together. do not treat the live play as the thing you evaluate once the artifact exists. playtester writes its own notes, captures its own artifact, then evals from those.

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-feel-fun`, and the logic playtest stage of `/gdp5-evalp-logic` need both testing notes and video. `/gdp5-playtest-perf` needs no video: testing notes plus an in-engine timing log, captured on the same run. do not invent a logger API. the log is the instrument for frame time, hitch length, and load spikes. the notes say what was going on when a hitch or spike showed up. perf needs a real renderer and real time, not bullet-time. headless is not proof. do not invent an fps cap. fail on unplayable hitches or sustained drops, or against a declared project budget.

1. play first, and write notes as observations, not a verdict. record video only for the playtests that need it.
    - if the host or the official adapter already offers direct control to play the game, use that instead of writing a driver file. do not invent an MCP API. if direct control is not available, create a per-test driver for this test only, and delete it after the test. do not reuse a leftover driver across tests. also play with real-time character control if an MCP or the game engine actually allows it. if real-time control is unavailable, per-test-driver-only is enough; say that real-time control was unavailable.

2. then evaluate from the notes and the required artifact together (notes + video, or notes + timing log for perf). rewatch or reread as needed. if both a driver run and a real-time-control run exist, both must pass. a fail on either is a fail. for feature, system, feel-fun, and logic, that means both videos with their notes. for perf, that means both notes-plus-log runs.

3. then the existing playtest -> eval loop if needed. playtester never patches.

do not leave disposable playtest artifacts under `.cursor/` after the run. append each disposable path (images, test scripts, per-test drivers, playtest recordings, timing logs) to `.cursor/gdpstack/trash-holding/run-cleanup.md` when you create it. store those files outside `.cursor/` when practical, or under `trash-holding/` only for the duration of the run. do not commit them.

when the run ends, including a fail, cannot playtest, or unfixable exit, delete every path on that run-cleanup list, then clear the list. this is not a trash-clean isolate set, and it does not wait for confirm-delete on files the run itself created to test. keep notes that already live in the verdict or report. for a shared set, run cleanup after the set's verdicts. if the user requested an artifact as evidence, keep that path and remove it from the cleanup list before clearing.

missing notes, or a missing video on a playtest that needs one, or a missing timing log for perf, is a named fail, not cannot playtest, unless they also could not play. no artifact means the play pass is incomplete; do not pass. inconclusive is not a pass.

do not fill gaps in a video, log, or notes with assumptions. if the checkable end state (or the perf signal) is not actually visible, audible, or present in the required artifact, that criterion fails. a short, cropped, or incomplete artifact that does not complete the drive path is not enough: replay or recapture only if the play or artifact missed info or was not enough, then fail if still insufficient. partial or unclear evidence is not a pass. do not soften "close enough."

## shared play

when the shared playtest set runs (`/game-dev-mode` at medium, `/gdp6-evalp-medium`, and the simultaneous playtest group inside `/gdp6-evalp-full` or ultimate's full test):

1. play once (direct control when the host or adapter already offers it; otherwise a fresh per-test driver deleted after this test; also real-time control if an MCP or the engine actually allows it; if unavailable, driver-or-direct-only and say so).
2. from that same play, capture the required artifacts: video for feature, system, feel-fun, and logic; an in-engine timing log for perf (no video for perf). notes are observations, not a verdict.
3. then each criterion is evaluated from those shared notes and the required artifact. do not treat the live play as the thing you evaluate once the artifact exists.
4. the one `playtester` for the set also plays once (direct control or a fresh per-test driver, plus real-time if available) and returns a verdict per criterion. if both a driver-or-direct run and a real-time-control run exist, both must pass for that criterion (both videos+notes, or both notes+log for perf).
5. replay or recapture only if the play, video, or timing log missed info or was not enough. if the artifact is still insufficient after that, fail.

when the set includes feel-fun, if that shared play is not enough to judge the feel-fun lenses for the scope, `/gdp5-playtest-feel-fun` may play more in the scope and recapture before its verdict; feature, system, perf, and logic may still eval from the original shared evidence. recapture the shared play for `/gdp5-evalp-logic` only if the play or video missed info or was not enough to judge the logic checks; if still insufficient, fail. a recapture for missing evidence is the same round, not a new loop.

the evidence rules above still apply. a missing required artifact or missing notes is a named fail, not cannot playtest, unless they also could not play.

## caps

eval and playtest skills, in every calling situation, have no default cap. honor a cap only if the user declared one on that call, or the outer caller that owns a declared cap. still exit on unfixable or cannot playtest. "tried three times" is not unfixable. unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall.

the owner of the loop (the skill when run alone, `/game-dev-mode` for the outer hook, `/gdp6-evalp-medium` for its set, `/gdp6-evalp-full` for its sections, `/gdp6-evalp-ultimate` for its sections) loops until pass, unfixable, cannot playtest, or a declared cap. on the outer `/game-dev-mode` thread, finish the outer wrap-up on those exits, or after a completed pass, including after light, which has no post-task playtest. leave the game working. if this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook; return to it at the next step. scan-only evals and playtest reviewers may run in parallel. before driving the game, follow the `playtest-busy.md` gate above.

## cannot playtest

cannot playtest is an exit gate in a playtest stage only. no playable surface can be launched or observed, so you cannot judge. the check is not a pass. do not loop it as a feature, systems, feel, logic, or perf fail.

a missing drive path is not cannot playtest. unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. if a playtest is possible, do it. a skip, missing notes, missing video, missing timing log, missing drive path, incomplete map, or consistency fail is not cannot playtest. a skip or missing notes is not an exit.

if this attempt broke a game that used to play at the checkpoint, restore first from [edit checkpoint](edit-checkpoint.md). cannot playtest is not the exit after a successful restore. a mutating fix in an eval or edit loop that changes the game, including a worker fix of named issues, takes one snapshot at the start of that attempt, per that doc. if the game was never playable, cannot playtest is still the exit; do not invent a rollback.

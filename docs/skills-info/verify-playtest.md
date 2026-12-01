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
  F -->|ready| G{agent know how to play the game?}
  G -->|no| I[figure out how to play]
  I -->|figured out| H{feature, system, feel-fun, or perf?}
  I -->|can't| X
  G -->|yes| H
  H -->|feature, system, or feel-fun| V[play: notes and video]
  H -->|perf| L[play: notes and timing log]
  V --> J[eval from the notes and the artifact]
  L --> J
```

if the agent does not know how to play, it figures it out. if it cannot, fail closed. do not wait for a human to play.

## playtester

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-feel-fun`, `/gdp5-playtest-perf`, and therefore `/gdp5-playtest-eval-full` and `/gdp6-eval-edit-ultimate` (via those skills), each do one author play pass, then spawn `Task` with `subagent_type: "playtester"`. this agent is not a user-facing command.

pass the test plan, launch and controls from `verify-<game>`. when you can pick a model, use a different model family from the author. the agent's rules are in `agents/playtester.md`.

both the author verdict and the `playtester` verdict must pass. if the author already cannot playtest, do not spawn `playtester`. return that exit.

## play, take evidence, then eval

this flow is for both the author play pass and the `playtester` pass, independently. playtester plays, writes its own notes, captures the required artifact, then evals from those.

`/gdp5-playtest-feature`, `/gdp5-playtest-system`, and `/gdp5-playtest-feel-fun` need both testing notes and video. `/gdp5-playtest-perf` needs no video. evidence is testing notes plus an in-engine timing log.

1. play first, and write notes as observations, not a verdict. record video only for the playtests that need it.
    - always play with a driver script the engine already supports. also play with real-time character control if an MCP or the game engine actually allows it.

2. then evaluate from the notes and the required artifact together (notes + video, or notes + timing log for perf). rewatch or reread as needed.

3. then the existing playtest -> eval loop if needed. playtester never patches.

store videos, notes, and timing logs in a temporary project location such as `.cursor/gdpstack/playtest-recordings/` (or an equivalent already used if one exists).

delete each video and each timing log after the verdict, unless the user requested them as evidence.

## cannot playtest

cannot playtest is an exit gate in a playtest stage only. no playable surface can be launched or observed, so you cannot judge. the check is not a pass. do not loop it as a feature, systems, feel, or perf fail.

a missing drive path is not cannot playtest. unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. if a playtest is possible, do it. a skip, missing notes, missing drive path, incomplete map, or consistency fail is not cannot playtest. a skip or missing notes is not an exit.

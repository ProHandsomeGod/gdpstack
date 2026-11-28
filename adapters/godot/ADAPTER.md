# Godot adapter

Official gd-pstack adapter for Godot.

## Identity

- `id`: `godot`
- Display name: Godot

## Detect

- Marker: `project.godot` at the project root (or the Godot project folder that is open)
- Version: read the engine version from `project.godot` the way that Godot version's project file documents, often `config/features`. If you cannot read it, version is unknown.
- If more than one `project.godot` is found and you cannot tell which project is open, stop and ask.

## Bounds

- Supported: Godot 4.7 / 4.7.2-stable
- Docs: https://docs.godotengine.org/en/4.7/ (there is no separate 4.7.2 docs tree)
- If the project is outside these versions: warn, and do not claim version-bounded behavior. The core rule may still be written.
- Do not invent engine APIs past what that version documents.

## Composition

- `inventory_objects`: nodes, scenes, and scripts
- `place_and_tune_document`: scene
- `reusable_instance`: instance

## Surfaces

### logic

- Supported: yes
- Launch: the editor binary with `--headless --path`, and optionally `--scene` or `--script`. A `--script` must extend `SceneTree` or `MainLoop`.
- Stop with `SceneTree.quit`, or `--quit` / `--quit-after` (iterations, not physics ticks). Do not use `OS.quit()`.
- Valid evidence: logs, exit codes, assertions, telemetry
- Not valid: pixels or screenshots. Headless disables all rendering; RenderingServer methods return dummy values, and there are no pixels.

### packed_smoke

- Supported: yes
- Launch: export with the editor binary (`--export-release` or `--export-debug`), then run the exported executable with all-template flags only.
- Do not pass `--path`, `--scene`, or `--script` to a stock release template.
- Valid evidence: a clean exit plus log
- Not valid: editor-only flags on a stock release build

### visual

- Supported: yes, only with a real display and renderer
- Launch: a non-headless editor or a debug build
- Valid evidence: a viewport PNG from `Viewport.get_texture` after `await RenderingServer.frame_post_draw`. Compare tolerantly; physics and rendering are not deterministic, so a zero pixel diff is not required.
- Not valid: headless screenshots, or `--write-movie` as gameplay evidence unless this repo has already proven it

### player_eval

- Supported: yes
- Launch: a non-headless or packed playable surface
- Valid evidence: the playtest plus notes
- The project rule owns the two-stage feel and fun eval. Evidence is the playtest plus notes. Neither stage may skip this, and neither may pass with no evidence. There is no fixed rubric yet. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests. Only both verdicts together are a pass. If either fails, fix the named issues — one juice pass in that round if fun is weak (make it a lot more fun) — then both stages run again, up to three rounds, with a fresh Stage 2 verifier each round. Missing evidence is a proof fail, not a feel loop. A missing drive path is not a proof fail by itself; unattended loops stay off.

## Driver

- Supported: yes, in-process only
- Mechanism: `Input.parse_input_event` and `Viewport.push_input`
- Do not use DAP or remote-debug as a scene-tree bus
- Do not use OS-level input injection
- Do not use `Input.action_press` if the game needs `_input()`
- Templates: `adapters/godot/driver/TEMPLATE.md`
- Enable the driver in a verify or debug export preset, not in the player release

## Pitfalls

- Headless is not visual proof. It disables all rendering, and RenderingServer methods return dummy values.
- Stock packed release has no `--scene` or `--script`.
- Feel and fun are judgments from the playtest, not auto-passes from logs, compile, or unit tests. The agent may not skip the playtest, and may not pass with no evidence. Only both verdicts together are a pass.
- Physics is not officially deterministic, even with a fixed timestep and a seeded RNG.
- Do not teach these as supported unless this repo has already proven them: headless screenshots, `--write-movie` as gameplay evidence, GUT or GdUnit as built-in, `--test` as a project runner, physics replay.

## Skill defaults

### Launch

Use the exact editor or export commands for this project, and say how to tell the instance is ready. Include teardown. Pick the surface that matches the work: logic (headless editor), packed smoke (exported binary), or visual (non-headless editor or debug build).

### Doctor

One read-only check: is this instance worth driving? Process up, Godot version as expected, project path, log, display name, and any feature flags the interview found.

### Drive

Use the in-process driver for this repo. Inspect and input are in-process only.

### Evidence

Capture only what is valid for the surface you launched. Write the files to a named location. Cleanup must not delete them. For playtest, evidence is the playtest plus notes.

### Cleanup

Tear down instances this run started. Never kill by process name; kill what you started. Evidence survives.

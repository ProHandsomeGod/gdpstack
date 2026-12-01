# Godot adapter

Official gdpstack adapter for Godot.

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
- The project inventory at `.cursor/gdpstack/inventory.md` lists every reusable object: nodes and scenes. A large inventory splits under `.cursor/gdpstack/inventory/` and is entered through that file.
- A distinct feature is a system from the first write. Prefer a shared script, component, or resource that every user instances or references. Per-user differences are data on that system (a resource or exported properties), not a copied script. Do not put dodge, walk, attack, buffs, or death only on one object's script.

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
- The project rule calls only `/gdp5-playtest-eval-full` after a task, on the blast radius. Follow that skill for the eval. In this engine, autoloads, input, the player, save paths, and scene changes are shared primitives that expand a blast-radius `/gdp5-playtest-eval-full` and `/gdp5-playtest-feature` to the full map. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. The feature check is a playtest pass or fail. Feel and fun have no fixed rubric yet; they are judgments, not auto-passes from logs, compile, or unit tests. Cannot playtest is an exit gate in a playtest stage, not a feature or feel loop. If the agent does not know how to play, figure it out; if you cannot, fail closed. Do not wait for a human to play. A missing drive path is not cannot playtest; unattended loops stay off. If a playtest is possible, do it. For real-time playtests, `Engine.time_scale` may be used as debug bullet-time when the agent cannot complete a checkable action at normal speed; restore it to `1` before cleanup finishes, and do not ship it in the player release. Feel and fun still need a real-time sample, or those judgments are not a pass. If a gate is not a pass, do not stop `/poteto-mode`. Return to the already-running pstack playbook when this flow says to, and make sure the game still works. That return is not a pass. Before release, run `/gdp6-eval-edit-ultimate`, which evals and revamps inventory and systems, updates the maps, then calls `/gdp5-playtest-feature` on the full map, `/gdp5-playtest-system` on all observable systems, `/gdp5-playtest-feel-fun` (with `/gdp4-more-fun` on fail), then `/gdp5-playtest-eval-full` as a full-map full test covering every gdp5 eval and playtest.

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
- The feature check is a playtest pass or fail, not a compile or unit-test green. `/gdp5-playtest-feature` includes a blast-radius regression; autoloads, input, the player, save paths, and scene changes expand that set to the full map. Feel and fun are judgments from the playtest, not auto-passes from logs, compile, or unit tests. The agent may not skip the playtest, and may not pass with no evidence. Only `/gdp5-playtest-eval-full` with `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, `/gdp5-playtest-feature`, and `/gdp5-playtest-feel-fun` all passing is a full eval pass. `Engine.time_scale` may be used as debug bullet-time; restore it to `1` in cleanup, and do not ship it in the player release. Feel and fun still need a real-time sample.
- Physics is not officially deterministic, even with a fixed timestep and a seeded RNG.
- Do not teach these as supported unless this repo has already proven them: headless screenshots, `--write-movie` as gameplay evidence, GUT or GdUnit as built-in, `--test` as a project runner, physics replay.

## Skill defaults

### Launch

Use the exact editor or export commands for this project, and say how to tell the instance is ready. Include teardown. Pick the surface that matches the work: logic (headless editor), packed smoke (exported binary), or visual (non-headless editor or debug build).

### Doctor

One read-only check: is this instance worth driving? Process up, Godot version as expected, project path, log, display name, and any feature flags the interview found.

### Drive

Use the in-process driver for this repo. Inspect and input are in-process only. For real-time playtests, `Engine.time_scale` may be used as debug bullet-time when the agent cannot complete a checkable action at normal speed. Do not leave it set in the player release.

### Evidence

Capture only what is valid for the surface you launched. Write the files to a named location. Cleanup must not delete them. For playtest, evidence is the playtest plus notes.

### Cleanup

Tear down instances this run started. Never kill by process name; kill what you started. Evidence survives. If `Engine.time_scale` was changed, restore it to `1` before cleanup finishes, and do not leave the game slowed down.

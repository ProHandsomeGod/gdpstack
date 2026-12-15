# Godot adapter

Official gdpstack adapter for Godot.

## identity

- `id`: `godot`
- Display name: Godot

## detect

- Marker: `project.godot` at the project root (or the Godot project folder that is open)
- Version: read the engine version from `project.godot` the way that Godot version's project file documents, often `config/features`. If you cannot read it, version is unknown.
- If more than one `project.godot` is found and you cannot tell which project is open, stop and ask.

## bounds

- Supported: Godot 4.7 / 4.7.2-stable
- Docs: https://docs.godotengine.org/en/4.7/ (there is no separate 4.7.2 docs tree)
- If the project is outside these versions, warn, and do not claim version-bounded behavior. The core rule may still be written.
- Do not invent engine APIs past what that version documents.

## composition

- `inventory_objects`: nodes, scenes, and scripts
- `place_and_tune_document`: scene
- `reusable_instance`: instance
- The project inventory at `.cursor/gdpstack/inventory/inventory.md` lists every reusable object: nodes and scenes. Layout is in `docs/for-agent/map-storage.md` (indexes in that folder, leaves in `leaves/`).
- A distinct feature is a system from the first write. Prefer a shared script, component, or resource that every user instances or references. Per-user differences are data on that system (a resource or exported properties), not a copied script. Do not put dodge, walk, attack, buffs, or death only on one object's script.

## surfaces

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
- Valid evidence: a viewport PNG from `Viewport.get_texture` after `await RenderingServer.frame_post_draw`. Compare tolerantly. Physics and rendering are not deterministic, so a zero pixel diff is not required.
- Not valid: headless screenshots, or headless `--write-movie`. Feature, system, feel-fun, and logic playtest video uses Godot Movie Maker or an equivalent real-renderer capture. Headless is not proof. Do not invent a recorder API. `/gdp5-playtest-perf` needs this surface (a real renderer, real time). It uses an in-engine timing log from counters or frame-time measurement the engine already provides, not video, and not `--write-movie` as perf evidence. Do not invent a logger API.

### player_eval

- Supported: yes
- Launch: a non-headless or packed playable surface
- Valid evidence: the playtest plus notes
- The project rule follows `.cursor/gdpstack/settings.md` and `docs/for-agent/settings.md` for the outer post-task hook. At minimal, no gdp6 eval or playtest hook; `/game-dev-mode` still runs the final task-and-rules check. At light, `/gdp6-evalp-light` on the blast radius; at medium, `/gdp6-evalp-medium`; at full, `/gdp6-evalp-full`; at ultimate, `/gdp6-evalp-ultimate`. From `/game-dev-mode`, light through ultimate are blast-radius scoped unless the user declared a scope. Feel-fun and `/gdp4-more-fun` are in a containing flow only when that setting is true. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, cannot playtest, caps, and `playtester`. In this engine, autoloads, input, the player, save paths, and scene changes expand a blast-radius main-thread playtest set and `/gdp5-playtest-feature` to the full map. You may not skip a check, and you may not pass with no evidence. The feature check is a playtest pass or fail. Feel and fun have no fixed rubric yet; they are judgments, not auto-passes from logs, compile, or unit tests. For real-time playtests, `Engine.time_scale` may be used as debug bullet-time when the agent cannot complete a checkable action at normal speed. Restore it to `1` before cleanup finishes, and do not ship it in the player release. Feel and fun still need a real-time sample, or those judgments are not a pass. Perf measurements must also be real-time, not bullet-time. Headless is not proof. Before release, run `/gdp6-evalp-ultimate`.

## driver

- Supported: yes, in-process only
- Mechanism: `Input.parse_input_event` and `Viewport.push_input`
- Keep one installed debug driver for the windowed path. Each test writes a plan for that driver, and deletes the plan after that test. If real-time control is also available, that is one extra run; both must pass. Reset the driver between tests. List disposable plan and script paths on `.cursor/gdpstack/trash-holding/run-cleanup.md`
- Do not use DAP or remote-debug as a scene-tree bus
- Do not use OS-level input injection
- Do not use `Input.action_press` if the game needs `_input()`
- Templates: `adapters/godot/driver/TEMPLATE.md`
- Editor add-on template: `adapters/godot/editor-addon/TEMPLATE.md`
- Enable the installed debug driver in a verify or debug export preset, not in the player release

## pitfalls

- Headless is not visual proof. It disables all rendering, and RenderingServer methods return dummy values.
- Stock packed release has no `--scene` or `--script`.
- The feature check is a playtest pass or fail, not a compile or unit-test green. `/gdp5-playtest-feature` includes a blast-radius regression. Autoloads, input, the player, save paths, and scene changes expand that set to the full map. Feel and fun are judgments from the playtest, not auto-passes from logs, compile, or unit tests. You may not skip the playtest, and may not pass with no evidence. Only `/gdp6-evalp-full` with every skill it includes passing is a full eval pass. Feel-fun is in that pass only when the feel-fun setting is true. `Engine.time_scale` may be used as debug bullet-time. Restore it to `1` in cleanup, and do not ship it in the player release. Feel and fun still need a real-time sample. Perf measurements must also be real-time. Headless is not proof.
- Physics is not officially deterministic, even with a fixed timestep and a seeded RNG.
- Do not teach these as supported unless this repo has already proven them: headless screenshots, headless `--write-movie`, GUT or GdUnit as built-in, `--test` as a project runner, physics replay. Feature, system, and feel-fun playtest video still needs a real renderer and a recorder the environment already has (Godot Movie Maker or an equivalent). Perf evidence is notes plus an in-engine timing log, not video, and not `--write-movie`.

## skill defaults

### launch

Use the exact editor or export commands for this project, and say how to tell the instance is ready. Include teardown. Use this launch only as the last option, when the status file is missing or old. Pick the surface that matches the work: logic (headless editor), packed smoke (exported binary), or visual (non-headless editor or debug build).

### doctor

One read-only check: is this instance worth driving? Read `.cursor/gdpstack/engine-jobs/status` as a file. If that status file is fresh, the engine is open. Also check the Godot version, project path, log, display name, and any feature flags the interview found. Follow the engine job files in `docs/for-agent/verify-playtest.md`.

### drive

Use the one installed in-process debug driver for the windowed path (`Input.parse_input_event` / `Viewport.push_input`), with a per-test plan, and delete that plan after the test. If real-time control is also available, that is one extra run; both must pass. Inspect and input are in-process only. For real-time playtests, `Engine.time_scale` may be used as debug bullet-time when the agent cannot complete a checkable action at normal speed. Do not leave it set in the player release. Feature, system, and feel-fun playtests use that drive path, Godot Movie Maker or an equivalent real-renderer capture, and real-time control only if an MCP or the engine actually provides it. Perf uses an in-engine timing log the engine already provides, not video, and not `--write-movie` as perf evidence. Headless is not proof. The evidence flow is in `docs/for-agent/verify-playtest.md`. Do not invent an MCP tool API, a recorder API, a logger API, or product behavior.

### evidence

Capture only what is valid for the surface you launched. Append disposable paths to `.cursor/gdpstack/trash-holding/run-cleanup.md`. Follow `docs/for-agent/verify-playtest.md`. For playtest, evidence is the notes plus the required artifact. Screenshots and video only with a real renderer, after `await RenderingServer.frame_post_draw` where that already applies. Perf does not use video.

### cleanup

Tear down instances this run started. Never kill by process name; kill what you started. Delete per-test plans, scripts, and other disposables on `run-cleanup.md`, then clear that list. Keep the installed debug driver. Keep only artifacts the user requested as evidence. If `Engine.time_scale` was changed, restore it to `1` before cleanup finishes, and do not leave the game slowed down.

The playtest driver plays and captures evidence. The driver is not the rule. Judge expected behavior from the assigned task, the feature and system maps, and project rules, not from a string hardcoded in the driver.

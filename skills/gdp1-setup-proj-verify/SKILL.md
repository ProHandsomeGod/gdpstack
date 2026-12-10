---
name: gdp1-setup-proj-verify
description: "Generate a project-local game verification skill that must be proved once before handoff. Use for /gdp1-setup-proj-verify, or when a game project has no verify-<game> control surface."
disable-model-invocation: true
---

# create a game verification skill

This skill generates a project-local verification skill at `.cursor/skills/verify-<game>/` in the game repo. You write it for the next agent, not for a human: it will be read cold, mid-task.

This is not a pstack playbook fork. Formal verification, shipping, and independent review stay pstack's.

Run this in the game project, not in the gdpstack plugin folder. If `.cursor/rules/gdpstack.mdc` is missing, tell the user to run `/gdp1-setup` first, then stop unless they ask you to run setup now.

## detect again

Use the same official-adapter list as setup. In this version:

- **Godot.** Marker file: `project.godot`. Follow the Godot official adapter in the "if this is Godot" section below. Bounds are Godot 4.7 / 4.7.2-stable. Do not invent engine APIs past what that version documents.

If detect disagrees with what setup wrote, say so and follow current detect. You may keep the composition vocabulary already in the project rule unless the interview updates it.

If no official adapter matches, this is an unknown engine. Bind from what you can observe in the project, and only ask what you cannot observe. That is enough for the skill to exist. Automated drive stays off until there is a documented inspect/input path.

## 1. interview

Always learn the game name and a feature map. Prefer the codebase, and only ask what you cannot observe.

Choose `<game>` as a short kebab-case slug from the project's display name or folder name. Do not collide with an unrelated existing skill name.

If the project does not open or build as-is, fix that first (or report it precisely) before generating.

### if an official adapter matched

Take surfaces, driver, pitfalls, and skill defaults from that adapter. Observe which of those surfaces this game actually uses, the feature map, and launch paths. Ask only what you cannot observe.

### if no official adapter matched

Observe the repo for:

- How to launch each surface this game has: logic or headless, packed or exported playable, visual, and player eval
- What a passing log or exit looks like, if they have one
- Whether there is a documented inspect/input path. If you cannot find a documented mechanism, the driver is not supported. Do not invent one. Do not block generating the skill on that question.
- What evidence can be captured on each surface
- Composition vocabulary, if setup did not already record it

Only ask what you cannot observe.

## 2. generate the skill, and document the installed debug driver

Write `.cursor/skills/verify-<game>/SKILL.md` with YAML frontmatter (`name: verify-<game>` and a description that names the game and when to use it). Without frontmatter the skill never registers. Include these sections, each grounded in what you observed and in what you had to ask (no placeholders left):

- **Launch.** The exact commands for this project, and how to tell the instance is ready. Include teardown. Use this launch only as the last option, when the status file is missing or old. Follow the engine job files in `docs/for-agent/verify-playtest.md`.
- **Doctor.** One read-only check that answers whether this instance is worth driving. Read `.cursor/gdpstack/engine-jobs/status` as a file. If that status file is fresh, the engine is open. Also check the expected engine version if known, project path, log, display name, and any feature flags the interview found. Request doctor with the job file.
- **Drive.** The inspect/input recipe for this repo, or a clear statement that automated drive is not supported. Document one installed debug driver for the windowed path when a documented inspect/input path exists, plus where the per-test plan for that driver goes. Do not invent an MCP API. If real-time control is also available, document that as an extra run; both must pass. Do not create a new driver script per test. If the game is real-time and a documented bullet-time or time-scale path exists, document how to use it for playtests. Do not invent one. The driver must not ship in the player release.
- **Evidence.** What to capture for each surface, and where it goes. Append disposable paths to `.cursor/gdpstack/trash-holding/run-cleanup.md`. Follow `docs/for-agent/verify-playtest.md`. For playtest, evidence is the notes plus the required artifact.
- **Cleanup.** How to tear down instances this run started. Never kill by process name; kill what you started. Cleanup must delete per-test plans, scripts, and other disposables from that test listed on `run-cleanup.md`, then clear that list. Keep the installed debug driver. If the user requested an artifact as evidence, keep that path. If bullet-time was used, restore normal time before cleanup finishes, and do not leave the game slowed down.
- **Helpers.** Any script the skill ships is executable, and its invocation is shown in the skill body. Prefer one installed debug driver plus a short-lived per-test plan, not a new driver script per test.
- **Engine job files.** Document `.cursor/gdpstack/engine-jobs/status`, `.cursor/gdpstack/engine-jobs/job`, and `.cursor/gdpstack/engine-jobs/result`, the status refresh interval, and the verbs doctor, drive, `drive suite`, cleanup, composition pin, packed export, checkpoint, and restore.

Also write a feature map under `.cursor/skills/verify-<game>/` (an index plus one file per seeded feature, with those feature files in `leaves/` inside that folder). Create `leaves/` if needed. Each feature file should say, from the player's point of view, what it is, how to reach it, how to drive it, and what observable end state proves it. If a type tree already exists, do not wipe it. Do not split or merge here, and do not migrate an old flat layout here; `/gdp3-update-feature-map` owns migration. Do not move the feature map to `.cursor/gdpstack/feature-map/`.

Add one debug-only installed driver when the adapter or the interview supplies a documented inspect/input path. Enable it in a verify or debug configuration, not in the player release. Each test writes a plan for that driver, and deletes the plan after that test. Do not create a new driver script per test.

Install the debug editor add-on from the adapter template at `adapters/godot/editor-addon/TEMPLATE.md` when the Godot adapter matched. If no official adapter matched, write a debug editor add-on that this engine can host, using only a mechanism that engine documents. Do not invent an engine API. The add-on follows the engine job files in `docs/for-agent/verify-playtest.md`.

Also reconcile `.cursor/gdpstack/systems-map/systems-map.md` and `.cursor/gdpstack/inventory/inventory.md`. If either home folder is missing `leaves/`, create an empty `leaves/` there. If either is missing at both the new home and the old location, write it using the same shape as `/gdp1-setup` (a new inventory or systems map starts as a single file at that root, never in `leaves/`). Walk the project carefully and add every distinct system and every reusable object that is not already listed, not a sample. Do not wipe an existing map or inventory. If a type tree already exists in `.cursor/gdpstack/inventory/` or `.cursor/gdpstack/systems-map/`, or if only the old root still sits beside the folder, reconcile through the existing files without wiping that shape. Do not split or merge here, and do not migrate an old root or an old flat layout here; `/gdp3-update-inventory` and `/gdp3-update-system-map` own migration to the type tree. Do not treat the feature map as the systems map, and do not treat the inventory as either map. The systems map must list every system in the project. The inventory must list every reusable object (in Godot: nodes and scenes).

## 3. fill the project rule

Once the skill exists, update `.cursor/rules/gdpstack.mdc` so every `verify-<game>` placeholder is the real skill name. Do not write user-level Cursor rules.

## 4. prove the generated skill before handing it over

Run its own instructions end to end once, as far as this project can go:

- Always: launch, doctor, capture what evidence this surface allows, clean up.
- If automated drive is supported: drive one mapped feature as well.
- After cleanup, confirm requested evidence still exists at the named location, and that per-test plans and other run disposables on `run-cleanup.md` were deleted. Confirm the installed debug driver is still present.

Fix what fails, and run cleanup after failed iterations too. An untested generated skill is a draft, not a deliverable. Player-eval-only proof does not enable unattended loops. Unattended loops stay off until a documented drive path has been proven once. Once that path exists, the calling skill and `playtester` may run the playtest and the feature, feel, fun, logic, and perf eval without a human.

## 5. hand off

Tell the user the skill path, whether the installed debug driver path and any real-time control path were documented and how to enable it, what you proved, and where any kept evidence is. Say that the systems map at `.cursor/gdpstack/systems-map/systems-map.md` must list every system, and that the inventory entered at `.cursor/gdpstack/inventory/inventory.md` must list every reusable object, including any added during this run. The feature map stays under `verify-<game>` and is entered through the index. Storing shape for all three maps is in `docs/2-map-storage.md`. Remind them that `/gdp2-view-system-map`, `/gdp2-view-inventory`, and `/gdp2-view-feature-map` read the current indexes, and that `/gdp3-update-system-map`, `/gdp3-update-inventory`, and `/gdp3-update-feature-map` refresh them. Remind them that `/game-dev-mode` is the outer playbook, that the project `.mdc` does not auto-run the outer hook, that `/game-dev-mode` follows `.cursor/gdpstack/settings.md` and `docs/for-agent/settings.md`, and that disposable paths go on `.cursor/gdpstack/trash-holding/run-cleanup.md`. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, and caps.

- A logic or assertion pass is not a player test.
- After the work, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-perf`, and `/gdp5-evalp-logic` together on the blast radius, and `/gdp5-evalp-feel-fun` only if that setting is true. There is no default cap. If the run cannot playtest in a playtest stage, or it ends without a full pass of that set, do not stop an active `/poteto-mode` inner loop; return that exit to the outer gdpstack flow, and leave the game working. That is not a verified task, and not a pass.
- Go on if feature playtest and system playtest passed, or cannot playtest in a playtest stage. If feel, fun, logic, or perf did not pass, go on as not a full pass only on unfixable or a declared cap. A full pass of that set also needs perf, logic, and feel-fun when that skill is in the set.
- Cannot playtest is an exit gate in a playtest stage. Follow `docs/for-agent/verify-playtest.md`. Do not stop an active `/poteto-mode` inner loop. Return that exit to the outer gdpstack flow, and make sure the game still works. An unproved feature is not a pass.
- The feature check is a playtest pass or fail, not a compile or unit-test green. Feel and fun are judgments, not checkable oracles. Two runs can disagree. Before release, run `/gdp6-evalp-ultimate`.
- Unattended loops stay off until a documented drive path has been proved once. Player-eval-only proof does not enable unattended loops.

## if this is Godot

Use this official adapter. It matches `adapters/godot/ADAPTER.md`.

**Interview the repo, not the user**, and only ask what you cannot observe:

- `project.godot`: Godot version expectation, `config/name`, main scene, autoloads, display and window settings, and any other project settings that affect launch
- Export presets: which presets exist, whether a debug or verify preset already exists, and which features they enable
- How the game starts, and any existing headless scripts, or verify scenes
- User-facing features from scenes, menus, and docs, enough to seed a feature map
- Reusable nodes and scenes, enough to reconcile the inventory

Choose `<game>` from `config/name` or the project directory.

**Launch.** Use the editor binary with `--headless --path`, and optionally `--scene` or `--script`. A `--script` must extend `SceneTree` or `MainLoop`. Export is a separate editor-binary step (`--export-release` / `--export-debug`). Packed smoke runs the exported binary with all-template flags only. Do not pass `--path`, `--scene`, or `--script` to a stock release template.

**Stop.** Use `SceneTree.quit`, or `--quit` / `--quit-after` (iterations, not physics ticks). Do not use `OS.quit()`.

**Inspect and input.** In-process only (`Input.parse_input_event` / `Viewport.push_input`). No DAP or remote-debug as a scene-tree bus. No OS input injection. Do not use `Input.action_press` if the game needs `_input()`. Follow `adapters/godot/driver/TEMPLATE.md` when you add the driver. Enable it in a verify or debug export preset, not in the player release. For real-time playtests, `Engine.time_scale` may be used as debug bullet-time when the agent cannot complete a checkable action at normal speed; restore it to `1` before cleanup finishes. Feel and fun still need a real-time sample, or those judgments are not a pass. Feature, system, and feel-fun playtests use a driver the engine already supports, Godot Movie Maker or an equivalent real-renderer capture, and real-time control only if an MCP or the engine actually provides it. Perf uses an in-engine timing log the engine already provides, not video, and not `--write-movie` as perf evidence. Headless is not proof. Screenshots and video only with a real renderer, after `await RenderingServer.frame_post_draw` where that already applies. Do not invent an MCP tool API, a recorder API, a logger API, or product behavior. The evidence flow is in `docs/for-agent/verify-playtest.md`.

**Capture.** Headless disables all rendering; RenderingServer methods return dummy values, and there are no pixels. `Viewport.get_texture` after `await RenderingServer.frame_post_draw` is only valid when a real renderer is present. Compare visual evidence tolerantly. Physics and rendering are not deterministic, so a zero pixel diff is not required.

**Do not specify until proven.** Do not teach these as supported methods unless this repo has already proven them: headless screenshots, headless `--write-movie`, GUT or GdUnit as built-in, `--test` as a project runner, physics replay. Feature, system, and feel-fun playtest video still needs a real renderer and a recorder the environment already has (Godot Movie Maker or an equivalent). Perf evidence is notes plus an in-engine timing log, not video, and not `--write-movie`.

Physics is not officially deterministic.

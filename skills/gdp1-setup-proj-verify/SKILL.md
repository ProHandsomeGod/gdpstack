---
name: gdp1-setup-proj-verify
description: "Generate a project-local game verification skill that must be proved once before handoff. Use for /gdp1-setup-proj-verify, or when a game project has no verify-<game> control surface."
disable-model-invocation: true
---

# Create a game verification skill

This skill generates a project-local verification skill at `.cursor/skills/verify-<game>/` in the game repo. You write it for the next agent, not for a human: it will be read cold, mid-task.

This is not a pstack playbook fork. Formal verification, shipping, and independent review stay pstack's.

Run this in the game project, not in the gdpstack plugin folder. If `.cursor/rules/gdpstack.mdc` is missing, tell the user to run `/gdp1-setup` first, then stop unless they ask you to run setup now.

## Detect again

Use the same official-adapter list as setup. In this version:

- **Godot** — marker file: `project.godot`. Follow the Godot official adapter in the "If this is Godot" section below. Bounds are Godot 4.7 / 4.7.2-stable. Do not invent engine APIs past what that version documents.

If detect disagrees with what setup wrote, say so and follow current detect. You may keep the composition vocabulary already in the project rule unless the interview updates it.

If no official adapter matches, this is an unknown engine. Bind from what you can observe in the project, and only ask what you cannot observe. That is enough for the skill to exist. Automated drive stays off until there is a documented inspect/input path.

## 1. Interview

Always learn the game name and a feature map. Prefer the codebase, and only ask what you cannot observe.

Choose `<game>` as a short kebab-case slug from the project's display name or folder name. Do not collide with an unrelated existing skill name.

If the project does not open or build as-is, fix that first (or report it precisely) before generating. A skill written against a broken base teaches wrong steps.

### If an official adapter matched

Take surfaces, driver, pitfalls, and skill defaults from that adapter. Observe which of those surfaces this game actually uses, the feature map, and launch paths. Ask only what you cannot observe.

### If no official adapter matched

Observe the repo for:

- How to launch each surface this game has: logic or headless, packed or exported playable, visual, and player eval
- What a passing log or exit looks like, if they have one
- Whether there is a documented inspect/input path. If you cannot find a documented mechanism, the driver is not supported. Do not invent one. Do not block generating the skill on that question.
- What evidence can be captured on each surface
- Composition vocabulary, if setup did not already record it

Only ask what you cannot observe.

## 2. Generate the skill, and a driver only when one is documented

Write `.cursor/skills/verify-<game>/SKILL.md` with YAML frontmatter (`name: verify-<game>` and a description that names the game and when to use it — without frontmatter the skill never registers) and these sections, each grounded in what you observed, and in what you had to ask (no placeholders left):

- **Launch:** the exact commands for this project, and how to tell the instance is ready. Include teardown.
- **Doctor:** one read-only check that answers whether this instance is worth driving — process up, expected engine version if known, project path, log, display name, and any feature flags the interview found.
- **Drive:** the inspect/input recipe for this repo, or a clear statement that automated drive is not supported. If the game is real-time and a documented bullet-time or time-scale path exists, document how to use it for playtests. Do not invent one. It must not ship in the player release.
- **Evidence:** what to capture for each surface, and where it goes. Cleanup must not delete it. For playtest, evidence is the playtest plus notes.
- **Cleanup:** how to tear down instances this run started. Never kill by process name; kill what you started. Evidence survives. If bullet-time was used, restore normal time before cleanup finishes, and do not leave the game slowed down.
- **Helpers:** any script the skill ships is executable, and its invocation is shown in the skill body.

Also write a feature map under `.cursor/skills/verify-<game>/` (an index plus one file per seeded feature). Each feature file should say, from the player's point of view, what it is, how to reach it, how to drive it, and what observable end state proves it. If a typed-subfolder tree already exists, do not wipe it. Do not split or merge here; `/gdp3-update-feature-map` owns that. Do not move the feature map to `.cursor/gdpstack/feature-map/`.

Add a debug-only driver only when the adapter or the interview supplies a documented inspect/input path. Enable it in a verify or debug configuration, not in the player release.

Also reconcile `.cursor/gdpstack/systems-map.md` and `.cursor/gdpstack/inventory.md`. If either is missing, write it using the same shape as `/gdp1-setup` (a new inventory or systems map starts as a single file). Walk the project carefully and add every distinct system and every reusable object that is not already listed, not a sample. Do not wipe an existing map or inventory. If the inventory is already split under `.cursor/gdpstack/inventory/`, or the systems map under `.cursor/gdpstack/systems-map/`, reconcile through the index and leaves without wiping that shape. Do not split or merge here; `/gdp3-update-inventory` and `/gdp3-update-system-map` own migration to the type tree, including a stale single file that needs a type split. Do not treat the feature map as the systems map, and do not treat the inventory as either map. The systems map must list every system in the project. The inventory must list every reusable object (in Godot: nodes and scenes).

## 3. Fill the project rule

Once the skill exists, update `.cursor/rules/gdpstack.mdc` so every `verify-<game>` placeholder is the real skill name. Do not write user-level Cursor rules.

## 4. Prove the generated skill before handing it over

Run its own instructions end to end once, as far as this project can go:

- Always: launch, doctor, capture what evidence this surface allows, clean up.
- If automated drive is supported: drive one mapped feature as well.
- After cleanup, confirm the evidence still exists at the named location.

Fix what fails, and run cleanup after failed iterations too. An untested generated skill is a draft, not a deliverable. Player-eval-only proof does not enable unattended loops. Unattended loops stay off until a documented drive path has been proven once. Once that path exists, the main agent and the fresh verifier may run the playtest and the feature, feel, and fun eval without a human.

## 5. Hand off

Tell the user the skill path, whether a driver was added and how to enable it, what you proved, where the evidence is, and that the systems map at `.cursor/gdpstack/systems-map.md` must list every system and the inventory entered at `.cursor/gdpstack/inventory.md` must list every reusable object, including any added during this run. A large inventory splits under `.cursor/gdpstack/inventory/` and is entered through that file. A large systems map splits under `.cursor/gdpstack/systems-map/` and is entered through `systems-map.md`. The feature map stays under `verify-<game>`; a large one uses typed subfolders and is entered through the index. Storing shape for all three maps is in `docs/2-map-storage.md`. Remind them that `/gdp2-view-system-map`, `/gdp2-view-inventory`, and `/gdp2-view-feature-map` read the current indexes, that `/gdp3-update-system-map`, `/gdp3-update-inventory`, and `/gdp3-update-feature-map` refresh them, and that the project rule calls only `/gdp5-playtest-eval-full` after a task, on the blast radius, and that skill is the source of the eval and playtest loop:

- A logic or assertion pass is not a player test.
- After the work, run only `/gdp5-playtest-eval-full` on the blast radius. Follow that skill for the gates. It evals inventory then systems, then playtests feature, system, and feel fun together. If the run cannot playtest in a playtest stage, do not stop `/poteto-mode`, return to the already-running pstack playbook, and leave the game working. That is not a verified task.
- Go on only if inventory eval, system eval, and feature eval and playtest all passed, or cannot playtest in a playtest stage. If `/gdp5-playtest-eval-full` hits its cap without a full eval pass, still return to the playbook and leave the game working. That is not a pass.
- Cannot playtest is an exit gate in a playtest stage: the eval is not a pass, and do not loop it as a feature or feel fail. If the agent does not know how to play, figure it out; if you cannot, fail closed. Do not wait for a human to play. Do not stop `/poteto-mode`. Return to the already-running pstack playbook, and make sure the game still works. A missing drive path is not cannot playtest. If a playtest is possible, do it. A skip or missing notes is not an exit. An unproved feature is not a pass.
- The feature check is a playtest pass or fail, not a compile or unit-test green. Feel and fun are judgments, not checkable oracles. Two runs can disagree. Before release, run `/gdp6-eval-edit-ultimate`, which evals and revamps inventory and systems, updates the maps, then calls `/gdp5-playtest-feature` on the full map, `/gdp5-playtest-system` on all observable systems, `/gdp5-playtest-feel-fun` (with `/gdp4-more-fun` on fail), then `/gdp5-playtest-eval-full` as a full-map full test covering every gdp5 eval and playtest.
- Unattended loops stay off until a documented drive path has been proved once. Player-eval-only proof does not enable unattended loops.

## If this is Godot

Use this official adapter. It matches `adapters/godot/ADAPTER.md`.

**Interview the repo, not the user**, and only ask what you cannot observe:

- `project.godot`: Godot version expectation, `config/name`, main scene, autoloads, display and window settings, and any other project settings that affect launch
- Export presets: which presets exist, whether a debug or verify preset already exists, and which features they enable
- How the game starts, and any existing harnesses, headless scripts, or verify scenes
- User-facing features from scenes, menus, and docs, enough to seed a feature map
- Reusable nodes and scenes, enough to reconcile the inventory

Choose `<game>` from `config/name` or the project directory.

**Launch.** Use the editor binary with `--headless --path`, and optionally `--scene` or `--script`. A `--script` must extend `SceneTree` or `MainLoop`. Export is a separate editor-binary step (`--export-release` / `--export-debug`). Packed smoke runs the exported binary with all-template flags only — do not pass `--path`, `--scene`, or `--script` to a stock release template.

**Stop.** Use `SceneTree.quit`, or `--quit` / `--quit-after` (iterations, not physics ticks). Do not use `OS.quit()`.

**Inspect and input.** In-process only (`Input.parse_input_event` / `Viewport.push_input`). No DAP or remote-debug as a scene-tree bus. No OS input injection. Do not use `Input.action_press` if the game needs `_input()`. Follow `adapters/godot/driver/TEMPLATE.md` when you add the driver. Enable it in a verify or debug export preset, not in the player release. For real-time playtests, `Engine.time_scale` may be used as debug bullet-time when the agent cannot complete a checkable action at normal speed; restore it to `1` before cleanup finishes. Feel and fun still need a real-time sample, or those judgments are not a pass.

**Capture.** Headless disables all rendering; RenderingServer methods return dummy values, and there are no pixels. `Viewport.get_texture` after `await RenderingServer.frame_post_draw` is only valid when a real renderer is present. Compare visual evidence tolerantly; physics and rendering are not deterministic, so a zero pixel diff is not required.

**Do not specify until proven.** Do not teach these as supported methods unless this repo has already proven them: headless screenshots, `--write-movie` as gameplay evidence, GUT or GdUnit as built-in, `--test` as a project runner, physics replay.

Physics is not officially deterministic.

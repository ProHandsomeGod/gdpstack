---
name: gdp1-help
description: Map gdpstack skills, the pstack connection, and common pitfalls. Type /gdp1-help with a question.
disable-model-invocation: true
---

# gdpstack help

Type `/gdp1-help` with a question, or use this skill to explain how gdpstack connects to pstack and how to use it.

gdpstack is a companion to pstack for any game project, on any engine. It does not replace `/poteto-mode`, change pstack's recipes, or add a mode of its own. Formal verification, shipping, and independent review stay pstack's.

## Skills

- `/gdp1-setup` — run in a game project after pstack is available. Writes a project-local rule at `.cursor/rules/gdpstack.mdc`. It will not write `~/.cursor/rules/`. It auto-runs only when it detects a known engine, such as Godot. If the engine is unknown, run it yourself. If pstack is missing, it stops and says so.
- `/gdp1-proj-verify-skills` — interviews the project, writes `.cursor/skills/verify-<game>/` (Launch, Doctor, Drive, Evidence, Cleanup, Helpers, plus a feature map), adds a driver only when a documented inspect/input path exists, then must prove that skill once. An untested skill is a draft.
- `/gdp1-help` — this map.
- `/gdp2-feature-check` — the feature gate: the checkable goal plus a blast-radius regression, or the full map when asked or required. Each round is the main agent check plus a new sub-agent check. The project rule and `/gdp3-ultimate-check` call it. You can also run it alone.
- `/gdp2-feel-fun` — the feel and fun eval, after `/gdp2-feature-check` has passed. Each round is the main agent check plus a new sub-agent check. The project rule and `/gdp3-ultimate-check` call it. You can also run it alone.
- `/gdp3-ultimate-check` — the pre-release check. It calls `/gdp2-feature-check` on the full map, then `/gdp2-feel-fun`, on the playable surfaces `verify-<game>` already documents. It loops on edits until all pass, or stops as not ready to release. It is not the per-task eval, and it does not use a blast radius.
- `verify-<game>` — the generated control surface in the game repo, after the create skill has been run and proved.

## How it connects to pstack

Work still starts the pstack way: a goal, a checkable pass or fail, and `/poteto-mode` (preferably as a Custom Mode). When a pstack playbook asks for `control-ui`, `control-cli`, or a "control skill", the project-local gdpstack rule says to use `verify-<game>` instead, and not to open a browser to drive the game.

To use: `/add-plugin pstack` → `/setup-pstack` → `/add-plugin gdpstack` → open the game project → `/gdp1-setup` → `/gdp1-proj-verify-skills` → `/poteto-mode` ... You can also run `/gdp2-feature-check` or `/gdp2-feel-fun` on their own. Before you release, `/gdp3-ultimate-check`.

Install alone does nothing until you run setup in the game project. Adding the plugin is not setup.

To add this plugin to Cursor, use Cursor's current method for a local or git plugin, such as `/add-plugin gdpstack`. Both `plugin.json` and `.cursor-plugin/plugin.json` must be at the plugin root. This skill does not invent any other click-path.

## How it works on any engine

The core rules are engine-neutral. The bind is the generated `verify-<game>` skill. Official adapters are optional help. Godot 4.7 / 4.7.2-stable is the first official adapter.

If there is no official adapter, the rules and `/gdp2-feature-check` and `/gdp2-feel-fun` still apply. The create skill binds through interview. Automated drive and unattended loops stay off until there is a documented inspect/input path that has been proved once. Once that path exists, the main agent and the fresh verifier may run the playtest and the feature, feel, and fun eval without a human. Player-eval-only proof does not enable unattended loops. A missing drive path is not a proof fail by itself.

## Pitfalls

- **No adapter does not mean the plugin does not work.** It means automated drive may be off until a documented path exists.
- **A logic or assertion pass is not a player test.** After the work, the project rule runs `/gdp2-feature-check`, then `/gdp2-feel-fun` if the feature gate passed. Follow those skills for the gates. If `/gdp2-feature-check` does not pass, or evidence is missing, do not start `/gdp2-feel-fun`, do not stop `/poteto-mode`, return to the already-running pstack playbook, and leave the game working. That is not a verified task. A feel or fun fail still returns to the playbook and leaves the game working; that is not a feel or fun pass. A compile, an editor play click, and a unit-test green are not a ship verdict.
- **Missing evidence is a proof fail.** The eval is not a pass. Do not loop it as a feature or feel fail, and do not run Stage 2. Do not start `/gdp2-feel-fun` if `/gdp2-feature-check` has not passed. Do not stop `/poteto-mode`. Return to the already-running pstack playbook with the proof fail, and make sure the game still works. A missing drive path is not a proof fail by itself: unattended loops stay off, and a playtest with evidence can still pass both stages. An unproved feature is not a pass.
- **The feature check is a playtest pass or fail, not a compile or unit-test green.** `/gdp2-feature-check` includes a computed blast-radius regression. Feel and fun are judgments, not checkable oracles. They are not like logs or packed smoke. Two runs can disagree. You can add a project-local standard later without changing this flow. Before release, `/gdp3-ultimate-check` calls `/gdp2-feature-check` on the full map, then `/gdp2-feel-fun`.
- **Setup is project-local.** The rule lives in the game repo at `.cursor/rules/gdpstack.mdc`, not in user-level Cursor rules.
- **Install is not setup.** The plugin does no work until setup has been run in the game project.
- **Do not invent engine APIs or a shared driver.** Do not invent Cursor APIs or a memory-firewall feature to isolate the verifier. Give it a standalone brief only.

### If this project is Godot

- Headless disables all rendering; RenderingServer methods return dummy values, and there are no pixels. Logs can pass while pixels were never drawn.
- Stock packed release has no `--path`, `--scene`, or `--script`.
- Physics is not deterministic.
- The in-process driver is test infrastructure, not part of the player release.

## Working rules the project rule encodes

Before any edit, inventory what already exists, and reuse or extend it. If the project has a place-and-tune document, put structure there, and instance reusable objects instead of copying them. Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing. After the work, the project rule runs `/gdp2-feature-check`, then `/gdp2-feel-fun` if the feature gate passed. If a gate does not pass, do not stop `/poteto-mode`. Return to the already-running pstack playbook, and make sure the game still works. That return is not a pass. Missing evidence is a proof fail, not a feature or feel loop. A missing drive path is not a proof fail by itself. An unproved or out-of-radius feature is not a silent pass. Inconclusive is not a pass. Before release, run `/gdp3-ultimate-check`.

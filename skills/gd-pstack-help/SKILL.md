---
name: gd-pstack-help
description: Map gd-pstack skills, the pstack connection, and common pitfalls. Type /gd-pstack-help with a question.
disable-model-invocation: true
---

# gd-pstack help

Type `/gd-pstack-help` with a question, or use this skill to explain how gd-pstack connects to pstack and how to use it.

gd-pstack is a companion to pstack for any game project, on any engine. It does not replace `/poteto-mode`, change pstack's recipes, or add a mode of its own. Formal verification, shipping, and independent review stay pstack's.

## Skills

- `/setup-gd-pstack` — run in a game project after pstack is available. Writes a project-local rule at `.cursor/rules/gd-pstack.mdc`. It will not write `~/.cursor/rules/`. It auto-runs only when it detects a known engine, such as Godot. If the engine is unknown, run it yourself. If pstack is missing, it stops and says so.
- `/create-gd-verification-skill` — interviews the project, writes `.cursor/skills/verify-<game>/` (Launch, Doctor, Drive, Evidence, Cleanup, Helpers, plus a feature map), adds a driver only when a documented inspect/input path exists, then must prove that skill once. An untested skill is a draft.
- `/gd-pstack-help` — this map.
- `verify-<game>` — the generated control surface in the game repo, after the create skill has been run and proved.

## How it connects to pstack

Work still starts the pstack way: a goal, a checkable pass or fail, and `/poteto-mode` (preferably as a Custom Mode). When a pstack playbook asks for `control-ui`, `control-cli`, or a "control skill", the project-local gd-pstack rule says to use `verify-<game>` instead, and not to open a browser to drive the game.

To use: `/add-plugin pstack` → `/setup-pstack` → `/add-plugin gd-pstack` → open the game project → `/setup-gd-pstack` → `/create-gd-verification-skill` → `/poteto-mode` ...

Install alone does nothing until you run setup in the game project. Adding the plugin is not setup.

To add this plugin to Cursor, use Cursor's current method for a local or git plugin, such as `/add-plugin gd-pstack`. Both `plugin.json` and `.cursor-plugin/plugin.json` must be at the plugin root. This skill does not invent any other click-path.

## How it works on any engine

The core rules are engine-neutral. The bind is the generated `verify-<game>` skill. Official adapters are optional help. Godot 4.7 / 4.7.2-stable is the first official adapter.

If there is no official adapter, the rules and the feel and fun gates still apply. The create skill binds through interview. Automated drive and unattended loops stay off until there is a documented inspect/input path that has been proved once. Once that path exists, the main agent and the fresh verifier may run the playtest and the feel and fun eval without a human. Player-eval-only proof does not enable unattended loops. A missing drive path is not a proof fail by itself.

## Pitfalls

- **No adapter does not mean the plugin does not work.** It means automated drive may be off until a documented path exists.
- **A logic or assertion pass is not a player test.** After the work, the main agent playtests and evaluates feel and fun. A fresh verifier then does the same eval, including its own playtest when it can. Give it only the task goal, the playtest evidence, and `verify-<game>` — not the author's conversation or self-justification. It must not only re-grade the author's notes. Only both verdicts together are a pass. If either fails, fix the named issues — one juice pass in that round if fun is weak (make it a lot more fun) — then both stages run again, up to three rounds, with a fresh Stage 2 verifier each round. A compile, an editor play click, and a unit-test green are not a ship verdict.
- **Missing evidence is a proof fail.** Fail closed. Do not loop it as a feel fail. A missing drive path is not a proof fail by itself: unattended loops stay off, and a playtest with evidence can still pass both stages.
- **Feel and fun are judgments, not checkable oracles.** They are not like logs or packed smoke. Two runs can disagree. You can add a project-local standard later without changing this flow.
- **Setup is project-local.** The rule lives in the game repo at `.cursor/rules/gd-pstack.mdc`, not in user-level Cursor rules.
- **Install is not setup.** The plugin does no work until setup has been run in the game project.
- **Do not invent engine APIs or a shared driver.** Do not invent Cursor APIs or a memory-firewall feature to isolate the verifier. Give it a standalone brief only.

### If this project is Godot

- Headless disables all rendering; RenderingServer methods return dummy values, and there are no pixels. Logs can pass while pixels were never drawn.
- Stock packed release has no `--path`, `--scene`, or `--script`.
- Physics is not deterministic.
- The in-process driver is test infrastructure, not part of the player release.

## Working rules the project rule encodes

Before any edit, inventory what already exists, and reuse or extend it. If the project has a place-and-tune document, put structure there, and instance reusable objects instead of copying them. Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing. After the work, the main agent playtests and evaluates feel and fun, then a fresh verifier does the same eval, including its own playtest when it can. Only both verdicts together are a pass. If either fails, fix and run both stages again, up to three rounds. Missing evidence is a proof fail, not a feel loop. A missing drive path is not a proof fail by itself. Inconclusive is not a pass.

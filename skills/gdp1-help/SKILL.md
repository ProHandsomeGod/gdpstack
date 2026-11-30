---
name: gdp1-help
description: Map gdpstack skills, the pstack connection, and common pitfalls. Type /gdp1-help with a question.
disable-model-invocation: true
---

# gdpstack help

Type `/gdp1-help` with a question, or use this skill to explain how gdpstack connects to pstack and how to use it.

gdpstack is a companion to pstack for any game project, on any engine. It does not replace `/poteto-mode`, change pstack's recipes, or add a mode of its own. Formal verification, shipping, and independent review stay pstack's.

## Skills

- `/gdp1-setup` — run in a game project after pstack is available. Writes a project-local rule at `.cursor/rules/gdpstack.mdc`. It will not write `~/.cursor/rules/`. It observes the project and only asks what it cannot observe. It auto-runs only when it detects a known engine, such as Godot. If the engine is unknown, run it yourself. If pstack is missing, it stops and says so.
- `/gdp1-proj-verify-skills` — observes the project and only asks what it cannot observe, writes `.cursor/skills/verify-<game>/` (Launch, Doctor, Drive, Evidence, Cleanup, Helpers, plus a feature map), adds a driver only when a documented inspect/input path exists, then must prove that skill once. An untested skill is a draft.
- `/gdp1-help` — this map.
- `/gdp2-feature-check` — the feature gate: the checkable goal plus a blast-radius regression, or the full map when asked or required. Each round is the main agent check plus a new sub-agent check. The project rule and `/gdp3-ultimate-check` call it. You can also run it alone.
- `/gdp2-feel-fun` — the feel and fun eval, after `/gdp2-feature-check` has finished (a pass, or unfixable). Each round is the main agent check plus a new sub-agent check. The project rule and `/gdp3-ultimate-check` call it. You can also run it alone.
- `/gdp2-full-check` — after feel and fun, recompute the blast radius and check those features, plus feel and fun. It evals feel, not only fun. The project rule and `/gdp3-ultimate-check` call it. You can also run it alone. On `/gdp3-ultimate-check` it uses the whole game flow and the full map.
- `/gdp3-ultimate-check` — the pre-release check. It calls `/gdp2-feature-check` on the full map, then `/gdp2-feel-fun`, then `/gdp2-full-check` on the whole game flow and the full map. It loops until all pass. If a section is unfixable or hits a declared cap, it goes to the next skill; that is not a release pass. Only cannot playtest stops the check immediately. It is not the per-task eval, and it does not use a blast radius.
- `verify-<game>` — the generated control surface in the game repo, after the create skill has been run and proved.

## How it connects to pstack

Work still starts the pstack way: a goal, a checkable pass or fail, and `/poteto-mode` (preferably as a Custom Mode). When a pstack playbook asks for `control-ui`, `control-cli`, or a "control skill", the project-local gdpstack rule says to use `verify-<game>` instead, and not to open a browser to drive the game.

To use: `/add-plugin pstack` → `/setup-pstack` → `/add-plugin gdpstack` → open the game project → `/gdp1-setup` → `/gdp1-proj-verify-skills` → `/poteto-mode` ... You can also run `/gdp2-feature-check`, `/gdp2-feel-fun`, or `/gdp2-full-check` on their own. Before you release, `/gdp3-ultimate-check`.

Install alone does nothing until you run setup in the game project. Adding the plugin is not setup.

To add this plugin to Cursor, use Cursor's current method for a local or git plugin, such as `/add-plugin gdpstack`. Both `plugin.json` and `.cursor-plugin/plugin.json` must be at the plugin root. This skill does not invent any other click-path.

## How it works on any engine

The core rules are engine-neutral. The bind is the generated `verify-<game>` skill. Official adapters are optional help. Godot 4.7 / 4.7.2-stable is the first official adapter.

If there is no official adapter, the rules and `/gdp2-feature-check`, `/gdp2-feel-fun`, and `/gdp2-full-check` still apply. The create skill binds from the project, and only asks what it cannot observe. Automated drive and unattended loops stay off until there is a documented inspect/input path that has been proved once. Once that path exists, the main agent and the fresh verifier may run the playtest and the feature, feel, and fun eval without a human. Player-eval-only proof does not enable unattended loops. A missing drive path is not cannot playtest.

## Pitfalls

- **No adapter does not mean the plugin does not work.** It means automated drive may be off until a documented path exists.
- **A logic or assertion pass is not a player test.** After the work, the project rule runs `/gdp2-feature-check`, then `/gdp2-feel-fun` if that gate passed or was unfixable, then `/gdp2-full-check`. Follow those skills for the gates. If the run cannot playtest, do not start the later eval skills, do not stop `/poteto-mode`, return to the already-running pstack playbook, and leave the game working. That is not a verified task. Unfixable continues the flow, and is not a feature pass. If `/gdp2-full-check` hits its cap and only the features pass, return to the playbook and leave the game working; that is not a feel or fun pass. A compile, an editor play click, and a unit-test green are not a ship verdict.
- **Cannot playtest is an exit gate.** No playable surface can be launched or observed, so you cannot judge, and you exit. The eval is not a pass. Do not loop it as a feature or feel fail, and do not run the sub-agent stage. Do not stop `/poteto-mode`. Return to the already-running pstack playbook, and make sure the game still works. A missing drive path is not cannot playtest: unattended loops stay off, and a playtest can still run with a human or on a surface the agent can observe. If a playtest is possible, do it. A skip or missing notes is not an exit. An unproved feature is not a pass.
- **The feature check is a playtest pass or fail, not a compile or unit-test green.** `/gdp2-feature-check` includes a computed blast-radius regression. Feel and fun are judgments, not checkable oracles. They are not like logs or packed smoke. Two runs can disagree. You can add a project-local standard later without changing this flow. Before release, `/gdp3-ultimate-check` calls `/gdp2-feature-check` on the full map, then `/gdp2-feel-fun`, then `/gdp2-full-check` on the whole game flow and the full map.
- **Setup is project-local.** The rule lives in the game repo at `.cursor/rules/gdpstack.mdc`, not in user-level Cursor rules.
- **Install is not setup.** The plugin does no work until setup has been run in the game project.
- **Do not invent engine APIs or a shared driver.** Do not invent Cursor APIs or a memory-firewall feature to isolate the verifier. Give it a standalone brief only.
- **Bullet-time is a debug playtest aid.** If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a documented time-scale path (in Godot, `Engine.time_scale`). It must not ship in the player release, and cleanup must restore normal time. Feel and fun still need a real-time sample, or those judgments are not a pass.

### If this project is Godot

- Headless disables all rendering; RenderingServer methods return dummy values, and there are no pixels. Logs can pass while pixels were never drawn.
- Stock packed release has no `--path`, `--scene`, or `--script`.
- Physics is not deterministic.
- The in-process driver is test infrastructure, not part of the player release.
- For real-time playtests, `Engine.time_scale` may be used as debug bullet-time. Restore it to 1 before cleanup finishes. Feel and fun still need a real-time sample.

## Working rules the project rule encodes

Before any edit, inventory what already exists, and reuse or extend it. If the project has a place-and-tune document, put structure there, and instance reusable objects instead of copying them. Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing. After the work, the project rule runs `/gdp2-feature-check`, then `/gdp2-feel-fun` if that gate passed or was unfixable, then `/gdp2-full-check`. If the run cannot playtest, or `/gdp2-full-check` finishes without a full eval pass, do not stop `/poteto-mode`. Return to the already-running pstack playbook, and make sure the game still works. That return is not a pass. Cannot playtest is an exit gate, not a feature or feel loop. A missing drive path is not cannot playtest. An unproved or out-of-radius feature is not a silent pass. Inconclusive is not a pass. Before release, run `/gdp3-ultimate-check`.

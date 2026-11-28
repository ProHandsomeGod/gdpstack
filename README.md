# gd-pstack

A companion to [pstack](https://github.com/cursor/plugins/tree/main/pstack) for any game project, on any engine.

It does not replace `/poteto-mode`, change pstack's recipes, or add a mode of its own. After setup, it becomes the control surface and the working rules for that game.

## What happens when you work

You still start with `/poteto-mode` plus what you want. Then:

1. pstack picks the right recipe (a playbook) — bug fix, new feature, make it faster, etc.
2. It follows the recipe step by step. When the recipe asks for a control skill, gd-pstack uses `verify-<game>` instead of `control-ui`, `control-cli`, or a browser.
3. Before any edit, it checks what already exists and reuses or extends it. It does not create a new one until that check shows it is missing.
4. During the work, if something can be placed or tuned in the engine's place-and-tune document (a scene, in Godot), it goes there, not generated from code. An object used more than once becomes a reusable document and is instanced. It does not use on-screen text when a visual, audio, or spatial alternative can say the same thing.
5. After the work, the main agent playtests on a playable surface and evaluates feel (visual, response, and the rest) and fun. Evidence is the playtest plus notes. It may not skip this, and may not pass with no evidence. There is no fixed rubric yet; it judges from the playtest.
6. Then a fresh verifier that did not do this work runs the same feel and fun eval, including its own playtest when a playable surface can be launched. It gets only the task goal, the playtest evidence, and `verify-<game>` — not the author's conversation, memories, or self-justification. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. When a model can be chosen, use a different model family.
7. In each round, both stages run, even if Stage 1's feel or fun verdict is a fail. Only both verdicts together are a pass. A pass from only one side is not a pass. If either verdict fails, the main agent fixes the named feel or fun issues (one juice pass in that round if fun is weak: make it a lot more fun). That fix starts the next round. Both stages run again, with a fresh Stage 2 verifier — do not resume the previous one. Cap the loop at three rounds. If both have not passed by then, fail closed and stop. Do not start a fourth round.
8. If the failure is missing evidence, that is a proof fail. Fail closed. Do not loop it as a feel fail, and do not run Stage 2. A compile, an editor play click, or a unit-test green is not a pass. Inconclusive is a fail. A missing drive path is not a proof fail by itself: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. Do not claim an unattended playtest pass when there is no proved drive path.

Feel and fun are judgments, not checkable oracles like logs or packed smoke. Two runs can disagree. You can add a project-local standard later without changing this flow.

```mermaid
flowchart TD
  A[Goal plus a checkable pass or fail] --> B["/poteto-mode matches a pstack playbook"]
  B --> C[Playbook asks for a control skill]
  C --> D["gd-pstack rule: use verify-game, not control-ui or a browser"]
  D --> E[Inventory what already exists]
  E --> F[Do the work, following composition and presentation rules]
  F --> G["/verify-game: launch, doctor, drive if documented, evidence, cleanup"]
  G --> S1[Stage 1: main agent playtests, evals feel and fun]
  S1 -->|Missing evidence| PF[Proof fail. Fail closed. Do not loop as a feel fail]
  S1 -->|Feel or fun verdict ready| S2[Stage 2: fresh verifier playtests and evals]
  S2 -->|Missing evidence| PF
  S2 -->|Both verdicts pass| REV[Return to the pstack playbook]
  S2 -->|One-sided or feel/fun fail, rounds left| FIX["Fix named issues. One juice pass if fun is weak: make it a lot more fun"]
  FIX --> S1
  S2 -->|3 rounds done, both have not passed| FC[Fail closed. Do not start a fourth round]
```

## How it works on any game project

gd-pstack is a trust loop, not a single-engine tool. Three layers make it work on any game project:

1. **Core rules**, written into this project by setup. These do not depend on a specific engine.
2. **`verify-<game>`**, a skill generated for this game. This is the bind, the same way pstack's `verify-<app>` binds to a concrete software project.
3. **Official adapters**, optional help for known engines. Godot 4.7 / 4.7.2-stable is the first one. If there is no adapter, setup still works, and the create skill binds through interview. Automated drive stays off until there is a documented inspect/input path that has been proved once.

Once `verify-<game>` has a documented drive path that has been proved once, the main agent and the fresh verifier may run the playtest and the feel and fun eval without a human. Until then, unattended loops stay off. Player-eval-only proof (no drive path) does not enable unattended loops. A missing drive path is not a proof fail by itself. Only both verdicts together are a pass.

```mermaid
flowchart TD
  A[verify-game starts] --> B{Which surface?}
  B -->|Logic and assertions| C[Launch the logic surface]
  B -->|Packed or exported smoke| D[Launch the packed playable]
  B -->|Visual| E[Launch a visible play surface]
  C --> F[Doctor: is this instance ready?]
  D --> F
  E --> F
  F -->|Not ready| X[Fail closed. Inconclusive is not a pass]
  F -->|Ready| G{Documented drive path?}
  G -->|Yes, and proved| H[Drive, then capture evidence]
  G -->|No| I[Skip automated drive. Unattended loops stay off]
  H --> J[Cleanup. Evidence survives]
  I --> J
  J --> K[Then the two-stage feel and fun eval above]
```

## How to use

1. Add pstack and run `/setup-pstack` if you have not already: `/add-plugin pstack` → `/setup-pstack`.
2. Add this plugin with Cursor's current method for a local or git plugin, such as `/add-plugin gd-pstack`. Both `plugin.json` and `.cursor-plugin/plugin.json` must be at the plugin root. This README does not invent any other click-path.
3. Open the game project you want to work on.
4. Run `/setup-gd-pstack`. It auto-runs when it detects a known engine, such as Godot. It writes `.cursor/rules/gd-pstack.mdc` in this project, not under your user-level Cursor rules. If the engine is unknown, run this command yourself and answer a short interview.
5. Run `/create-gd-verification-skill`. It interviews the project, writes `.cursor/skills/verify-<game>/`, and must prove that skill once. An untested skill is a draft, not a deliverable.
6. Do real work with `/poteto-mode`, as a Custom Mode if you can, and give a checkable pass or fail. Do not write "make it better" or "work on it for an hour" as the check.
7. After the work, the main agent playtests and evaluates feel and fun. A fresh verifier then runs the same eval, including its own playtest when it can. Only both verdicts together are a pass. If either fails, fix and run both stages again, up to three rounds.

`/gd-pstack-help` explains the skills and common pitfalls.

## If your project is Godot

The official Godot adapter supports Godot 4.7 / 4.7.2-stable. It does not invent engine APIs past what that version documents.

- Headless disables all rendering. RenderingServer methods return dummy values, and there are no pixels. Logs, exit codes, assertions, and telemetry can pass while nothing was drawn.
- Packed smoke runs the exported binary with all-template flags only. Do not pass `--path`, `--scene`, or `--script` to a stock release template.
- Visual evidence needs a real display and renderer: `Viewport.get_texture` after `await RenderingServer.frame_post_draw`. Compare tolerantly; physics and rendering are not deterministic, so a zero pixel diff is not required.
- Inspect and input are in-process only. The debug-only driver is test infrastructure, not part of the player release.
- Physics is not deterministic.

Those details live in `adapters/godot/`. The rest of this README stays engine-neutral on purpose.

This plugin is MIT licensed. See `LICENSE`.

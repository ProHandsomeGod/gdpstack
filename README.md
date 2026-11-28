# gdpstack

A companion to [pstack](https://github.com/cursor/plugins/tree/main/pstack) for any game project, on any engine.

## How to use

1. Add pstack `/add-plugin pstack` -> `/setup-pstack`.
2. In Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import. Or clone to `~/.cursor/plugins/local/` and reload Cursor.
3. Open the game project folder.
4. Run `/setup-gdpstack`. If you are using Godot, it sets things up automatically (writes `.cursor/rules/gdpstack.mdc` in this project). If you use another engine, just answer its quick questions.
5. Run `/create-gd-verification-skill`. It ask about the project, writes `.cursor/skills/verify-<game>/`, and test it once to prove it works.
6. Start with `/poteto-mode`, and give a checkable pass or fail like "Add a double-jump so the player can reach the high ledge". Do not write "make it better" as the check.
7. Sit back, the main agent and the fresh verifier playtest your game up to 3 times until it feels great!

`/gdpstack-help` explains the skills and common pitfalls.

## Work flow

```mermaid
flowchart TD
  A[Goal plus a checkable pass or fail] --> B["/poteto-mode matches a pstack playbook"]
  B --> C[Playbook asks for a control skill]
  C --> D["gdpstack: use verify-game, not control-ui or browser"]
  D --> E[Inventory what already exists for reuse]
  E --> F[Do the tasks]
  F --> G["/verify-game: launches the game, plays it, and takes notes"]
  G --> S1[Stage 1: main agent playtests, evals feel and fun]
  S1 -->|Missing evidence| PF[Fail closed. Do not loop]
  S1 -->|Feel or fun ready| S2[Stage 2: fresh verifier playtests and evals]
  S2 -->|Missing evidence| PF
  S2 -->|Both agent pass| REV[Return to the pstack playbook]
  S2 -->|feel/fun fail, <3 rounds| FIX["Fix named issues. if fun is weak: make it a lot more fun"]
  FIX --> S1
  S2 -->|3 rounds done| FC[Fail closed.]
```

You still start with `/poteto-mode` plus what you want. Then:

1. pstack picks the right recipe (a playbook) - bug fix, new feature, make it faster, etc.

2. Follows the recipe step by step. When the recipe asks for a control skill, gdpstack uses `verify-<game>` instead of `control-ui`, `control-cli`, or a browser.

3. Before any edit, it checks what already exists and reuses or extends it. It does not create a new one until that check shows it is missing.

4. During the work,
    - if something can be placed or tuned in the engine's place-and-tune document (a scene, in Godot), it goes there, not generated from code.
    - An object used more than once becomes a reusable document.
    - It does not use on-screen text when a visual, audio, or spatial alternative can say the same thing.

5. After the work, the main agent playtests and evaluates feel (visual, response, etc.) and fun.
    - Evidence is the playtest plus notes.
    - It may not skip this, and may not pass with no evidence.
    - There is no fixed rubric; it judges from the playtest.

6. Then a fresh verifier playtest the same feel and fun eval.
    - It gets only the task goal, the playtest evidence, and `verify-<game>`.
    - It may use `verify-<game>` to playtest.
    - When a model can be chosen, use a different model family.

7. In each round, both stages run, even if Stage 1's feel or fun failed.
    - Only both agent pass is a pass.
    - If either fails, the main agent fixes the named issues (if fun is weak: make it a lot more fun). Both stages run again, with a fresh Stage 2 verifier.
    - Cap the loop at three rounds. If both have not passed by then, fail closed and stop.

8. If the failure is missing evidence, fail closed.
    - Do not loop.
    - A compile, an editor play click, or a unit-test green is not a pass. Inconclusive is a fail.
    - Do not claim an unattended playtest pass when agent don't know the game control.

Feel and fun: May add a standard later without changing this flow.

## Works on any game project

gdpstack is a trust loop. Three layers:

1. Game dev **core rules**, written into this project by setup.
2. Game's feature map **`verify-<game>`**, a skill generated for this game. This is the bind, the same way pstack's `verify-<app>` binds to a software project.
3. Game engine's **adapters**, help for known engines: Godot. If there is no adapter, setup still works, and the create skill binds through grill.

Before the agent proves it can navigate in your game on its own, it won't try to run playtests.

```mermaid
flowchart TD
  A[verify-game starts] --> B{What kind of test is this?}
  B -->|Logic| C[Launch the invisible brain-test mode]
  B -->|Final exported game| D[Launch the game]
  B -->|Visual| E[Launch a visible game window]
  C --> F[Doctor: Is the game ready to play?]
  D --> F
  E --> F
  F -->|Not ready| X[Fail closed.]
  F -->|Ready| G{Agent know how to play the game?}
  G -->|Yes, and proved| H[Play and get evidence]
  G -->|No| I[Waits for a human to play]
  H --> J[Close the game, save evidences]
  I --> J
  J --> K[Two-stage feel and fun eval]
```

## If your project is Godot

The Godot adapter supports Godot.

- Running Godot in "headless" mode turns off the graphics, meaning the screen is completely blank. To check how the game looks, the AI has to open a real game window.
- When testing a finished, exported game, the AI runs it just like a real player would, without using secret developer shortcuts.
- Because physics and graphics can wiggle slightly differently every time you play, screenshots don't have to match down to the exact pixel, they just need to look right.
- The special wires the AI uses to press buttons and peek inside the game are only for testing, not for the final game you share with players.

Those details live in `adapters/godot/`. The rest of this README stays engine-neutral on purpose.

---

This plugin is free to use under the MIT license.

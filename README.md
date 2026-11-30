# gdpstack

A companion to [pstack](https://github.com/cursor/plugins/tree/main/pstack) for any game project, on any engine.

## How to use

1. Add pstack `/add-plugin pstack` -> `/setup-pstack`.
2. In Cursor: Customize -> Plugins -> +Add -> From GitHub Repository -> [this repo's link](https://github.com/ProHandsomeGod/gdpstack) -> Import. Or clone to `~/.cursor/plugins/local/` and reload Cursor.
3. Open the game project folder.
4. Run `/gdp1-setup`. If you are using Godot, it sets things up automatically (writes `.cursor/rules/gdpstack.mdc` in this project). If you use another engine, just answer its quick questions.
5. Run `/gdp1-proj-verify-skills`. It ask about the project, writes `.cursor/skills/verify-<game>/`, and test it once to prove it works.
6. Start with `/poteto-mode`, and give a checkable pass or fail like "Add a double-jump so the player can reach the high ledge". Do not write "make it better" as the check.
7. Sit back. The project rule runs `/gdp2-feature-check` first (the new feature plus a blast-radius regression) until it passes, up to 3 times. Then it runs `/gdp2-feel-fun`, up to 3 tries. You can also run either skill on its own. If a gate does not pass, it goes back to the pstack playbook and leaves the game working; that is not a pass.
8. Before you release, run `/gdp3-ultimate-check`. It calls `/gdp2-feature-check` on the full map, then `/gdp2-feel-fun`, on the playable surfaces `verify-<game>` already knows. It loops on edits until they pass.

`/gdp1-help` explains the skills and common pitfalls.

## Work flow

```mermaid
flowchart TD
  A[Goal plus a checkable pass or fail] --> B["/poteto-mode matches a pstack playbook"]
  B --> C[Playbook asks for a control skill]
  C --> D["gdpstack: use verify-game, not control-ui or browser"]
  D --> E[Inventory what already exists for reuse]
  E --> F[Do the tasks]
  F --> G["/verify-game: launches the game, plays it, and takes notes"]
  G --> FG1["/gdp2-feature-check: task feature plus blast-radius regression"]
  FG1 -->|Missing evidence| PF[Proof fail. Do not loop]
  PF --> REV["Return to the pstack playbook. Leave the game working"]
  FG1 --> FG2[Stage 2: fresh verifier checks feature and radius]
  FG2 -->|Missing evidence| PF
  FG2 -->|Feature fail, <3 rounds| FFIX[Fix named feature or regression issues]
  FFIX --> FG1
  FG2 -->|3 rounds done, not a pass| REV
  FG2 -->|Feature gate passed| S1["/gdp2-feel-fun, Stage 1"]
  S1 -->|Missing evidence| PF
  S1 -->|Evidence ready| S2[Feel and fun, Stage 2]
  S2 -->|Missing evidence| PF
  S2 -->|Both agent pass feel and fun| REV
  S2 -->|feel/fun fail, <3 rounds| FIX["Fix named issues. if fun is weak: make it a lot more fun"]
  FIX --> S1
  S2 -->|3 rounds done, not a pass| REV
```

You still start with `/poteto-mode` plus what you want. Then:

1. pstack picks the right recipe (a playbook) - bug fix, new feature, make it faster, etc.

2. Follows the recipe step by step. When the recipe asks for a control skill, gdpstack uses `verify-<game>` instead of `control-ui`, `control-cli`, or a browser.

3. Before any edit, it checks what already exists and reuses or extends it. It does not create a new one until that check shows it is missing.

4. During the work,
    - if something can be placed or tuned in the engine's place-and-tune document (a scene, in Godot), it goes there, not generated from code.
    - An object used more than once becomes a reusable document.
    - It does not use on-screen text when a visual, audio, or spatial alternative can say the same thing.

5. After the work, it runs `/gdp2-feature-check`: the checkable goal, plus a regression pass over the blast radius (or the full map if the change is shared, the radius is uncertain, or the map is small).
    - Evidence is the playtest plus notes.
    - It may not skip this, and may not pass with no evidence.
    - A new or changed feature gets a map entry before it can pass.
    - Features outside the radius are named as untested, not as passes.

6. `/gdp2-feature-check` then has a fresh verifier run the same feature gate, and check the radius, not only the author's list.
    - It gets only the task goal, the playtest evidence, the blast radius and why it was chosen, and `verify-<game>`.
    - It may use `verify-<game>` to playtest.
    - When a model can be chosen, use a different model family.
    - Only both agent pass the feature gate is a feature pass. If it fails, fix and loop until it passes, up to 3 times. If it still fails, or evidence is missing, go back to the pstack playbook and leave the game working. That is not a pass, and feel and fun do not start.

7. After `/gdp2-feature-check` passes, it runs `/gdp2-feel-fun`: the main agent and a fresh verifier eval feel (visual, response, etc.) and fun, up to 3 times.
    - Feel and fun have no fixed rubric; it judges those from the playtest.
    - If feel or fun fails, the main agent fixes the named issues (if fun is weak: make it a lot more fun). Both stages run again, with a fresh Stage 2 verifier.
    - If they have not passed after 3 rounds, go back to the pstack playbook and leave the game working. The feature gate still stands. That is not a feel or fun pass.

8. If the failure is missing evidence, the eval is not a pass.
    - Do not loop, and do not run Stage 2.
    - Do not stop `/poteto-mode`. Return to the pstack playbook. Before returning, make sure the game still works.
    - A compile, an editor play click, or a unit-test green is not a pass. Inconclusive is a fail.
    - Do not claim an unattended playtest pass when agent don't know the game control.

The feature check is the task's checkable goal, plus a blast-radius regression, on the playable surface. Feel and fun: May add a standard later without changing this flow.

Before you release the game, run `/gdp3-ultimate-check`. It calls `/gdp2-feature-check` on the full map, not a blast radius, then `/gdp2-feel-fun`, on the playable surfaces `verify-<game>` already knows. It loops on edits until all pass, or it stops as not ready to release.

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
  J --> K["/gdp2-feature-check, then /gdp2-feel-fun"]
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

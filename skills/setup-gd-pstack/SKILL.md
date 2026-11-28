---
name: setup-gd-pstack
description: Write a project-local always-applied gd-pstack rule in a game project after pstack is available. Use for /setup-gd-pstack, or when setting up gd-pstack in a game repo. Auto-invoke only when a known engine marker is present, such as project.godot.
---

# Setup gd-pstack

Run this in the game project you want to work on, not in the gd-pstack plugin folder.

This skill writes a project-local always-applied rule so pstack playbooks use `verify-<game>` instead of `control-ui`, `control-cli`, or a browser. It does not replace `/setup-pstack`. Formal verification, shipping, and independent review stay pstack's.

## When to run, and when to stay quiet

Official adapters in this version:

- **Godot** — marker file: `project.godot`. If you find one, that directory is the Godot project root. Use the Godot vocabulary: inventory "nodes, scenes, and scripts"; place-and-tune document "scene"; reusable instance "instance".

If more than one marker matches and you cannot tell which project is open, stop and ask. Do not auto-write.

**Auto-invoke** (the user did not explicitly run `/setup-gd-pstack`):

- If exactly one official adapter matches, and `.cursor/rules/gd-pstack.mdc` does not already exist, continue.
- Otherwise write nothing and stop. Do not ask questions. Do not explain unless the user asks.

**Explicit `/setup-gd-pstack`:**

- Continue even if no official adapter matches.
- If the user says this is not a game project, write nothing and stop.

## Preconditions

Stop and write nothing if a check fails.

1. **pstack is already available.** pstack skills such as `setup-pstack` or `poteto-mode` must be loadable, and `/setup-pstack` should already have been run. If pstack is missing, tell the user to install pstack and run `/setup-pstack` first.
2. Do not write anything under `~/.cursor/rules/`.
3. Do not write the rule only inside the gd-pstack plugin folder. The rule belongs in the game project.

The game project root is the folder that contains the matching marker, or the workspace the user has open if there is no marker.

## Fill the slots

If an official adapter matched, use its composition vocabulary. Do not re-interview those slots.

If no official adapter matched (explicit setup only):

1. Confirm this is a game project. If not, write nothing.
2. Ask what to inventory, or use a short list you can see in the repo, for example objects, scenes, prefabs, assets, or scripts.
3. Ask whether the project has a place-and-tune document (a scene, prefab, blueprint, or similar) and what a reusable instance is called. If it has none, record none.

If a generated skill already exists at `.cursor/skills/verify-*/SKILL.md` in this project, use that skill's real name in place of `verify-<game>` everywhere in the rule. Otherwise leave the literal placeholder `verify-<game>`, and tell the user that `/create-gd-verification-skill` will fill it in.

## Write the rule

Create `.cursor/rules/` in the game project if needed. Write `.cursor/rules/gd-pstack.mdc` as an always-applied rule from the template below. Fill the slots. For the Composition section, keep only the branch that applies (the project has a place-and-tune document, or it has none).

If the file already exists, keep any already-filled `verify-<game>` name unless the user asked to reset it. Do not silently overwrite a filled name with the placeholder.

```markdown
---
description: gd-pstack working rules for this game project
alwaysApply: true
---

# gd-pstack

This is a game project. Use `verify-<game>` as the matching control surface. When a pstack playbook says `control-ui`, `control-cli`, or "control skill", use `verify-<game>` instead. Do not open a browser to drive this game.

## Before any edit

Inventory what already exists, including <inventory_objects>. Reuse or extend it. Do not create a new one until that inventory shows it is missing.

## Composition

If the project has a place-and-tune document: if something can be placed or tuned in a <place_and_tune_document>, put it there. Do not generate that structure from code. For an object used more than once, create a reusable <place_and_tune_document> and <reusable_instance> it. Do not copy-paste that structure or construct it in code. Code is for behavior and for true runtime spawns of those documents.

If it has none: do not invent one, and do not duplicate the same structure in two places.

## Presentation

Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing.

## After the task

Playtest on a playable surface. Evaluate continuous feel (visual, response, and the rest) and evaluate fun. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. There is no fixed rubric yet; judge from the playtest.

Then a fresh verifier that did not do this work must run the same feel and fun eval, including its own playtest when a playable surface can be launched. Give it only the task goal, the playtest evidence, and `verify-<game>`. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

In each round, both stages run, even if Stage 1's feel or fun verdict is a fail. Both verdicts must pass. A pass from only one side is not a pass.

If either verdict fails, fix the named feel or fun issues — one juice pass in that round if fun is weak (make it a lot more fun). That fix starts the next round. Playtest again, and both stages run again, with a fresh Stage 2 verifier — do not resume the previous one. Cap the loop at three rounds. If both have not passed by then, fail closed and stop. Do not start a fourth round.

If the failure is missing evidence, that is a proof fail. Fail closed. Do not loop it as a feel fail, and do not run Stage 2. A missing drive path is not a proof fail by itself: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. Do not claim an unattended playtest pass when there is no proved drive path.

A logic or assertion pass is not a player test. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests.

## Proof

Inconclusive is not a pass. A compile, an editor play click, and a unit-test green are not a ship verdict. Feel and fun are not checkable oracles like logs or packed smoke. Do not treat physics as deterministic unless the project has a documented, proven exception. Unattended loops stay off until `verify-<game>` has a documented drive path that has been proven once. Once that path exists, the main agent and the fresh verifier may run the playtest and the feel and fun eval without a human. Player-eval-only proof does not enable unattended loops. Only both verdicts together are a pass.
```

For Godot, `<inventory_objects>` is nodes, scenes, and scripts; the place-and-tune document is a scene; `<reusable_instance>` is instance.

## After the rule is written

Tell the user the path you wrote, that the rule is project-local, and which adapter matched, or that the engine is unknown and was bound by interview. Offer `/create-gd-verification-skill` next. Do not run that skill unless they ask. Do not invent a Cursor plugin install click-path.

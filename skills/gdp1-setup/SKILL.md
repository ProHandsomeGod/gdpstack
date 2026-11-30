---
name: gdp1-setup
description: Write a project-local always-applied gdpstack rule in a game project after pstack is available. Use for /gdp1-setup, or when setting up gdpstack in a game repo. Auto-invoke only when a known engine marker is present, such as project.godot.
---

# Setup gdpstack

Run this in the game project you want to work on, not in the gdpstack plugin folder.

This skill writes a project-local always-applied rule so pstack playbooks use `verify-<game>` instead of `control-ui`, `control-cli`, or a browser. It does not replace `/setup-pstack`. Formal verification, shipping, and independent review stay pstack's.

## When to run, and when to stay quiet

Official adapters in this version:

- **Godot** — marker file: `project.godot`. If you find one, that directory is the Godot project root. Use the Godot vocabulary: inventory "nodes, scenes, and scripts"; place-and-tune document "scene"; reusable instance "instance".

If more than one marker matches and you cannot tell which project is open, stop and ask. Do not auto-write.

**Auto-invoke** (the user did not explicitly run `/gdp1-setup`):

- If exactly one official adapter matches, and `.cursor/rules/gdpstack.mdc` does not already exist, continue.
- Otherwise write nothing and stop. Do not ask questions. Do not explain unless the user asks.

**Explicit `/gdp1-setup`:**

- Continue even if no official adapter matches.
- If the user says this is not a game project, write nothing and stop.

## Preconditions

Stop and write nothing if a check fails.

1. **pstack is already available.** pstack skills such as `setup-pstack` or `poteto-mode` must be loadable, and `/setup-pstack` should already have been run. If pstack is missing, tell the user to install pstack and run `/setup-pstack` first.
2. Do not write anything under `~/.cursor/rules/`.
3. Do not write the rule only inside the gdpstack plugin folder. The rule belongs in the game project.

The game project root is the folder that contains the matching marker, or the workspace the user has open if there is no marker.

## Fill the slots

Observe the project first. Fill every slot you can from the repo. Only ask what you cannot observe.

If an official adapter matched, use its composition vocabulary. Do not re-interview those slots.

If no official adapter matched (explicit setup only):

1. Decide from the repo whether this is a game project. If it is clearly not, write nothing. If you cannot tell, then ask.
2. Infer what to inventory from what is in the repo, for example objects, scenes, prefabs, assets, or scripts. Only ask if you cannot tell.
3. Infer whether the project has a place-and-tune document (a scene, prefab, blueprint, or similar) and what a reusable instance is called. If it has none, record none. Only ask if you cannot tell.

If a generated skill already exists at `.cursor/skills/verify-*/SKILL.md` in this project, use that skill's real name in place of `verify-<game>` everywhere in the rule. Otherwise leave the literal placeholder `verify-<game>`, and tell the user that `/gdp1-proj-verify-skills` will fill it in.

## Write the rule

Create `.cursor/rules/` in the game project if needed. Write `.cursor/rules/gdpstack.mdc` as an always-applied rule from the template below. Fill the slots. For the Composition section, keep only the branch that applies (the project has a place-and-tune document, or it has none).

If the file already exists, keep any already-filled `verify-<game>` name unless the user asked to reset it. Do not silently overwrite a filled name with the placeholder.

```markdown
---
description: gdpstack working rules for this game project
alwaysApply: true
---

# gdpstack

This is a game project. Use `verify-<game>` as the matching control surface. When a pstack playbook says `control-ui`, `control-cli`, or "control skill", use `verify-<game>` instead. Do not open a browser to drive this game.

## Before any edit

Inventory what already exists, including <inventory_objects>. Reuse or extend it. Do not create a new one until that inventory shows it is missing.

## Composition

If the project has a place-and-tune document: if something can be placed or tuned in a <place_and_tune_document>, put it there. Do not generate that structure from code. For an object used more than once, create a reusable <place_and_tune_document> and <reusable_instance> it. Do not copy-paste that structure or construct it in code. Code is for behavior and for true runtime spawns of those documents.

If it has none: do not invent one, and do not duplicate the same structure in two places.

## Presentation

Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing.

## After the task

Playtest on a playable surface. Run `/gdp2-feature-check` first. If that gate cannot playtest, do not start the later eval skills. If it passed, or if it was unfixable, run `/gdp2-feel-fun`. After `/gdp2-feel-fun` finishes, run `/gdp2-full-check`. Follow those skills for how each gate runs. Do not inline a different procedure. Evidence is the playtest plus notes. You may not skip a check, and you may not pass with no evidence.

Cannot playtest is an exit gate: no playable surface can be launched or observed, so you cannot judge. The eval is not a pass. Do not loop it as a feature or feel fail. Do not stop `/poteto-mode`. Return to the already-running pstack playbook with that result, at the next step; do not restart `/poteto-mode` or the playbook from the first step. Before returning, make sure the game still works: it launches and is playable. A missing drive path is not cannot playtest. If a playtest is possible, do it. A skip or missing notes is not an exit.

If `/gdp2-feature-check` is unfixable, that is not a feature pass. Continue to `/gdp2-feel-fun`, then `/gdp2-full-check`. Unfixable means a named leftover after the feature cap, or something outside the task that cannot be fixed without a scope change.

If `/gdp2-feel-fun` is not a pass, still run `/gdp2-full-check`. Do not treat feel or fun as a pass.

`/gdp2-full-check` recomputes the blast radius after the feel and fun edits and checks those features, plus feel and fun. If feature, feel, and fun all pass, that is a full eval pass. If it hits its cap and only the features pass, return to the already-running pstack playbook, and leave the game working: it launches and is playable. That is not a feel or fun pass, and not a full eval pass. If the loop left the game broken, fix that first. Do not stop `/poteto-mode`. Return at the next step; do not restart `/poteto-mode` or the playbook from the first step.

A logic or assertion pass is not a player test. The feature check is a playtest pass or fail, not a compile or unit-test green. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests.

## Proof

Inconclusive is not a pass. A compile, an editor play click, and a unit-test green are not a ship verdict, including for `/gdp2-feature-check`. Feel and fun are not checkable oracles like logs or packed smoke. Do not treat physics as deterministic unless the project has a documented, proven exception. Unattended loops stay off until `verify-<game>` has a documented drive path that has been proven once. Once that path exists, the main agent and the fresh verifier may run the playtest and the feature, feel, and fun eval without a human. Player-eval-only proof does not enable unattended loops. Only both stages passing `/gdp2-feature-check`, then both stages passing `/gdp2-feel-fun`, then `/gdp2-full-check` with feature, feel, and fun all passing, together are a full eval pass. A failed or unfixable eval is still not a pass, but it does not stop `/poteto-mode`. Return to the already-running pstack playbook, and leave the game working, except when the next eval skill in this flow should still run. A return after a failed `/gdp2-feature-check` that was not unfixable, or after cannot playtest, is not a verified task. Before you release the game, run `/gdp3-ultimate-check`.
```

For Godot, `<inventory_objects>` is nodes, scenes, and scripts; the place-and-tune document is a scene; `<reusable_instance>` is instance.

## After the rule is written

Tell the user the path you wrote, that the rule is project-local, and which adapter matched, or that the engine is unknown and was bound from the project. Say if you had to ask anything. Offer `/gdp1-proj-verify-skills` next. Do not run that skill unless they ask. Do not invent a Cursor plugin install click-path.

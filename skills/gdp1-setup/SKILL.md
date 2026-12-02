---
name: gdp1-setup
description: Write a project-local always-applied gdpstack rule in a game project after pstack is available. Use for /gdp1-setup, or when setting up gdpstack in a game repo. Auto-invoke only when a known engine marker is present, such as project.godot.
---

# setup gdpstack

Run this in the game project you want to work on, not in the gdpstack plugin folder.

This skill writes a project-local always-applied rule so pstack playbooks use `verify-<game>` instead of `control-ui`, `control-cli`, or a browser. It does not replace `/setup-pstack`. Formal verification, shipping, and independent review stay pstack's.

## when to run, and when to stay quiet

Official adapters in this version:

- **Godot.** Marker file: `project.godot`. If you find one, that directory is the Godot project root. Use the Godot vocabulary: inventory "nodes, scenes, and scripts"; place-and-tune document "scene"; reusable instance "instance". Reusable objects in the inventory file are nodes and scenes.

If more than one marker matches and you cannot tell which project is open, stop and ask. Do not auto-write.

**Auto-invoke** (the user did not explicitly run `/gdp1-setup`):

- If exactly one official adapter matches, and `.cursor/rules/gdpstack.mdc` does not already exist, continue.
- Otherwise write nothing and stop. Do not ask questions. Do not explain unless the user asks.

**Explicit `/gdp1-setup`:**

- Continue even if no official adapter matches.
- If the user says this is not a game project, write nothing and stop.

## preconditions

Stop and write nothing if a check fails.

1. **pstack is already available.** pstack skills such as `setup-pstack` or `poteto-mode` must be loadable, and `/setup-pstack` should already have been run. If pstack is missing, tell the user to install pstack and run `/setup-pstack` first.
2. Do not write anything under `~/.cursor/rules/`.
3. Do not write the rule only inside the gdpstack plugin folder. The rule belongs in the game project.

The game project root is the folder that contains the matching marker, or the workspace the user has open if there is no marker.

## fill the slots

Observe the project first. Fill every slot you can from the repo. Only ask what you cannot observe.

If an official adapter matched, use its composition vocabulary. Do not re-interview those slots.

If no official adapter matched (explicit setup only):

1. Decide from the repo whether this is a game project. If it is clearly not, write nothing. If you cannot tell, then ask.
2. Infer what to inventory from what is in the repo, for example objects, scenes, prefabs, assets, or scripts. Only ask if you cannot tell.
3. Infer whether the project has a place-and-tune document (a scene, prefab, blueprint, or similar) and what a reusable instance is called. If it has none, record none. Only ask if you cannot tell.

If a generated skill already exists at `.cursor/skills/verify-*/SKILL.md` in this project, use that skill's real name in place of `verify-<game>` everywhere in the rule. Otherwise leave the literal placeholder `verify-<game>`, and tell the user that `/gdp1-setup-proj-verify` will fill it in.

## write the rule

Create `.cursor/rules/` in the game project if needed. Write `.cursor/rules/gdpstack.mdc` as an always-applied rule from the template below. Fill the slots. For the Composition section, keep only the branch that applies (the project has a place-and-tune document, or it has none). Then write the systems map and the inventory as the next sections say.

If the file already exists, keep any already-filled `verify-<game>` name unless the user asked to reset it. Do not silently overwrite a filled name with the placeholder. Re-run `/gdp1-setup` when this rule template changes so existing projects pick up the After the task hook for `/gdp2-what-happened`.

```markdown
---
description: gdpstack working rules for this game project
alwaysApply: true
---

# gdpstack

This is a game project. Use `verify-<game>` as the matching control surface. When a pstack playbook says `control-ui`, `control-cli`, or "control skill", use `verify-<game>` instead. Do not open a browser to drive this game.

## before any edit

Inventory what already exists, including <inventory_objects>. Reuse or extend it. Do not create a new one until that inventory shows it is missing. Call `/gdp2-view-inventory` to read the inventory at `.cursor/gdpstack/inventory/inventory.md`. Start there; if that file is only an index, open only the path you need (mid-indexes in that folder, then the leaf in `leaves/`). The inventory must list every reusable object in the project. If you find a reusable object that is not on it, add it before you edit.

Call `/gdp2-view-system-map` to read the systems map at `.cursor/gdpstack/systems-map/systems-map.md`. Start there; if that file is only an index, open only the path you need (mid-indexes in that folder, then the leaf in `leaves/`). The map must list every system in the project. If you find a system in the project that is not on the map, add it before you edit. If this change is a distinct feature, it is a system: find it on the map and reuse or extend it, or add a new entry first, then implement it once. An object script wires systems; it does not own them. Do not write a second, similar system.

## composition

If the project has a place-and-tune document: if something can be placed or tuned in a <place_and_tune_document>, put it there. Do not generate that structure from code. For an object used more than once, create a reusable <place_and_tune_document> and <reusable_instance> it. Do not copy-paste that structure or construct it in code. Code is for behavior and for true runtime spawns of those documents.

If it has none: do not invent one, and do not duplicate the same structure in two places.

A distinct feature (dodge, walk, attack, buffs, death, or anything that may be used by more than one object) is a system from the first write, even if it has only one user so far. Put it in its own system, not in a script tied to one object. Everyone related uses that one system. When you edit, add, or remove behavior in a system, all of its users change. Variants are data on the system, not a copied script. A true exception must be documented on the map. You should be able to edit a system without opening other systems.

## presentation

Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing.

## when you edit

After each edit that creates, changes, moves, or removes a reusable object, system, or feature, patch only those entries and their index path, including a local 30/15 split or merge of that leaf. Leave unrelated maps and leaves alone. Follow `docs/for-agent/map-storage.md`. Adding a new system to the map before it is written, a new reusable object when you make it, or a feature entry and its observable end state before that feature can pass, is that same patch. Do not call a full `/gdp3-update-*` for this.

## after the task

If this task edited the game or its maps, call `/gdp2-what-happened`. Follow that skill: output the change table (what changed, purpose, blast radius) and stop that skill. If nothing was edited, say so and stop that skill; do not invent rows. That table can feed the later playtest radius.

If the affected inventory, systems, or feature entries were already patched in this task, skip a full update of that map. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout (old root, flat top folder, typed subfolders). If this task adds or changes a feature and that entry is not yet patched, write or update that feature map entry in `verify-<game>` and its observable end state before the feature can pass.

Playtest on a playable surface. Run all `/gdp5-playtest-*` except `/gdp5-playtest-eval-full`: `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-feel-fun`, and `/gdp5-playtest-perf`. All criteria at once, on the blast radius. Follow `docs/for-agent/verify-playtest.md` for the shared play, evidence, caps, and `playtester`. Do not auto-run `/gdp5-playtest-eval-full`, `/gdp5-eval-inventory`, or `/gdp5-eval-system`. Those skills remain callable on their own. Recompute the radius from the original task changes plus edits made during this hook. If the change hits input, the player, a save path, or a scene change, or the radius is uncertain, or the mapped set is small, use the full map instead. Items outside the radius stay untested this run: name them, and do not treat them as passes. Evidence is the playtest plus notes. You may not skip a check, and you may not pass with no evidence.

Cannot playtest is an exit gate in a playtest stage: no playable surface can be launched or observed, so you cannot judge. The playtest is not a pass. Do not loop it as a feature, feel, or perf fail. Follow `docs/for-agent/verify-playtest.md` for when not to spawn `playtester`. If the agent does not know how to play, figure it out; if you cannot, fail closed. Do not wait for a human to play. A missing drive path is not cannot playtest. If a playtest is possible, do it. A skip or missing notes is not an exit.

There is no default cap. Honor a cap only if the user declared one. Loop until this playtest set passes, or until unfixable, cannot playtest, or a declared cap. Unfixable means something outside the task that cannot be fixed without a scope change: name it, and do not stall. "Tried three times" is not unfixable.

Go on to the next step (return to the already-running pstack playbook, at the next step; do not restart `/poteto-mode` or the playbook from the first step) if `/gdp5-playtest-feature` and `/gdp5-playtest-system` both passed, or if cannot playtest happened in a playtest stage. A full pass of this playtest set also needs feel, fun, and perf. If feature and system playtest passed but feel, fun, or perf did not, go on as not a full pass only when the exit is unfixable or a declared cap; still return to the playbook, and leave the game working: it launches and is playable. If the loop left the game broken, fix that first. Do not stop `/poteto-mode`.

A logic or assertion pass is not a player test. The feature check is a playtest pass or fail, not a compile or unit-test green. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests.

## proof

Inconclusive is not a pass. A compile, an editor play click, and a unit-test green are not a ship verdict, including for `/gdp5-playtest-feature`. Feel and fun are not checkable oracles like logs or packed smoke. Do not treat physics as deterministic unless the project has a documented, proven exception. Unattended loops stay off until `verify-<game>` has a documented drive path that has been proven once. Once that path exists, the main agent and `playtester` may run the playtest and the feature, feel, fun, and perf eval without a human. Player-eval-only proof does not enable unattended loops. A full pass of the main-thread playtest set is when `/gdp5-playtest-feature`, `/gdp5-playtest-system`, `/gdp5-playtest-feel-fun`, and `/gdp5-playtest-perf` all passed. Only `/gdp5-playtest-eval-full` with `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, `/gdp5-playtest-feature`, `/gdp5-playtest-feel-fun`, and `/gdp5-playtest-perf` all passing is a full eval pass. A failed or unfixable check is still not a pass, but it does not stop `/poteto-mode`. Return to the already-running pstack playbook, and leave the game working, following the go-on rules above. A return after cannot playtest, or after the main-thread playtest set without a full pass of that set, is not a verified task. Before you release the game, run `/gdp6-eval-edit-ultimate`.
```

For Godot, `<inventory_objects>` is nodes, scenes, and scripts; the place-and-tune document is a scene; `<reusable_instance>` is instance. The inventory file lists reusable nodes and scenes.

## write the systems map

Create `.cursor/gdpstack/systems-map/` in the game project if needed, and create an empty `leaves/` inside it if that folder is missing. Write or update `.cursor/gdpstack/systems-map/systems-map.md`. Setup of a new project starts as a single file (index and entries together) at that root path, never in `leaves/`. If a type tree already exists in that folder, do not wipe it; keep that shape and add missing entries there. If only the old root `.cursor/gdpstack/systems-map.md` still sits beside the folder, do not wipe it and do not migrate during setup; `/gdp3-update-system-map` owns moving it into the folder. Do not split or merge during setup; `/gdp3-update-system-map` owns migration to the type tree.

Walk the whole project carefully. List every distinct system that already exists, not a sample, and not only the ones already shared. A distinct feature is a system even if it currently lives in one object script or has only one user. Still list it.

If the file already exists, do not wipe it. Keep existing entries, and add any system you find in the project that is missing. Fill or correct Where, Interface, Users, Variants, and Exceptions from what you observe.

Use this shape:

```markdown
# Systems map

Every system in this project must appear in the index below. Add a new system here before you implement it. If you find a system in the project that is not listed, add it.

## Index

- SystemName

## SystemName

- Where:
- Interface:
- Users:
- Variants:
- Exceptions:
```

An incomplete map is not done. Do not finish setup until the index includes every system you found.

## write the inventory

Write or update `.cursor/gdpstack/inventory/inventory.md`. Create `.cursor/gdpstack/inventory/` if needed, and create an empty `leaves/` inside it if that folder is missing. Setup of a new project starts as a single file (index and entries together) at that root path, never in `leaves/`. If a type tree already exists in that folder, do not wipe it; keep that shape and add missing entries there. If only the old root `.cursor/gdpstack/inventory.md` still sits beside the folder, do not wipe it and do not migrate during setup; `/gdp3-update-inventory` owns moving it into the folder. Do not split or merge during setup; `/gdp3-update-inventory` owns migration to the type tree.

Walk the whole project carefully. List every reusable object that already exists, not a sample, and not only the ones already extracted or already shared. In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. If an object is used more than once, or is built to be instanced, it is a reusable object and must be listed, even if it still lives in only one place.

If the file already exists, do not wipe it. Keep existing entries, and add any reusable object you find in the project that is missing. Fill or correct Where, What it is, Users, Variants, and Exceptions or notes from what you observe.

Use this shape:

```markdown
# Inventory

Every reusable object in this project must appear in the index below. Add a new reusable object here when you create it. If you find a reusable object in the project that is not listed, add it.

## Index

- ObjectName

## ObjectName

- Where:
- What it is:
- Users:
- Variants:
- Exceptions:
```

An incomplete inventory is not done. Do not finish setup until the index includes every reusable object you found.

## after the rule, map, and inventory are written

Tell the user the path of the rule, the path of the systems map, and the path of the inventory, that all are project-local, and which adapter matched, or that the engine is unknown and was bound from the project. Say that the systems map must list every system, that every new system must be added there, and that the inventory must list every reusable object. Say that the inventory is entered at `.cursor/gdpstack/inventory/inventory.md`, and the systems map at `.cursor/gdpstack/systems-map/systems-map.md`. Point them to `docs/2-map-storage.md` for how the three maps are stored. Say if you had to ask anything. Offer `/gdp1-setup-proj-verify` next. Do not run that skill unless they ask. Do not invent a Cursor plugin install click-path.

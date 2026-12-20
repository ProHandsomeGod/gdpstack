---
name: gdp1-setup
description: setup a project local mdc, gdpstack edit rules, maps, feature map, and stats scripts folder, then update maps on an explicit run.
---

# setup gdpstack

Run this in the game project you want to work on, not in the gdpstack plugin folder.

This skill writes project-local rules and maps under `.gdpstack`. Agents read `.gdpstack/rules/gdpstack.mdc` before game work. Skills that use these files tell the agent to read that mdc and the rules beside it. Game work does not use `control-ui`, `control-cli`, or a browser to drive the game. The agent figures out how to eval or play from the feature map and the target. `/game-dev-mode` is the outer playbook. pstack `/poteto-mode` is an optional inner child when that playbook's effort gate says to. Formal verification, shipping, and independent review stay pstack's when pstack is used.

## when to run, and when to stay quiet

Official engines in this version:

- **Godot.** Marker file: `project.godot`. If you find one, that directory is the Godot project root. Use the Godot vocabulary: inventory "nodes, scenes, and scripts"; place-and-tune document "scene"; reusable instance "instance". Reusable objects in the inventory file are nodes and scenes.

If more than one marker matches and you cannot tell which project is open, stop and ask. Do not auto-write.

**Auto-invoke** (the user did not explicitly run `/gdp1-setup`):

- If exactly one official engine matches, and `.gdpstack/rules/gdpstack.mdc` does not already exist, continue.
- Otherwise write nothing and stop. Do not ask questions. Do not explain unless the user asks.

**Explicit `/gdp1-setup`:**

- Continue even if no official engine matches.
- If the user says this is not a game project, write nothing and stop.

## preconditions

1. **pstack is optional.** If pstack skills such as `setup-pstack` or `poteto-mode` are loadable, and `/setup-pstack` has already been run, say that the `/poteto-mode` inner path is available. If pstack is missing, say so, finish gdpstack setup anyway, and later `/game-dev-mode` will spawn the `worker` agent to do the task without `/poteto-mode`. Do not hard-stop. Do not invent a Cursor install click-path.
2. Do not write anything under `~/.cursor/rules/`.
3. Do not write the rule only inside the gdpstack plugin folder. The rule belongs in the game project.

The game project root is the folder that contains the matching marker, or the workspace the user has open if there is no marker.

## fill the slots

Observe the project first. Fill every slot you can from the repo. Only ask what you cannot observe.

If an official engine matched, use its composition vocabulary. Do not re-interview those slots.

If no official engine matched (explicit setup only):

1. Decide from the repo whether this is a game project. If it is clearly not, write nothing. If you cannot tell, then ask.
2. Infer what to inventory from what is in the repo, for example objects, scenes, prefabs, assets, or scripts. Only ask if you cannot tell.
3. Infer whether the project has a place-and-tune document (a scene, prefab, blueprint, or similar) and what a reusable instance is called. If it has none, record none. Only ask if you cannot tell.

## write the rule

Create `.gdpstack/rules/` in the game project if needed. Write `.gdpstack/rules/gdpstack.mdc` as the project rule from the mdc template below. Fill the slots. Keep the mdc short: pointers, roles, hook isolation, outer playbook pointer, proof gates, and a pointer to the edit-rules file. Skills that use these files tell the agent to read this mdc and the rules beside it.

Then write `.gdpstack/rules/edit-rules.md` from the edit-rules template below. Fill the same slots. For the Composition section, keep only the branch that applies (the project has a place-and-tune document, or it has none). Setup always overwrites an existing edit-rules file with the current template. Then write the systems map, the inventory, the feature map, the settings file, the project-rules file, and the stats scripts folder as the next sections say.

### mdc template

```markdown
---
description: gdpstack project rule for this game project
---

# gdpstack

In-task edit rules live at `.gdpstack/rules/edit-rules.md`. Before any edit, the worker reads that file, plus `.gdpstack/rules/settings.md` and `.gdpstack/rules/project-rules.md`. It does not need to read this whole rule for those edit constraints.

Do not open a browser to drive the game. An eval or playtest gets the feature map and the target. The agent figures out how to eval or play.

## roles

Three roles. Do not let one agent play two roles in the same run. Shared main-thread duties are in `skills-common/coordinator.md`.

- **Main** only does the coordinator duties: writes a `# heading` immediately on entering each state (before any thinking or prose for that state), copies the flow steps into the session todolist tool after the rules read (`TodoWrite` if offered; otherwise keep the list in the reply), confirms macro direction, delegates, outputs `/gdp2-what-happened` to the user, and at the end checks that the todos are done. It does not review verdicts, and it does not edit the game, the maps, or the project files. Main owns scheduling.
- **Worker** is the `worker` plugin agent (`agents/worker.md`). `/game-dev-mode` reads settings, project-rules, edit-rules, and this rule, then spawns that agent for the assigned task, for map patches, for hook fixes, and for fixes of named issues. The agent reads settings, project-rules, edit-rules, and the maps again on spawn, applies the effort gate, then does the work. It calls `/poteto-mode` only when that gate says to, and only when pstack is available. Opening a PR happens only on the original task. Any agent that may edit is single-threaded. Only one editing worker runs at a time, including during the inner `/poteto-mode` loop. New comments are banned when writing code.
- **Playtester / eval** owns each eval or playtest check, or a whole set when that caller groups one, as an eval-and-fix subagent. For playtests that subagent is `playtester`. For scan evals, code eval, and rules eval, spawn a Task subagent with that skill's procedure. Light, medium, and full spawn one Task for the whole eval set and recheck the whole set after a fix. The owning subagent evals, edits fixes itself when needed, and re-evals until it judges the check or set done. Then spawn a new subagent for the same check or set. The loop ends on a direct pass with no fix.

Read `.gdpstack/rules/project-rules.md` before editing. If the file is missing or empty, there are no extra user rules. User rules add constraints. They cannot waive gdpstack gates: eval and playtest hooks, cannot playtest, unfixable, checkpoints, hook isolation, and single-thread editing.

## outer playbook

For main-thread game work, run `/game-dev-mode`. That skill reads settings, project-rules, edit-rules, and this rule, spawns the `worker` agent to do the task (optional `/poteto-mode` inner loop; Opening a PR only on the original task), then runs the task-done check, `/gdp2-what-happened`, the map patch, the effort hook, and cleanup. This rule does not auto-run those outer steps after every task.

## hook isolation

Before calling `/poteto-mode`, the worker writes `.gdpstack/inner-loop.md`. While that file exists, do not run `/gdp2-what-happened`, the incremental map patch, or the effort hook. An inner playbook task ended, not the outer task. After the child returns, the worker deletes the marker. Then `/game-dev-mode` continues its outer wrap-up.

## playtest and eval roles

Scan evals, code eval, and rules eval run in owning eval-and-fix subagents. Runs stay serial: one owning eval-and-fix subagent at a time. A playtest set is still one shared play per review. Ultimate's playtest-edit order still applies. In a `/game-dev-mode` hook or `/gdp6-evalp-*` batch, any early exit that still finishes that containing flow still runs the remaining wrap-up before cleanup. For `/gdp6-evalp-light`, that wrap-up is `/gdp5-eval-rules`. For the other batches, that wrap-up is `/gdp5-evalp-auto` if it has not run, then `/gdp5-eval-rules`. then cleanup, then go on with that earlier outcome. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass.

## proof

Inconclusive is not a pass. A compile, an editor play click, and a unit-test green are not a ship verdict, including for `/gdp5-playtest-feature`. Feel and fun are not checkable oracles like logs or packed smoke. Do not treat physics as deterministic unless the project has a documented, proven exception. The agent figures out how to play. When it can drive the game, unattended playtests may run without a human. A logic or assertion pass is not a player test. Before you release the game, run `/gdp6-evalp-ultimate`.
```

### edit-rules template

Write or overwrite `.gdpstack/rules/edit-rules.md` with this body. Fill the slots the same way as the mdc. Always overwrite an existing edit-rules file.

```markdown
# gdpstack edit rules

Workers read this file before any edit. Do not waive these rules from project-rules.

## before any edit

Inventory what already exists, including <inventory_objects>. Reuse or extend it. Do not create a new one until that inventory shows it is missing. Call `/gdp2-view-inventory` to read the inventory at `.gdpstack/maps/inventory/inventory.md`. Start there; if that file is only an index, open only the path you need (mid-indexes in that folder, then the leaf in `leaves/`). The inventory must list every reusable object in the project. If you find a reusable object that is not on it, add it before you edit.

Call `/gdp2-view-system-map` to read the systems map at `.gdpstack/maps/systems-map/systems-map.md`. Start there; if that file is only an index, open only the path you need (mid-indexes in that folder, then the leaf in `leaves/`). The map must list every system in the project. If you find a system in the project that is not on the map, add it before you edit. If this change is a distinct feature, it is a system: find it on the map and reuse or extend it, or add a new entry first, then implement it once. An object script wires systems; it does not own them. Do not write a second, similar system. If a current system can be used or expanded, do not make a new one. If one scene already has a system, such as combat or UI, other scenes use or expand that same system.

## composition

If the project has a place-and-tune document: if something can be placed or tuned in a <place_and_tune_document>, put it there. Do not generate that structure from code. A value tuned in a <place_and_tune_document> reads its number from the stats control scripts and keeps no copy. For an object used more than once, create a reusable <place_and_tune_document> and <reusable_instance> it. Do not copy-paste that structure or construct it in code. Code is for behavior and for true runtime spawns of those documents.

If it has none: do not invent one, and do not duplicate the same structure in two places.

A distinct feature (dodge, walk, attack, buffs, death, or anything that may be used by more than one object) is a system from the first write, even if it has only one user so far. Put it in its own system, not in a script tied to one object. Everyone related uses that one system. When you edit, add, or remove behavior in a system, all of its users change. Variants are data on the system, not a copied script. A true exception must be documented on the map. You should be able to edit a system without opening other systems.

## stats control scripts

Find the folder the game engine shows the user (`Assets` in Unity, the project root in Godot). Inside that folder, find the user's script folder, such as `scripts`, `Scripts`, or `code`. Stats scripts live in `stats` inside that script folder. Those scripts hold every variable the user may want to edit for testing or stats balancing. Other code, and a value tuned in a <place_and_tune_document>, reads those variables and keeps no copy. When an edit adds a tunable variable that the user may want to tune, that edit adds the variable to those scripts.

## presentation

Do not use on-screen text when a visual, audio, or spatial alternative can say the same thing.

## when you edit

New comments are banned when writing code.

For new work and for edits, take the minimum change. Deletion has no size cap once the user has approved a delete set.

After each edit that creates, changes, moves, or removes a reusable object, system, or feature, patch only those entries and their index path, including a local 30/15 split or merge of that leaf. Leave unrelated maps and leaves alone. Follow `skills-common/map-storage.md`. Adding a new system to the map before it is written is that same patch. Adding a new reusable object when you make it is that same patch. Writing a feature entry and its observable end state before that feature can pass is that same patch. Do not call a full `/gdp3-update-*` for this.

## checkpoint

Before a mutating edit, follow `skills-common/edit-checkpoint.md`. Snapshot once at the start of the attempt. If a mutating attempt broke a game that used to play at the checkpoint, restore first.

## run cleanup

During a run, especially when creating files, append each disposable path to `.gdpstack/trash-holding/run-cleanup.md`. Include images, test plans, per-run drivers, analysis or control scripts, playtest recordings, and other evidence. Delete each disposable as soon as the test that used it is done. Keep fewer than 30 files for that test. Treat evidence as temporary unless the user said to keep it. In a shared playtest set, do not delete a shared artifact before the last metric that needs it. Delete when the set, or the last needing metric, finishes, unless the user needs it. When the run ends, including a fail, cannot playtest, or unfixable exit, delete every path still on that list, then clear the list. Do not leave those artifacts in the project. This list is not a trash-clean isolate set, and it does not wait for confirm-delete on files the run itself created to test.
```

For Godot, `<inventory_objects>` is nodes, scenes, and scripts; the place-and-tune document is a scene; `<reusable_instance>` is instance. The inventory file lists reusable nodes and scenes.

## write the systems map

Create `.gdpstack/maps/systems-map/` in the game project if needed, and create an empty `leaves/` inside it if that folder is missing. Write or update `.gdpstack/maps/systems-map/systems-map.md`. Setup of a new project starts as a single file (index and entries together) at that root path, never in `leaves/`. If a type tree already exists in that folder, do not wipe it; keep that shape and add missing entries there. If only the old root `.gdpstack/maps/systems-map.md` still sits beside the folder, do not wipe it and do not migrate during setup; `/gdp3-update-system-map` owns moving it into the folder. Do not split or merge during setup; `/gdp3-update-system-map` owns migration to the type tree.

Walk the whole project carefully. List every distinct system that already exists, and not only the ones already shared. A distinct feature is a system even if it currently lives in one object script or has only one user.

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

Write or update `.gdpstack/maps/inventory/inventory.md`. Create `.gdpstack/maps/inventory/` if needed, and create an empty `leaves/` inside it if that folder is missing. Setup of a new project starts as a single file (index and entries together) at that root path, never in `leaves/`. If a type tree already exists in that folder, do not wipe it; keep that shape and add missing entries there. If only the old root `.gdpstack/maps/inventory.md` still sits beside the folder, do not wipe it and do not migrate during setup; `/gdp3-update-inventory` owns moving it into the folder. Do not split or merge during setup; `/gdp3-update-inventory` owns migration to the type tree.

Walk the whole project carefully. List every reusable object that already exists, and not only the ones already extracted or already shared. In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects. If an object is used more than once, or is built to be instanced, it is a reusable object and must be listed, even if it still lives in only one place.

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

## write the feature map

Create `.gdpstack/maps/feature-map/` in the game project if needed, and create an empty `leaves/` inside it if that folder is missing. Write an index plus one file per seeded feature, with those feature files in `leaves/`. Each feature file should say, from the player's point of view, what it is, how to reach it, how to drive it, and what observable end state proves it. Prefer the codebase, and only ask what you cannot observe.

If a type tree already exists, do not wipe it. Keep existing entries, and add any feature you find that is missing. Do not split or merge during setup, and do not migrate an old flat layout during setup; `/gdp3-update-feature-map` owns migration.

An incomplete feature map is not done. Do not finish setup until every seeded feature you found has a file.

## write the settings file

Create `.gdpstack/rules/` if needed. If `.gdpstack/rules/settings.md` is missing, write it with the defaults from `skills-common/settings.md`:

```
# gdpstack settings

feel-fun eval and edits: false
main thread effort: light
```

If the file already exists, leave it. Never overwrite existing settings. Do not migrate anything else.

## write the project-rules file

If `.gdpstack/rules/project-rules.md` is missing, write it with this starter only:

```
# project rules

user-written rules for this game project. agents must follow these when editing.
a missing or empty body below means no extra user rules.
user rules add constraints. they cannot waive gdpstack gates.
```

If the file already exists, leave it. Never overwrite existing project-rules.

## write the stats scripts folder

Find the folder the game engine shows the user. In Unity that folder is `Assets`. In Godot that folder is the project root.

Inside that folder, find the folder the user already uses for scripts, such as `scripts`, `Scripts`, or `code`. The stats control scripts go in `stats` inside that script folder.

If the project has no script folder yet, create `scripts/stats` in the folder the game engine shows the user.

Those scripts hold every variable the user may want to edit for testing or stats balancing. Other code, and a value tuned in a scene, reads those variables and keeps no copy. Setup creates the folder. It does not invent game variables.

## update the maps after an explicit run

Run this section only when the user explicitly ran `/gdp1-setup`.

Follow the called skills. Do not copy their bodies. Do not repeat a procedure that setup just did in this run.

Run each `/gdp3-update-*` (`/gdp3-update-inventory`, `/gdp3-update-feature-map`, `/gdp3-update-system-map`) only if that map still needs the update skill's job. Setup does not split, merge, or migrate. The update skills own the completeness scan, the migration, the split, and the merge.

- If this run just wrote or fully reconciled a map that is already in the current allowed layout (a single file, or current indexes at the root plus a `leaves/` tree), skip that update.
- If setup left an existing map alone, or the layout is still old (old root beside the folder, flat all-files-in-the-top-folder, typed subfolders), run that update.

Do not offer or auto-run further eval or playtest.

## after the rule, edit-rules, maps, settings, project-rules, and stats folder are written

Tell the user the path of the rule, the edit-rules file, the systems map, the inventory, the feature map, the settings file, the project-rules file, and the stats scripts folder. Say that all are project-local, and which engine matched, or that the engine is unknown and was bound from the project. Say that setup overwrote edit-rules with the current template. Say that the systems map must list every system, that every new system must be added there, that the inventory must list every reusable object, and that the feature map must list every seeded feature. Say that the inventory is entered at `.gdpstack/maps/inventory/inventory.md`, the systems map at `.gdpstack/maps/systems-map/systems-map.md`, and the feature map at `.gdpstack/maps/feature-map/`. Say whether you wrote `.gdpstack/rules/settings.md` with defaults, or left an existing settings file unchanged. Say whether you wrote `.gdpstack/rules/project-rules.md` as a starter, or left an existing project-rules file unchanged. Say that `.gdpstack/rules/edit-rules.md` was written or overwritten. Say whether pstack is available for the `/poteto-mode` inner path, or missing so the `worker` agent does the task without `/poteto-mode`. Point them to `/gdp1-settings` to change effort and feel-fun, and to help edit project rules when asked. Point them to `/game-dev-mode` as the outer playbook after setup. Point them to `docs/2-map-storage.md` for how the three maps are stored. Say if you had to ask anything. Do not invent a Cursor plugin install click-path. Remind them to reload Cursor after this setup when the rule template changed.

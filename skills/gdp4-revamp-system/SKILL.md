---
name: gdp4-revamp-system
description: Revamp the current game so systems are distinct, written once, and used by everyone related, then refresh the systems map. Use for /gdp4-revamp-system, or when systems are tied to one object or forked.
---

# revamp system

Run this in the game project, not in the gdpstack plugin folder. This skill revamps the current game so systems are distinct, written once, and used by everyone related. It is not only an edit of the systems-map markdown.

Leave the game working. It launches and is playable. This is not a feature, feel, or fun pass by itself. If a playtest is needed after a structural change, the systems-map gate is `/gdp5-eval-system`, then `/gdp5-playtest-system`, then `/gdp5-playtest-feature`. Point to `/gdp6-evalp-full` when a full eval should run the evals and playtests together. Do not invent a new eval command.

When this skill is a distinct job (including when the user runs it alone), the invoking thread is main for that run and delegates the edit job to `worker`. Follow `docs/for-agent/coordinator.md`. Main does not do the long edit in-thread.

## before you edit

Call `/gdp2-view-system-map` to read the current index at `.cursor/gdpstack/systems-map/systems-map.md`. Understand both the single-file and the type-tree shapes in `docs/for-agent/map-storage.md`. If you need a specific system, start at the root index and open only the needed path (the leaf in `leaves/`). If it is missing or incomplete, call `/gdp3-update-system-map` first so you are working from a complete index. Call `/gdp2-view-inventory` if object composition is involved.

A new system must be added to the systems map before it is written. That is the incremental patch in `docs/for-agent/map-storage.md`: patch only those entries and their index path, including a local 30/15 split or merge of that leaf.

## goals

Refactor the game toward these systems goals:

- Distinct systems in a big project, and consistency between systems.
- You can edit a system without reading or editing other systems.
- Dodge, walk, attack, buffs, and features that may be used by multiple objects must not be written in a single script tied to a single object.
- Each feature is distinctly editable.
- Systems are written once; everyone related uses the same system; no multiple similar systems.
- Editing the attack mechanism means editing one system, and everyone's attack changes.
- When a system is edited, added, or removed, that affects all related things (not one mob type getting a death effect while others stay unchanged).

## revamp the game

Before this mutating attempt, take one snapshot. If the attempt breaks playability, roll back and retry per `docs/for-agent/edit-checkpoint.md`. Do not roll back a systems fail while the game still launches and is playable.

- A distinct feature is a system from the first write, even if it has only one user so far. Put it in its own system, not in a script tied to one object.
- Prefer a shared script, component, or resource that every user instances or references. Per-user differences are data on that system (a resource or exported properties), not a copied script.
- Object scripts only wire systems. Do not require a specific ECS framework.
- If a similar system already exists, wire that one. Do not write a second, similar system.
- A true exception must be documented on the map.
- You should be able to edit a system without opening other systems.

## after the edit

Call `/gdp2-what-happened` so the change table is presented (what changed, purpose, blast radius). If a checkpoint was restored, report only the changes that remain after the final tree is settled. Then patch affected systems-map entries and their index path, including a local 30/15 split or merge of that leaf. Follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-system-map` only when the systems map is missing, known-incomplete, or still on an old layout. If the edit also created or extracted reusable objects, patch those inventory entries the same way. Call a full `/gdp3-update-inventory` only when that map is missing, known-incomplete, or still on an old layout.

Show the updated systems map in your reply (the update skill already lists the index, not every leaf body). Say what you changed in the game. If a playtest is needed, point to `/gdp5-eval-system`, then `/gdp5-playtest-system`, then `/gdp5-playtest-feature`, or `/gdp6-evalp-full`.

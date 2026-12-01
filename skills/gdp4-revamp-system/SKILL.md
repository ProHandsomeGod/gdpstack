---
name: gdp4-revamp-system
description: Revamp the current game so systems are distinct, written once, and used by everyone related, then refresh the systems map. Use for /gdp4-revamp-system, or when systems are tied to one object or forked.
---

# revamp system

Run this in the game project, not in the gdpstack plugin folder. This skill revamps the current game so systems are distinct, written once, and used by everyone related. It is not only an edit of the systems-map markdown.

Leave the game working. It launches and is playable. This is not a feature, feel, or fun pass by itself. If a playtest is needed after a structural change, the systems-map gate is `/gdp5-eval-system`, then `/gdp5-playtest-system`, then `/gdp5-playtest-feature`. Or point to `/gdp5-playtest-eval-full` when the post-task or full test should run the evals and playtests together. Do not invent a new eval command.

## before you edit

Call `/gdp2-view-system-map` to read the current index at `.cursor/gdpstack/systems-map/systems-map.md`. Understand both the single-file and the type-tree shapes in `docs/skills-info/map-storage.md`. If you need a specific system, start at the root index and open only the needed path (the leaf in `leaves/`). If it is missing or incomplete, call `/gdp3-update-system-map` first so you are working from a complete index. Call `/gdp2-view-inventory` if object composition is involved.

A new system must be added to the systems map before it is written. If the map is split, add it to the right leaf in `leaves/` and to the index; `/gdp3-update-system-map` will split or merge as needed.

## goals

Refactor the game toward these systems goals:

- Distinct systems in a big project, and consistency between systems.
- Systems can be edited easily without needing to read or edit other systems.
- Dodge, walk, attack, buffs, and features that may be used by multiple objects must not be written in a single script tied to a single object.
- Each feature is distinctly editable.
- Systems are written once; everyone related uses the same system; no multiple similar systems.
- Editing the attack mechanism means editing one system, and everyone's attack changes.
- When a system is edited, added, or removed, that affects all related things (not one mob type getting a death effect while others stay unchanged).

## revamp the game

- A distinct feature is a system from the first write, even if it has only one user so far. Put it in its own system, not in a script tied to one object.
- Prefer a shared script, component, or resource that every user instances or references. Per-user differences are data on that system (a resource or exported properties), not a copied script.
- Object scripts only wire systems. Do not require a specific ECS framework.
- If a similar system already exists, wire that one. Do not write a second, similar system.
- A true exception must be documented on the map.
- You should be able to edit a system without opening other systems.

## after the edit

Call `/gdp2-what-happened` so the change table is presented (what changed, purpose, blast radius). Then call `/gdp3-update-system-map` so the systems map still lists every system, including every new one. If the edit also created or extracted reusable objects, call `/gdp3-update-inventory` so the inventory still lists every reusable object.

Show the updated systems map in your reply (the update skill already lists the index, not every leaf body). Say what you changed in the game. If a playtest is needed, point to `/gdp5-eval-system`, then `/gdp5-playtest-system`, then `/gdp5-playtest-feature`, or `/gdp5-playtest-eval-full`.

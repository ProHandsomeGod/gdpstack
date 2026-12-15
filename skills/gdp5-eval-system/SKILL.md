---
name: gdp5-eval-system
description: Read the game project and evaluate whether any system should be revamped so systems are distinct, written once, and used by everyone related. Use for /gdp5-eval-system, or when /gdp6-evalp-light, /gdp6-evalp-medium, /gdp6-evalp-full, or /gdp6-evalp-ultimate calls this skill. Architecture eval, not a playtest.
---

# eval system

When a multi-job caller runs this skill, the caller spawns a Task subagent that runs this eval as an eval-and-fix loop. Follow `docs/for-agent/coordinator.md` for communication. Scoped checks start at the index and open only the path they need; do not read whole map trees, including `leaves/`, unless this job needs them (completeness repair or a full-map reconcile may).

Run this in the game project, not in the gdpstack plugin folder. This skill is an architecture eval of systems. It is not a playtest, and not a compile. Do not revamp the game from this skill. If a revamp is needed, point to `/gdp4-revamp-system`.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

## read first

Call `/gdp2-view-system-map` to read the current index at `.cursor/gdpstack/systems-map/systems-map.md`. Understand both the single-file and the type-tree shapes. A scoped check starts at the index and opens only the path it needs. Completeness repair and a full-map reconcile may read the whole tree including `leaves/`. Also walk the project for distinct systems, including behavior that still lives in one object script.

The systems map must list every distinct system in the project, not a sample. Layout, split, and read rules are in `docs/for-agent/map-storage.md`. If the systems map is missing or incomplete, that is a named fail, not cannot playtest. Point to `/gdp3-update-system-map`, and do not silently pass.

Also check the layout against `docs/for-agent/map-storage.md`, including its named fails. "30 objects" here means systems. Do not invent an unused tree. Point to `/gdp3-update-system-map`, and do not silently pass. If `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, complete and repair the map with the same procedure as `/gdp3-update-system-map`, then continue this eval.

The project rule does not call this skill after a task. When this skill is run alone, or when the caller asked for the full map (a direct call of `/gdp6-evalp-full`, or a distinct `/gdp6-evalp-ultimate`), eval the whole project. If a caller names a narrower scope, including blast radius from `/game-dev-mode`, use that scope. Items outside it stay unevaled this run: name them, and do not treat them as passes.

Completeness and consistency (a missing system, a second similar system, similar-purpose systems that should be combined, a system tied to one object, or a change that does not apply to all users) is this skill's job. `/gdp5-playtest-system` playtests whether systems work in play. `/gdp5-playtest-feature` playtests features and observable end states, and may fail if the feature map is incomplete; it is not the systems architecture consistency gate.

## judge

Evaluate whether any system should be revamped. Judge against these systems goals:

- Distinct systems in a big project, and consistency between systems.
- Long-term, you can edit a system without reading or editing other systems.
- Dodge, walk, attack, buffs, and features that may be used by multiple objects must not be written in a single script tied to a single object.
- Each feature is distinctly editable.
- Systems are written once; everyone related uses the same system; no multiple similar systems.
- Editing the attack mechanism means editing one system, and everyone's attack changes.
- When a system is edited, added, or removed, that affects all related things (not one mob type getting a death effect while others stay unchanged).
- Consistency across systems: if two systems have a similar purpose, they should be combined, or one should use or expand the other. Do not keep parallel near-duplicates.

## verdict

Report what should be revamped: named systems, why, and the fork, object-tied, similar-purpose, or inconsistent evidence. A fail that is about combining or sharing systems must name those systems. A consistency or structure fail is a named fail, not cannot playtest. A worker then makes the minimum change.

If nothing needs a revamp, the systems map is complete, and the layout checks hold, this eval passes.

When this skill is run alone, do not start `/gdp4-revamp-system` unless the user asks. When `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` calls this skill, return the verdict so that caller can run `/gdp4-revamp-system` and loop. This skill has no default cap. Honor a cap only if the user or the outer caller declared one. Caps are in `docs/for-agent/verify-playtest.md`.

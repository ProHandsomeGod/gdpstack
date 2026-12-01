---
name: gdp5-eval-system
description: Read the game project and evaluate whether any system should be revamped so systems are distinct, written once, and used by everyone related. Use for /gdp5-eval-system, or when /gdp5-playtest-eval-full or /gdp6-eval-edit-ultimate calls this skill. Architecture eval, not a playtest.
---

# eval system

Run this in the game project, not in the gdpstack plugin folder. This skill is an architecture eval of systems. It is not a playtest, and not a compile. Do not yourself revamp the game from this skill. If a revamp is needed, point to `/gdp4-revamp-system`.

## Read first

Call `/gdp2-view-system-map` to read the current index at `.cursor/gdpstack/systems-map.md`. Understand both the single-file and the split-folder shapes. This skill may then read the whole tree when reconciling or checking completeness. Also walk the project for distinct systems, including behavior that still lives in one object script.

The systems map must list every distinct system in the project, not a sample. Layout, split, and read rules are in `docs/2-map-storage.md` in this plugin. If the systems map is missing or incomplete, that is a named fail, not cannot playtest. Point to `/gdp3-update-system-map`, and do not silently pass.

Also check the layout against `docs/2-map-storage.md`: every system is in exactly one type leaf (or the single file if that allowed shape is in use); the index matches the leaves (no dangling pointers, no orphans); 100-object / 40-object budgets are respected; type names are meaningful. Do not invent an unused tree. Named fails, not cannot playtest: numbered chunks; systems listed in a typed root; catch-all or meaningless type names; a leaf over 100 systems. Point to `/gdp3-update-system-map`, and do not silently pass. If `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` called this skill, complete and repair the map with the same procedure as `/gdp3-update-system-map`, then continue this eval.

When `/gdp5-playtest-eval-full` calls this skill on the main thread, only eval the blast radius that caller named. Items outside the radius stay unevaled this run: name them, and do not treat them as passes. When this skill is run alone, or when the caller asked for the full map (a direct call of `/gdp5-playtest-eval-full`, or `/gdp6-eval-edit-ultimate`), eval the whole project.

Completeness and consistency — a missing system, a second similar system, a system tied to one object, or a change that does not apply to all users — is this skill's job. `/gdp5-playtest-system` playtests whether systems work in play. `/gdp5-playtest-feature` playtests features and observable end states, and may fail if the feature map is incomplete; it is not the systems architecture consistency gate.

## Judge

Evaluate whether any system should be revamped. Judge against these systems goals:

- Distinct systems in a big project, and consistency between systems.
- Long-term: systems can be edited easily without needing to read or edit other systems.
- Dodge, walk, attack, buffs, and features that may be used by multiple objects must not be written in a single script tied to a single object.
- Each feature is distinctly editable.
- Systems are written once; everyone related uses the same system; no multiple similar systems.
- Editing the attack mechanism means editing one system, and everyone's attack changes.
- When a system is edited, added, or removed, that affects all related things (not one mob type getting a death effect while others stay unchanged).

## Verdict

Report what should be revamped: named systems, why, and the fork, object-tied, or inconsistent evidence. A consistency or structure fail is a named fail, not cannot playtest.

If nothing needs a revamp, the systems map is complete, and the layout checks hold, this eval passes.

When this skill is run alone, do not start `/gdp4-revamp-system` unless the user asks. When `/gdp5-playtest-eval-full` or `/gdp6-eval-edit-ultimate` calls this skill, return the verdict so that caller can run `/gdp4-revamp-system` and loop. This skill does not apply a three-round cap; that caller owns the cap.

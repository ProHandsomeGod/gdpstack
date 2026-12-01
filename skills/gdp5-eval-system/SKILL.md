---
name: gdp5-eval-system
description: Read the game project and evaluate whether any system should be revamped so systems are distinct, written once, and used by everyone related. Use for /gdp5-eval-system, or when /gdp6-eval-edit-ultimate calls this skill. Architecture eval, not a playtest.
---

# eval system

Run this in the game project, not in the gdpstack plugin folder. This skill is an architecture eval of systems. It is not a playtest, and not a compile. Do not yourself revamp the game from this skill. If a revamp is needed, point to `/gdp4-revamp-system`.

## Read first

Call `/gdp2-view-system-map` to read the current systems map at `.cursor/gdpstack/systems-map.md`. Also walk the project for distinct systems, including behavior that still lives in one object script.

The systems map must list every distinct system in the project, not a sample. If the systems map is missing or incomplete, that is a named fail, not cannot playtest. Point to `/gdp3-update-system-map`, and do not silently pass. If `/gdp6-eval-edit-ultimate` called this skill, complete the map with the same procedure as `/gdp3-update-system-map`, then continue this eval.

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

If nothing needs a revamp and the systems map is complete, this eval passes.

When this skill is run alone, do not start `/gdp4-revamp-system` unless the user asks. When `/gdp6-eval-edit-ultimate` calls this skill, return the verdict so that caller can run `/gdp4-revamp-system` and loop. This skill does not apply a three-round cap; that caller owns any declared cap.

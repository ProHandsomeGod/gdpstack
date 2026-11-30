---
name: gdp3-ultimate-check
description: Run a full pre-release check on a game project; every mapped feature, feel, fun, and the playable surfaces already documented in verify-<game>. Use for /gdp3-ultimate-check, "ready to release", "before shipping the game", or a full-map check. Calls /gdp2-feature-check, then /gdp2-feel-fun, then /gdp2-full-check. Loop on edits until all pass, or stop as not ready to release.
---

# ultimate check

Run this in the game project, not in the gdpstack plugin folder. This is the pre-release check. It is not the per-task eval. It does not replace pstack's Shipping playbook. It calls `/gdp2-feature-check`, then `/gdp2-feel-fun`, then `/gdp2-full-check`. Do not use a blast radius here. Check every mapped feature, and play the whole game flow on the last skill.

## Preconditions

Stop and write nothing if a check fails.

1. `.cursor/rules/gdpstack.mdc` exists. If not, tell the user to run `/gdp1-setup` first.
2. A generated `.cursor/skills/verify-*/SKILL.md` exists and has been proved once. If not, run `/gdp1-proj-verify-skills` first.

## What to check

Use `verify-<game>` on every playable surface that skill already documents, including a packed or exported surface when one is documented. Do not invent a surface, a store checklist, a legal check, or an engine API that the skill or an official adapter does not already document.

On those surfaces:

1. **Doctor.** The instance is worth driving.
2. **`/gdp2-feature-check`.** Call `/gdp2-feature-check` with the full map, not a blast radius. Follow that skill for the feature gate. Loop until the feature gate passes. Do not substitute a blast-radius pass.
3. **`/gdp2-feel-fun`.** After `/gdp2-feature-check` has finished, call `/gdp2-feel-fun`. Follow that skill for the feel and fun eval. Loop until feel and fun pass. Start this skill even if `/gdp2-feature-check` was unfixable or hit a declared cap; that is not a feature pass, and not a release pass. Do not start it if this run already exited for cannot playtest.
4. **`/gdp2-full-check`.** After `/gdp2-feel-fun` has finished, call `/gdp2-full-check` on the whole game flow and the full feature map. Follow that skill. Loop until feature, feel, and fun all pass. Start this skill even if `/gdp2-feel-fun` was unfixable or hit a declared cap; that is not a feel or fun pass, and not a release pass. Do not start it if this run already exited for cannot playtest.

Evidence is the playtest plus notes. You may not skip a check, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a release pass. Inconclusive is not a pass.

## Each round

Each called skill loops until its gate passes, or until it is unfixable or hits a declared cap. Each of its rounds is the main agent check plus a new sub-agent check. Do not skip a skill or a stage. If a skill is unfixable or hits a declared cap, go to the next skill. Only cannot playtest stops the check immediately; do not start later skills.

When you call those skills from this check, they loop until their gate passes. They do not apply their three-round caps, and they do not return to the pstack playbook. There is no default cap. If the user declared a cap when they called this command, this skill owns that cap.

## Loop until all pass

If any check fails, that skill fixes the named issues — one juice pass in that round if fun is weak (make it a lot more fun) — and continues its loop. After a fix, do not shrink the set to a blast radius. For a release check, unfixable is not a pass: go to the next skill, and do not call it a release pass.

If the failure is cannot playtest, that is an exit gate. Do not loop it as a feel or feature fail, and do not run the sub-agent stage. The game is not ready to release. That is not a soft pass. Leave the game working if you can. A missing drive path is not cannot playtest. If a playtest is possible, do it. A skip or missing notes is not an exit.

Loop until all checks pass. There is no default cap. If the user declared a cap when they called this command, each skill counts its own two-stage attempts against that cap. When a skill hits the cap, stop looping that skill and go to the next skill. Hitting the cap is not a pass for that skill. After the last skill, if every section passed, the release check passed. If any section was unfixable or hit the cap, the game is not ready to release. That is not a soft pass. Report what still failed. Leave the game working: it launches and is playable.

A missing drive path is not cannot playtest: unattended loops stay off, and a playtest can still run with a human. Do not claim an unattended release pass when there is no proved drive path, or when any shipped feature was unproved.

## After the check

Tell the user whether the release check passed, which surfaces you used, which features passed, which were unproved, and the feel and fun verdicts, including `/gdp2-full-check`. If it did not pass, list what is left and that the game is not ready to release.

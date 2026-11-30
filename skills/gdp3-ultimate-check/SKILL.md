---
name: gdp3-ultimate-check
description: Run a full pre-release check on a game project; every mapped feature, feel, fun, and the playable surfaces already documented in verify-<game>. Use for /gdp3-ultimate-check, "ready to release", "before shipping the game", or a full-map check. Loop on edits until all pass, or stop as not ready to release.
---

# ultimate check

Run this in the game project, not in the gdpstack plugin folder. This is the pre-release check. It is not the per-task eval. It does not replace pstack's Shipping playbook. It calls `/gdp2-feature-check` and `/gdp2-feel-fun`. Do not use a blast radius here. Check every mapped feature.

## Preconditions

Stop and write nothing if a check fails.

1. `.cursor/rules/gdpstack.mdc` exists. If not, tell the user to run `/gdp1-setup` first.
2. A generated `.cursor/skills/verify-*/SKILL.md` exists and has been proved once. If not, run `/gdp1-proj-verify-skills` first.

## What to check

Use `verify-<game>` on every playable surface that skill already documents, including a packed or exported surface when one is documented. Do not invent a surface, a store checklist, a legal check, or an engine API that the skill or an official adapter does not already document.

On those surfaces:

1. **Doctor.** The instance is worth driving.
2. **`/gdp2-feature-check`.** Call `/gdp2-feature-check` with the full map, not a blast radius. Follow that skill for the feature gate. Do not substitute a blast-radius pass.
3. **`/gdp2-feel-fun`.** After `/gdp2-feature-check` has passed both stages, call `/gdp2-feel-fun`. Follow that skill for the feel and fun eval. Do not start `/gdp2-feel-fun` if `/gdp2-feature-check` has not passed.

Evidence is the playtest plus notes. You may not skip a check, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a release pass. Inconclusive is not a pass.

## Each round

Each gdp3-ultimate-check round is doctor, then one `/gdp2-feature-check` call (full map, both stages), then one `/gdp2-feel-fun` call (both stages) if the feature gate passed. `/gdp2-feature-check` and `/gdp2-feel-fun` each run the main agent check plus a new sub-agent check. Do not skip a skill or a stage. If `/gdp2-feature-check` is not a pass, do not call `/gdp2-feel-fun` in this round.

When you call those skills from this check, they run one two-stage round and return the verdict here. They do not apply their three-round caps, and they do not return to the pstack playbook. This skill owns the outer loop.

## Loop until all pass

If any check fails, fix the named issues — one juice pass in that round if fun is weak (make it a lot more fun). Then start the next gdp3-ultimate-check round: doctor, `/gdp2-feature-check` on the full map, then `/gdp2-feel-fun` if the feature gate passed. After a fix, do not shrink the set to a blast radius.

If the failure is missing evidence, that is a proof fail. Do not loop it as a feel or feature fail, and do not run the sub-agent stage. Fix the proof path or get evidence, then start the check again.

Loop until all checks pass. Cap the loop at five rounds. Do not start a sixth. If all have not passed by then, the game is not ready to release. That is not a soft pass. Report what still failed. Leave the game working: it launches and is playable.

A missing drive path is not a proof fail by itself: unattended loops stay off, and a playtest can still run with a human. Do not claim an unattended release pass when there is no proved drive path, or when any shipped feature was unproved.

## After the check

Tell the user whether the release check passed, which surfaces you used, which features passed, which were unproved, and the feel and fun verdicts. If it did not pass, list what is left and that the game is not ready to release.

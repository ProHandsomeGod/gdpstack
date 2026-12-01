---
name: gdp5-playtest-eval-full
description: Eval and playtest everything in a game project; every current gdp5 eval and playtest, and every future one when added. Use for /gdp5-playtest-eval-full, when the gdpstack project rule runs the post-task eval, or when /gdp6-eval-edit-ultimate runs the final full test.
---

# playtest eval full

Run this in the game project, not in the gdpstack plugin folder. This skill playtests and evals everything: every current gdp5 eval and playtest skill, and every future gdp5 eval and playtest will be included here when added. The project rule calls only this skill after a `/poteto-mode` task. `/gdp6-eval-edit-ultimate` calls it as the final full test. A user can also run it alone.

Do not also auto-run the individual gdp5 skills as sibling steps on the main thread; this skill calls them. Those skills remain callable on their own.

The feature and systems playtests are a playtest pass or fail, not a compile or unit-test green. Feel and fun have no fixed rubric yet; judge those from the playtest. The inventory and systems evals are architecture evals, not playtests. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Inconclusive is not a pass. Headless is not visual proof.

## Callers and scope

- **Main thread (the project `.mdc`, after a `/poteto-mode` task):** unlike a direct call, only eval and playtest on the **blast radius**. Recompute the radius from the original task changes plus any edits made during this skill. If the change hits a shared primitive (input, the player, a save path, or a scene change), or the radius is uncertain, or the mapped set is small, use the full map instead. Items outside the radius stay untested this run: name them, and do not treat them as passes.
- **Direct call (the user invokes this skill):** **full map** / whole game, not a blast radius.
- **`/gdp6-eval-edit-ultimate` (final full test):** **full map**, same as a direct call, on every playable surface that caller already named. After a fix, do not shrink the set to a blast radius.

Tell each called skill which scope to use.

## Flow

Run these two phases, in this order. When a new gdp5 eval or playtest is added, include it in the matching phase: evals in the eval phase, playtests in the simultaneous playtest loop.

### 1. Eval inventory, then systems (sequential loop)

Cannot playtest is not a thing in the eval stage. An incomplete inventory, feature map, or systems map is a named fail, not cannot playtest: complete it with the same procedure as `/gdp3-update-inventory`, `/gdp3-update-feature-map`, or `/gdp3-update-system-map`, then continue the eval.

1. Call `/gdp5-eval-inventory` first, on this skill's scope. Follow that skill. If it says something should be revamped or otherwise fails, fix the named issues, including running `/gdp4-revamp-inventory` when that is the remedy, then re-eval that section. Loop until the inventory eval passes, or the round budget below applies.
2. Then call `/gdp5-eval-system`, on this skill's scope. Follow that skill. If it says something should be revamped or otherwise fails, fix the named issues, including running `/gdp4-revamp-system` when that is the remedy, then re-eval that section. Loop until the systems eval passes, or the round budget below applies. Start the systems eval even if the inventory eval did not pass; that is not an inventory pass, and not a full eval pass.

### 2. Playtest feature, system, and feel fun at the same time (simultaneous loop)

In each playtest round, run `/gdp5-playtest-feature`, `/gdp5-playtest-system`, and `/gdp5-playtest-feel-fun` together on this skill's scope: the same round, not sequential "feature must pass before system starts." Each called playtest skill runs one author-then-fresh-verifier round and returns its verdict. Do not let a called skill apply its own three-round cap or start the next playtest skill. Only both verdicts together are a pass inside each called playtest skill. Inconclusive is not a pass. Headless is not visual proof.

Collect named issues from all three, fix them (including `/gdp4-more-fun` when feel or fun fails), then re-run the three together. Recalculate the blast radius if a fix changed the game and this run is on the main thread. The playtest phase passes only when all three pass.

If this task or a fix adds or changes a feature, write or update that feature map entry and its observable end state before the feature playtest can pass. Call `/gdp2-view-inventory`, `/gdp2-view-feature-map`, and `/gdp2-view-system-map` to read the current indexes when needed.

## Rounds and when you may go on

Default cap is three rounds per section (the inventory eval loop, the systems eval loop, and the simultaneous playtest loop). If not all required parts have passed, run at least / up to 3 times, then stop looping that section. Do not start a fourth round of that section.

This cap is off when `/gdp6-eval-edit-ultimate` calls this skill. Then loop until the gates pass. There is no default cap. If the user declared a cap when they called `/gdp6-eval-edit-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict; that is not a pass, and not a release pass.

**A full eval pass** is only when `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, `/gdp5-playtest-feature`, and `/gdp5-playtest-feel-fun` all passed (and any future gdp5 eval or playtest this skill includes also passed).

**Go on to the next step** (on the main thread: return to the already-running pstack playbook, at the next step; do not restart `/poteto-mode` or the playbook from the first step) only if:

- `/gdp5-eval-inventory`, `/gdp5-eval-system`, `/gdp5-playtest-system`, and `/gdp5-playtest-feature` all passed, or
- cannot playtest happened in a playtest stage.

Feel-fun is part of the simultaneous playtest loop, and a full eval pass must include it. If feel-fun has not passed after the cap but inventory, system, and feature eval and playtest have, do not treat this skill as a full pass; still go on as not a pass, and leave the game working. If cannot playtest happens in a playtest stage, go on as cannot playtest, not as a pass. After 3 rounds without all required passes and without cannot playtest: not a pass; on the main thread still return to the already-running pstack playbook so work does not hang, leave the game working, not a feature or full pass. Do not stop `/poteto-mode`. If this skill was run alone, report the same verdicts and leave the game working. If `/gdp6-eval-edit-ultimate` called this skill, return the verdict to that caller; do not return to the pstack playbook from here.

A failed or unfixable section is not a pass. If a loop left the game broken, fix that first so it launches and is playable.

## Cannot playtest

Cannot playtest is an exit gate in a playtest stage only: no playable surface can be launched or observed, so you cannot judge. This check is not a pass. Do not loop it as a feature, systems, or feel fail, and do not run the sub-agent stage of a playtest that cannot start. Leave the game working if you can. Go on as cannot playtest, not as a pass, as the go-on rules above say. A missing drive path is not cannot playtest: unattended loops stay off, and the playtest can still run with a human or on a playable surface the agent can observe. If a playtest is possible, do it. A skip, missing notes, missing drive path, incomplete map, or consistency fail is not cannot playtest. If the agent does not know how to play, figure it out; if you cannot, this is cannot playtest / fail closed. Do not wait for a human to play.

## Bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The feature and systems playtests may use bullet-time when they have to. Feel and fun still need a real-time sample, or those judgments are not a pass.

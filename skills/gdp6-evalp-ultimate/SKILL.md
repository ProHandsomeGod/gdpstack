---
name: gdp6-evalp-ultimate
description: cross eval and playtest everything in a game project multiple times. eval-edit loop.
---

# evalp ultimate

Run this in the game project, not in the gdpstack plugin folder. This is the pre-release check and edit on a distinct call. `/game-dev-mode` also calls it after a task when main-thread effort is ultimate, then **blast-radius scoped**. A distinct user call stays a **full-map** pre-release check. It does not replace pstack's Shipping playbook.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Main does not run heavy work. Heavy work includes headless play, scan evals, and eval performance. Main does not rerun a headless check after a subagent returns. A direct pass from a subagent is enough. Follow the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. For playtests, the owning subagent is `playtester`. For scan evals, eval performance, code eval, and rules eval, spawn a Task subagent with that skill's procedure. Ultimate's map update stage still spawns `worker`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Auto evalp`
- `# Eval rules`
- `# Eval playtest full`
- `# Final todo & conclusion`

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase. Include `/gdp5-evalp-feel-fun` and `/gdp4-more-fun` only when the feel-fun setting is true.

Keep this skill's order. Do not skip ahead. Runs stay serial: one owning eval-and-fix subagent at a time. Follow the control chain in `docs/for-agent/verify-playtest.md`. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks. This gdp6 caller owns the eval-then-revamp-then-eval loop.

The flow, in this order:

1. Inventory eval.
2. Systems eval.
3. Update the feature map, the inventory, and the systems map.
4. Non-play eval parts, one by one: feel-fun desk review when feel-fun is on, logic code-logic eval, eval performance, code eval.
5. Playtests, one by one: feature, system, feel-fun when on, visual, logic, performance.
6. Auto evalp.
7. Rules eval.
8. Full evalp.

Do not run code eval and rules eval again after the extra full evalp. After each edit section that changed something (a revamp, a named fix, or `/gdp4-more-fun`), call `/gdp2-what-happened` before you continue, and name which eval or playtest the table belongs to. If that section did not edit, skip it or let that skill say nothing was edited and stop. Do not change section order. When this run is blast-radius scoped from `/game-dev-mode`, recompute the blast radius after every edit, including edits inside eval and playtest loops.

## callers and scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it. Pass that scope to each skill this skill calls.

Defaults when no scope is declared:

- **Direct call (the user invokes this skill), no declared scope.** **Full map** / whole game, not a blast radius. This is the release check.
- **`/game-dev-mode` at ultimate effort (after the outer task).** **Blast radius.** Recompute the radius after every edit, including edits inside eval and playtest loops. Items outside the radius stay untested this run: name them, and do not treat them as passes.

Tell each called skill which scope to use, including a user-declared scope when one was given.

## what to check

Use `verify-<game>` on every playable surface that skill already documents, including a packed or exported surface when one is documented. Do not invent a surface, a store checklist, a legal check, or an engine API that the skill or an official adapter does not already document.

On those surfaces:

1. **Inventory eval.** Spawn a Task subagent that runs `/gdp5-eval-inventory` as an eval-and-fix loop. If it says revamp, that subagent runs `/gdp4-revamp-inventory` in the same run, then re-evals. Loop until a direct pass, unfixable, or a declared cap. An incomplete inventory during this eval is a named fail, not cannot playtest: the owning eval subagent completes the index, then continues.
2. **Systems eval.** Spawn a Task subagent that runs `/gdp5-eval-system` as an eval-and-fix loop. If it says revamp, that subagent runs `/gdp4-revamp-system` in the same run, then re-evals. Loop until a direct pass, unfixable, or a declared cap. Start the systems loop even if the inventory section was unfixable or hit a declared cap; that is not an inventory pass, and not a release pass. After a revamp, leave the game working: it launches and is playable. An incomplete systems map during this eval is a named fail, not cannot playtest: the owning eval subagent completes the index, then continues.
3. **Update the maps.** After the inventory and systems evals, even if a section was unfixable or hit a declared cap, spawn `worker` to call `/gdp3-update-feature-map`, `/gdp3-update-inventory`, and `/gdp3-update-system-map` so all three indexes list every item in the project. Then continue.
4. **Non-play eval parts, one by one.**
   - Fun desk review: if the feel-fun setting is true, spawn a Task subagent that runs the desk-review loop of `/gdp5-evalp-feel-fun`. Follow that skill for the desk review only. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass. If the feel-fun setting is false, skip this section.
   - Spawn a Task subagent that runs the code-logic eval stage of `/gdp5-evalp-logic`. Follow that skill for the code-logic eval only. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass.
   - Spawn a Task subagent that runs `/gdp5-eval-performance`. Follow that skill. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass.
   - Spawn a Task subagent that runs `/gdp5-eval-code`. Follow that skill. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass.
5. **Playtests, one by one.** Keep this skill's playtest-edit order. Then the playtest-and-edit loops, in this order:
   - Spawn `playtester` to run `/gdp5-playtest-feature` on this skill's scope (full map on a distinct call; blast radius when `/game-dev-mode` at ultimate called this skill). Follow that skill for the feature gate, including feature map completeness. Systems architecture consistency is `/gdp5-eval-system`. On fail, the owning subagent edits fixes in the same run and re-evals. Follow the eval-and-fix loop until a direct pass for the feature gate.
   - Spawn `playtester` to run `/gdp5-playtest-system` on all playable, visible, hearable, and otherwise observable systems in this skill's scope. Follow that skill. On fail, the owning subagent edits fixes in the same run and re-evals. Follow the eval-and-fix loop until a direct pass for the systems playtest. Start this skill even if `/gdp5-playtest-feature` was unfixable or hit a declared cap; that is not a feature pass, and not a release pass. Do not start it if this run already exited for cannot playtest.
   - Fun playtest: if the feel-fun setting is true, spawn `playtester` to run the playtest loop of `/gdp5-evalp-feel-fun` as an eval-and-fix loop. Follow that skill for the feel and fun playtest. On fail, the owning `playtester` runs `/gdp4-more-fun` and named feel or fun fixes in the same run, then re-evals. Follow the eval-and-fix loop until a direct pass for feel and fun. Start this skill even if `/gdp5-playtest-system` was unfixable or hit a declared cap; that is not a systems playtest pass, and not a release pass. Do not start it if this run already exited for cannot playtest. If the feel-fun setting is false, skip this section and `/gdp4-more-fun`, and go to the visual playtest.
   - Spawn `playtester` to run `/gdp5-playtest-visual` after feel-fun, and before logic. If feel-fun is off, run it after system and before logic. Follow that skill for the visual gate as an eval-and-fix loop. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass for the visual gate. Start this skill even if the previous playtest section was unfixable or hit a declared cap; that is not a pass of that section, and not a release pass. Do not start it if this run already exited for cannot playtest. Headless is not visual proof.
   - Spawn `playtester` to run the logic playtest stage of `/gdp5-evalp-logic` on this skill's scope. Follow that skill for the logic playtest as an eval-and-fix loop. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass. Start this skill even if the previous playtest section was unfixable or hit a declared cap; that is not a pass of that section, and not a release pass. Do not start it if this run already exited for cannot playtest. This section is not gated by the feel-fun setting. Do not route a logic fail through `/gdp4-more-fun`.
   - Spawn `playtester` to run `/gdp5-playtest-performance` on this skill's scope. Follow that skill for the performance gate as an eval-and-fix loop. On fail, the owning subagent edits fixes in the same run and re-evals until a direct pass for the performance gate. Start this skill even if the previous playtest section was unfixable or hit a declared cap; that is not a pass of that section, and not a release pass. Do not start it if this run already exited for cannot playtest. This section is not gated by the feel-fun setting.
6. **Auto evalp.** Under `# Auto evalp`, spawn an owning eval-and-fix subagent for `/gdp5-evalp-auto` on this skill's scope. Follow that skill. Pass minimal input only. Loop until a direct pass, unfixable, cannot playtest, or a declared cap. Start this skill even if a previous playtest section was unfixable or hit a declared cap. After cannot playtest during the distinct playtests above, still run auto evalp when the containing flow continues.
7. **Rules eval.** Under `# Eval rules`, spawn a Task subagent that runs `/gdp5-eval-rules` as an eval-and-fix loop. Follow that skill and `docs/for-agent/verify-playtest.md`. Loop until a direct pass, unfixable, or a declared cap.
8. **Full evalp.** Under `# Eval playtest full`, call `/gdp6-evalp-full` as the final full test. Nested `/gdp6-evalp-full` inherits this skill's scope: full map on a distinct call; blast radius when `/game-dev-mode` at ultimate called this skill; or a user-declared scope when one was given. Follow that skill. There is no default cap. On fail, that nested skill runs its own eval-and-fix loops until a direct pass. Start this skill even if `/gdp5-eval-rules` was unfixable or hit a declared cap; that is not a rules pass, and not a release pass. Do not start it if this run already exited for cannot playtest. Do not run code eval and rules eval again after this nested full.

Evidence is the playtest plus notes. You may not skip a check, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a release pass. Inconclusive is not a pass.

## each round

Each called skill loops until a direct pass, unfixable, or a declared cap. Each playtest skill uses the eval-and-fix loop with `playtester`. Follow `docs/for-agent/verify-playtest.md`. Do not skip a skill or a stage that this run includes. If a skill or section is unfixable or hits a declared cap, go to the next step. After cannot playtest, do not start later distinct playtest skills. Any early exit that still finishes this containing flow still runs `/gdp5-evalp-auto` if it has not run, then `/gdp5-eval-rules` if it has not run, then nested `/gdp6-evalp-full` when that step still applies, then cleanup, then go on with that earlier outcome. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. Nested `/gdp6-evalp-full` runs its own wrap-ups. That does not add another code eval or rules eval after it for this skill.

When you call those skills from this check, they loop until their gate passes. They return verdicts to this skill; they do not finish the outer wrap-up on their own. There is no default cap in any calling situation. If the user declared a cap when they called this command, this skill owns that cap.

## loop until all pass

If any check fails, the owning eval-and-fix subagent for that skill or section fixes the named issues (for fun, `/gdp4-more-fun` and named feel or fun fixes, only when feel-fun is in the set) and continues its loop. Do not fix named issues on main. After a fix on a distinct full-map release check, do not shrink the set to a blast radius. When this run is already blast-radius scoped from `/game-dev-mode`, keep that scope and recompute it after every edit. For a release check, unfixable is not a pass: go to the next step, and do not call it a release pass.

If the failure is cannot playtest, that is an exit gate for later distinct playtest stages. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Early exits still follow the each-round wrap-up above. The game is not ready to release. That is not a soft pass. Leave the game working if you can. Do not claim an unattended release pass when there is no proved drive path, or when any shipped feature was unproved.

Loop until all checks pass. There is no default cap. If the user declared a cap when they called this command, each section counts its own attempts against that cap. When a section hits the cap, stop looping that section and go to the next step. Hitting the cap is not a pass for that section. After the last skill, the release check passes only if every section this run included passed. That means the inventory eval, the systems eval, the non-play evals, all playtest sections (feature, systems, feel and fun when that section ran, visual, logic, performance), auto evalp, rules eval, and full. If any section was unfixable or hit the cap, the game is not ready to release, even if later sections passed. That is not a soft pass. Report what still failed. Leave the game working: it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. Print every what-happened row from the whole run. Columns stay what changed, purpose, and blast radius. Rows stay in run order, tables separated by section sub headings. Keep the per-stage tables. Then run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## after the check

Tell the user whether the release check passed and which surfaces you used. Speak simply and concisely. Report the inventory eval and systems eval verdicts, which features and systems passed, and which were unproved. Report the inventory, feature map, and systems map completeness and consistency verdicts. Report the feel and fun verdicts when that section ran, the logic verdict, the performance verdict, auto evalp, and `/gdp6-evalp-full`. If feel-fun was skipped because the setting is false, say so. If it did not pass, list what is left and that the game is not ready to release.

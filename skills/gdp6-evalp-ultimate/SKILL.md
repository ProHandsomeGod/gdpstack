---
name: gdp6-evalp-ultimate
description: Run a full pre-release eval and edit on a game project; inventory and systems eval-revamp, updated maps, then playtest of features, systems, feel and fun when that setting is true, then visual, then logic, then perf, a full test, then code eval last. Use for /gdp6-evalp-ultimate, "ready to release", "before shipping the game", a full-map check, or when the main thread at ultimate effort runs this after a task. Loop on edits until all pass, or stop as not ready to release.
---

# evalp ultimate

Run this in the game project, not in the gdpstack plugin folder. This is the pre-release check and edit on a distinct call. `/game-dev-mode` also calls it after a task when main-thread effort is ultimate, then **blast-radius scoped**. A distinct user call stays a **full-map** pre-release check. It does not replace pstack's Shipping playbook.

This is a multi-job flow. The invoking thread is main. Follow `docs/for-agent/coordinator.md` for main-thread duties, headings, spawn brief, communication, and outputs. Orchestration stays on this thread as coordination only. Fixes spawn `worker`. The calling skill runs author play and scan evals. Fresh play goes to `playtester`. Ultimate's map update stage also spawns `worker`.

## headings

Write these headings immediately on entering each state, before any thinking or prose for that state, in this order:

- `# Settings and rules`
- `# Todo`
- `# Eval [what]` or `# Eval x & y`
- `# Playtest [what]` or `# Playtest x & y`
- `# Eval playtest full`
- `# Eval code`
- `# Final todo & conclusion`

When `# Comment sicko` runs, place it after `# Eval code`, and before the final check.

## read settings

Read `.cursor/gdpstack/settings.md` at start. Follow `docs/for-agent/settings.md`. If the file is missing or a key is invalid, use the defaults and say so. Under `# Settings and rules`, display only rules that may affect this run, in a very concise list. Then copy the flow steps into the session todolist tool (`TodoWrite` if the session offers it; otherwise keep the list in the reply and update it at each phase). Do not paste the full checklist under the chat `# Todo` heading. The `# Todo` heading may still mark that phase. Include `/gdp5-evalp-feel-fun` and `/gdp4-more-fun` only when the feel-fun setting is true.

Scan evals stay on the calling thread. Keep this skill's playtest-edit order: feature, then system, then feel-fun when on, then visual, then logic, then perf, then `/gdp6-evalp-full`, then `/gdp5-eval-code`. If feel-fun is off, visual still runs, after system and before logic. Do not skip ahead in that edit order. Runs stay serial: one playtester at a time, one worker at a time. Follow the control chain in `docs/for-agent/verify-playtest.md`. The inventory and system eval skills, when run alone, still only judge and may point at a revamp; they do not start a revamp unless the user asks. This gdp6 caller owns the eval-then-revamp-then-eval loop.

The flow, in this order:

1. Eval-revamp inventory, then systems.
2. Update the feature map, the inventory, and the systems map.
3. Code optimization naming pass (likely performance costs only; not a perf pass).
4. Playtest-and-edit features, systems, fun when feel-fun is in the set, then visual, then logic, then perf, then the full game flow.
5. Code eval last.

After each edit section that changed something (a revamp, a named fix, or `/gdp4-more-fun`), call `/gdp2-what-happened` before you continue, and name which eval or playtest the table belongs to. If that section did not edit, skip it or let that skill say nothing was edited and stop. Do not change section order. When this run is blast-radius scoped from `/game-dev-mode`, recompute the blast radius after every edit, including edits inside eval and playtest loops.

## callers and scope

- **Direct call.** Full map / whole game. This is the pre-release check.
- **`/game-dev-mode` at ultimate effort.** Blast radius only. Recompute after every edit. This is not a full-map release check; run a distinct `/gdp6-evalp-ultimate` for that.

## preconditions

Stop and write nothing if a check fails.

1. `.cursor/rules/gdpstack.mdc` exists. If not, tell the user to run `/gdp1-setup` first.
2. A generated `.cursor/skills/verify-*/SKILL.md` exists and has been proved once. If not, run `/gdp1-setup-proj-verify` first.

## what to check

Use `verify-<game>` on every playable surface that skill already documents, including a packed or exported surface when one is documented. Do not invent a surface, a store checklist, a legal check, or an engine API that the skill or an official adapter does not already document.

On those surfaces:

1. **Doctor.** The instance is worth driving.
2. **Eval-revamp inventory, then systems.** Sequential loops, inventory first, then systems.
   - Inventory: call `/gdp5-eval-inventory`. If it says revamp, spawn `worker` to call `/gdp4-revamp-inventory`, then eval again. Loop until the inventory eval passes, or it is unfixable, or it hits a declared cap. Do not fix named issues in-thread.
   - Systems: call `/gdp5-eval-system`. If it says revamp, spawn `worker` to call `/gdp4-revamp-system`, then eval again. Loop until the systems eval passes, or it is unfixable, or it hits a declared cap.
   Start the systems loop even if the inventory section was unfixable or hit a declared cap; that is not an inventory pass, and not a release pass. After a revamp, leave the game working: it launches and is playable. An incomplete inventory or systems map during these evals is a named fail, not cannot playtest: spawn `worker` to complete the index, then continue.
3. **Update the maps.** After the eval-revamp loops, even if a section was unfixable or hit a declared cap, spawn `worker` to call `/gdp3-update-feature-map`, `/gdp3-update-inventory`, and `/gdp3-update-system-map` so all three indexes list every item in the project. Then continue.
4. **Playtest-and-edit features, systems, fun, then visual, then logic, then perf, then full.** Before the first playtest-and-edit loop, run a code optimization pass on this skill's scope. Name only likely performance costs in the code. It is not a perf pass, and it does not replace `/gdp5-playtest-perf` or `/gdp5-eval-code`. Keep this skill's playtest-edit order. Then the playtest-and-edit loops, in this order:
   - Call `/gdp5-playtest-feature` on this skill's scope (full map on a distinct call; blast radius when `/game-dev-mode` at ultimate called this skill). Follow that skill for the feature gate, including feature map completeness. Systems architecture consistency is `/gdp5-eval-system`. On fail, spawn `worker` to fix named issues and retry. Loop until the feature gate passes.
   - Call `/gdp5-playtest-system` on all playable, visible, hearable, and otherwise observable systems in this skill's scope. Follow that skill. On fail, spawn `worker` to fix named issues and retry. Loop until the systems playtest passes. Start this skill even if `/gdp5-playtest-feature` was unfixable or hit a declared cap; that is not a feature pass, and not a release pass. Do not start it if this run already exited for cannot playtest.
   - Fun: if the feel-fun setting is true, call `/gdp5-evalp-feel-fun`. Follow that skill for the feel and fun eval. On fail, spawn `worker` to use `/gdp4-more-fun` and named feel or fun fixes, then retry. Loop until feel and fun pass. Start this skill even if `/gdp5-playtest-system` was unfixable or hit a declared cap; that is not a systems playtest pass, and not a release pass. Do not start it if this run already exited for cannot playtest. If the feel-fun setting is false, skip this section and `/gdp4-more-fun`, and go to the visual playtest.
   - Call `/gdp5-playtest-visual` after feel-fun, and before logic. If feel-fun is off, call it after system and before logic. Follow that skill for the visual gate. On fail, spawn `worker` to fix named visual issues and retry. Loop until the visual gate passes. Start this skill even if the previous playtest section was unfixable or hit a declared cap; that is not a pass of that section, and not a release pass. Do not start it if this run already exited for cannot playtest. Headless is not visual proof.
   - Call `/gdp5-evalp-logic` on the full map, not a blast radius. Follow that skill for both stages: the code-logic eval, then the logic playtest. On fail, spawn `worker` to fix named logic issues and retry. Loop until both stages pass. Start this skill even if the previous playtest section was unfixable or hit a declared cap; that is not a pass of that section, and not a release pass. Do not start it if this run already exited for cannot playtest. This section is not gated by the feel-fun setting. Do not route a logic fail through `/gdp4-more-fun`.
   - Call `/gdp5-playtest-perf` on the full map, not a blast radius. Follow that skill for the perf gate. On fail, spawn `worker` to fix named issues and retry. Loop until the perf gate passes. Start this skill even if `/gdp5-evalp-logic` was unfixable or hit a declared cap; that is not a logic pass, and not a release pass. Do not start it if this run already exited for cannot playtest. This section is not gated by the feel-fun setting.
   - Under `# Eval playtest full`, call `/gdp6-evalp-full` as the final full test. Nested `/gdp6-evalp-full` inherits this skill's scope: full map on a distinct call; blast radius when `/game-dev-mode` at ultimate called this skill. Follow that skill: it evals inventory and systems, then runs one playtest set of feature, system, feel-fun when that setting is true, visual, perf, and logic, and evals those metrics one by one inside that set. It includes every current gdp5 eval and playtest that setting allows. There is no default cap. On fail, spawn `worker` to fix named issues and retry. Loop until that skill's full pass. Start this skill even if `/gdp5-playtest-perf` was unfixable or hit a declared cap; that is not a perf pass, and not a release pass. Do not start it if this run already exited for cannot playtest. That nested call skips comment-sicko; this skill runs it once.

5. **Code eval last.** Under `# Eval code`, call `/gdp5-eval-code`. Follow that skill. On fail, spawn `worker` to fix named issues and retry. Loop until it passes, or until unfixable or a declared cap. Run this step after the final full test on the happy path. Also run it when this check still finishes after an early exit: cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass. Cannot playtest skips later playtest stages, but it does not skip this step. Nested `/gdp6-evalp-full` runs its own code eval. That does not replace this step.

Evidence is the playtest plus notes. You may not skip a check, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a release pass. Inconclusive is not a pass.

## comment sicko

If this skill is the one the user invoked, or the gdp6 hook `/game-dev-mode` called, and pstack is available, under `# Comment sicko` call `/no-comments` after `# Eval code`, and before the final check. If pstack is missing, skip. Do not run comment-sicko twice when this skill calls `/gdp6-evalp-full`.

## each round

Each called skill loops until its gate passes, or until it is unfixable or hits a declared cap. Each playtest skill's rounds are the author play pass, then `playtester`. Follow `docs/for-agent/verify-playtest.md`. Do not skip a skill or a stage that this run includes. If a skill or section is unfixable or hits a declared cap, go to the next step. After cannot playtest, do not start later playtest skills. Any early exit that still finishes this containing flow still runs `/gdp5-eval-code` (loop until that code-eval loop passes, is unfixable, or hits a declared cap), then comment sicko if this run includes it, then cleanup, then go on with that earlier outcome. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass.

When you call those skills from this check, they loop until their gate passes. They return verdicts to this skill; they do not finish the outer wrap-up on their own. There is no default cap in any calling situation. If the user declared a cap when they called this command, this skill owns that cap.

## loop until all pass

If any check fails, spawn `worker` so that skill or section fixes the named issues (for fun, `/gdp4-more-fun` and named feel or fun fixes, only when feel-fun is in the set) and continues its loop. Do not fix named issues in-thread. After a fix on a distinct full-map release check, do not shrink the set to a blast radius. When this run is already blast-radius scoped from `/game-dev-mode`, keep that scope and recompute it after every edit. For a release check, unfixable is not a pass: go to the next step, and do not call it a release pass.

If the failure is cannot playtest, that is an exit gate for later playtest stages. Follow `docs/for-agent/verify-playtest.md` for the meaning, and for when not to spawn `playtester`. Any early exit that still finishes this check still runs `/gdp5-eval-code` before cleanup. Those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass. The game is not ready to release. That is not a soft pass. Leave the game working if you can. Do not claim an unattended release pass when there is no proved drive path, or when any shipped feature was unproved.

Loop until all checks pass. There is no default cap. If the user declared a cap when they called this command, each section counts its own attempts against that cap. When a section hits the cap, stop looping that section and go to the next step. Hitting the cap is not a pass for that section. After the last skill, the release check passes only if every section this run included passed. That means the inventory eval, the systems eval, all playtest sections (feature, systems, feel and fun when that section ran, logic, perf, and full), and code eval. If any section was unfixable or hit the cap, the game is not ready to release, even if later sections passed. That is not a soft pass. Report what still failed. Leave the game working: it launches and is playable.

Under `# Final todo & conclusion`, check that the todos are done. Run cleanup per `docs/for-agent/verify-playtest.md`. If a todo ended as cannot playtest, unfixable, or a declared cap, close it with that outcome.

## after the check

Tell the user whether the release check passed and which surfaces you used. Speak simply and concisely. Report the inventory eval and systems eval verdicts, which features and systems passed, and which were unproved. Report the inventory, feature map, and systems map completeness and consistency verdicts. Report the feel and fun verdicts when that section ran, the logic verdict, the perf verdict, and `/gdp6-evalp-full`. If feel-fun was skipped because the setting is false, say so. If it did not pass, list what is left and that the game is not ready to release.

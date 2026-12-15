---
name: gdp5-evalp-logic
description: Eval coding logics from a developer perspective, then playtest game logics from a player's perspective against the feature and system maps. Use for /gdp5-evalp-logic, a logic-only check, or when the main-thread playtest set, /gdp6-evalp-medium, /gdp6-evalp-full, or /gdp6-evalp-ultimate calls this skill.
---

# evalp logic

Run this in the game project, not in the gdpstack plugin folder. This skill has two stages, in this order: a code-logic eval from a developer perspective, then a logic playtest from a player's perspective. Both stages must pass. This skill is not gated by the feel-fun setting. A direct call always runs. Containing flows include this in the shared playtest set when main-thread effort is light or medium, on the blast radius. `/gdp6-evalp-medium` and `/gdp6-evalp-full` also call it in that set. `/gdp6-evalp-ultimate` also calls it as its own playtest-edit section immediately before `/gdp5-playtest-perf`, and again through the final `/gdp6-evalp-full`. Follow `docs/for-agent/settings.md`. A user can also run it alone.

The code-logic eval is a project scan, like `/gdp5-eval-inventory` and `/gdp5-eval-system`: no playtester, and no required play session. The logic playtest is a playtest pass or fail, not a compile or unit-test green. Evidence for that stage is the playtest plus notes and video. You may not skip a stage, and you may not pass with no evidence. A logic or assertion pass, a compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass. This skill is not a psychology or HCI checklist, not a feel or fun pass, and not the inventory or systems architecture gate.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Playtest loop [number]`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Spawn `playtester` as the owning eval-and-fix subagent, including headless. Do not fix named issues on main.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. This skill has no default cap. Honor a cap only if the user declared one on this call, or the outer caller that owns a declared cap. "Tried three times" is not unfixable. When this skill is inside a shared set and shared evidence was already captured for this round, run the code-logic eval on the scope, then eval the logic playtest from that evidence. Do not replay, and do not spawn another `playtester`. Recapture only if the play or video missed info or was not enough to judge the logic checks. If still insufficient, fail. A recapture for missing evidence is the same round, not a new loop. After a fail and a fix, the next loop round is a new play and a new `playtester`.

- **When run alone.** Use the full map unless the user declared a scope. This skill owns the outer eval-and-fix loop until both stages pass, or until unfixable, cannot playtest, or a declared cap. Leave the game working: it launches and is playable. If the loop left it broken, spawn an owning eval-and-fix subagent to fix that first. Do not start `/gdp4-more-fun` or `/gdp6-evalp-full` from this skill.
- **Main thread at light effort, or `/gdp6-evalp-light`.** Part of the shared headless-only playtest set on the blast radius when `/game-dev-mode` called it, or full map on a direct `/gdp6-evalp-light` call. Follow the headless loop in `docs/for-agent/verify-playtest.md`. Return the verdict so the caller can collect issues and re-run the set together.
- **Main thread at medium effort, or `/gdp6-evalp-medium`.** Part of the shared playtest set (feature, system, perf, and logic; plus feel-fun only if that setting is true). Scope is the blast radius (same expansion rules as `/gdp5-playtest-feature`) when `/game-dev-mode` at medium called this set after a task; full map on a direct `/gdp6-evalp-medium` call. Run the code-logic eval on that scope, then follow the shared play in `docs/for-agent/verify-playtest.md` for the logic playtest. Return the verdict so the caller can collect issues and re-run the set together. That caller owns the loop and go-on. If this skill fails, that caller fixes named logic issues and retries the set. Do not route a logic fail through `/gdp4-more-fun`.
- **`/gdp6-evalp-full`.** Run one round on the scope that caller named (full map on a direct call; blast radius when `/game-dev-mode` at full calls it; full map or blast radius when ultimate uses this skill as part of the full test, matching that caller). Run the code-logic eval on that scope, then the logic playtest from the shared play when this is the one playtest set. Do not start the other playtest skills. Return the verdict so that caller can collect issues and re-run the playtest group together. If cannot playtest, return that exit to that caller. Do not route a logic fail through `/gdp4-more-fun`.
- **`/gdp6-evalp-ultimate` (playtest-edit stage).** Use the full map, not a blast radius, on every playable surface that caller already named. Loop until both stages pass. Do not finish the outer wrap-up from this section; return the verdict to `/gdp6-evalp-ultimate`. If the user declared a cap when they called `/gdp6-evalp-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so `/gdp5-playtest-perf` can start; that is not a logic pass, and not a release pass. Do not start this section if this run already exited for cannot playtest. This section is not gated by the feel-fun setting.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Follow the caller. A direct call uses the full map unless the user declared a scope. Main thread at medium, or `/gdp6-evalp-medium` when used as the main-thread hook, uses the blast radius, with the same expansion rules as `/gdp5-playtest-feature`. A direct `/gdp6-evalp-medium` call uses the full map. `/gdp6-evalp-full` uses the scope that caller named. `/gdp6-evalp-ultimate` in the playtest-edit stage uses the full map for this skill, not a blast radius. When ultimate calls this skill through nested `/gdp6-evalp-full`, use the scope that full test named.

Call `/gdp2-view-feature-map` and `/gdp2-view-system-map` to read the current indexes. Understand both shapes. Start at each index; open only the path you need in this scope (mid-indexes in that folder, then leaves in `leaves/`). A full-map run or a completeness repair may read the whole tree including `leaves/`. Layout is in `docs/for-agent/map-storage.md`. Use the feature and system maps as the expected-behavior reference where they exist. A missing or incomplete feature or systems map is a named fail, not cannot playtest: complete it with the same procedure as `/gdp3-update-feature-map` or `/gdp3-update-system-map`, then continue. Items outside this scope stay untested this run: name them, and do not treat them as passes.

## stage 1: code-logic eval

Scan the scope's code and the related feature and system maps for logical inconsistency. This is a developer-perspective project scan. No playtester, and no required play session. Named issues, not a score, and not a psychology or HCI checklist.

Judge whether the code and the maps agree on expected behavior, and whether the code is internally consistent in this scope. Also flag place-consistency issues that show up in code or maps (duplicated UI patterns or control paths that should be shared). An incomplete map is a named fail, not cannot playtest. A consistency fail is a named fail, not cannot playtest.

If this stage fails and this skill owns the loop (run alone), the owning subagent edits the named code-logic issues, then re-evals this stage. When a caller owns the loop, return the named issues so that caller can run the eval-and-fix loop.

Cannot playtest does not apply in this stage.

## stage 2: logic playtest

Prep and the code-logic stage may run before the live play.

Play the scope with the feature and system maps as the expected-behavior reference. This is a player's-perspective playtest. Focus on logics, including:

- Player's input aligns with the expected outcome.
- Screen UI aligns with the game world (for example the map).
- Game-world objects' look aligns with what they do.
- Consistency across places: similar UI where places should match, and scenes with the same purpose sharing the same controls.
- Any visual confusion.
- Any logical misleading.
- Any hard-to-understand functions or indicators.
- Anything that logically looks wrong.

A fail that is about place consistency must name the places that should share UI or controls. A worker then makes the minimum change.

Use `verify-<game>` to launch and drive. Evidence and the trust loop match feature and system playtests: follow `docs/for-agent/verify-playtest.md`. Notes and video are required for this stage. Missing notes or missing video is a named fail, not cannot playtest, unless they also could not play.

A missing drive path is not a silent pass: name that path as unproved. Do not treat an unproved path as a pass.

## each round: two stages

Spawn a Task subagent for the code-logic eval as an eval-and-fix loop. Then spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent for the logic playtest. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the control chain, the call, checkpoints, and how verdicts combine. Do not restate those rules or the agent's rules. In a shared set, the code-logic eval still runs as part of this skill, before the set starts play. The player-logic criterion then evals from the shared play. Only a direct pass from the owning `playtester` together are a pass of the playtest stage. Only both stages together are a pass of this skill.

If the logic playtest fails and this skill owns the loop (run alone), the owning subagent edits the named logic issues. After that subagent finishes, spawn a new owning subagent for the full two-stage check. The loop ends on a direct pass with no fix. When the caller is `/game-dev-mode`, `/gdp6-evalp-medium`, or `/gdp6-evalp-full`, do not loop here; return the verdict so that caller can run the eval-and-fix loop and re-run the playtest group together. Do not route a logic fail through `/gdp4-more-fun`.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. The logic playtest is not a pass, and this skill is not a pass. Do not loop it as a logic fail. Leave the game working if you can. If this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook. Return to it with that result, at the next step. If `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, return that exit to that caller.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. The logic playtest may use bullet-time when it has to.

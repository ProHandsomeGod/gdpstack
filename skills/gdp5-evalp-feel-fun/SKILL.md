---
name: gdp5-evalp-feel-fun
description: Desk-review then playtest feel and fun on a game project, and return a diagnosis for /gdp4-more-fun. Use for /gdp5-evalp-feel-fun, a feel or fun-only check, or when a containing flow includes this skill (only if the feel-fun setting is true). Scope may be the blast radius, one system or slice, or the whole game. A direct call still runs.
---

# evalp feel and fun

Run this in the game project, not in the gdpstack plugin folder. This skill is the feel and fun evalp. Containing flows include this skill only when the feel-fun setting is true. Those flows are the main-thread playtest set at light or medium when that run includes feel-fun, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, and the playtest-edit stage of `/gdp6-evalp-ultimate` after `/gdp5-playtest-system` has finished, then `/gdp5-evalp-logic`, then `/gdp5-playtest-perf`, then `/gdp6-evalp-full` as the full test. Follow `docs/for-agent/settings.md`. A direct call still runs.

This skill has two loops, in this order:

1. **Desk-review loop.** Read system maps, codes, and game scenes. Judge design and implementation fit for feel and fun readiness. This is a design and implementation review, not a feel pass. On named issues, the owning subagent edits to fix, then re-review. Cannot playtest does not apply in this loop. Desk review does not drive the game.
2. **Playtest loop.** Playtest feel and fun. Feel and fun still need the playtest and a real-time sample when that run exists. Feel-fun cannot pass on headless alone.

When the caller is light headless-only, skip this skill (feel-fun cannot pass on headless). When the caller is the main thread at medium, `/gdp6-evalp-medium`, or `/gdp6-evalp-full`, run the playtest loop in the same playtest round as the other playtests in that group after the desk-review loop has passed for this round. Do not wait for the feature playtest to have already passed. When the caller is `/gdp6-evalp-ultimate` in the playtest-edit stage, start this skill after `/gdp5-playtest-system` has finished, even if `/gdp5-playtest-feature` or `/gdp5-playtest-system` was unfixable or hit a declared cap. Do not start it if the run already exited for cannot playtest. When run alone, do not require another playtest skill to have finished first.

Evaluate continuous feel (visual, response, and the rest) and evaluate fun in the playtest loop. Judge those from the playtest using the oracle and lens catalog in this skill, not a score and not an auto-pass from logs. You may not skip this, and you may not pass with no evidence. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests. A compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass. A run may take longer; play the scope thoroughly.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Take the scope from the caller or the user:

- blast radius, when the main thread calls this skill after a task. Recompute the blast radius after every edit in either loop.
- one named system, feature, or slice, when the user or caller names it.
- the whole game, when this skill is run as a whole-game check, or when a direct `/gdp6-evalp-medium` call, a direct `/gdp6-evalp-full` call, or a distinct `/gdp6-evalp-ultimate` call (including its full test) calls it. From `/game-dev-mode`, blast radius from light through ultimate, including ultimate's full test.

Stay inside that scope. A deep eval of a small part may take longer, and should. Do not invent a new meta-progression, companion, or economy layer outside the scope.

Also lock the game type: what this game actually is, and which lenses cannot apply. A visual novel, a fighting game, a cozy builder, and a horror game share this skill; they do not share a mandatory feature list. If a lens does not apply, mark it N/A with a reason. N/A is not a fail.

When this skill is run alone as a multi-job flow (desk review and playtest eval-and-fix), the invoking thread is main. Follow `docs/for-agent/coordinator.md`. Write headings `# Settings and rules`, `# Todo`, `# Playtest loop [number]`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Desk review runs in an owning Task subagent. The feel and fun playtest runs in the owning `playtester`. The owning eval-and-fix subagent edits fixes itself. Do not fix named issues on main.

## callers

Loop, cap, and unfixable rules are in `docs/for-agent/verify-playtest.md`. When this skill is inside a shared set and shared evidence was already captured for this round, start the playtest loop from that evidence after desk review. If the lenses are not yet judgeable for this scope, play more in the scope and recapture before a verdict; feature, system, perf, and logic may still eval from the original shared evidence. Do not treat a short smoke play as enough for this skill.

- **When run alone.** This skill owns the outer eval-and-fix loops until desk review and both feel and fun pass, or until unfixable, cannot playtest, or a declared cap. Leave the game working and report; do not start `/gdp6-evalp-full`. If the loop left the game broken, the owning subagent edits to fix that first so it launches and is playable. If feel or fun fails, the owning subagent runs `/gdp4-more-fun` on this scope and the diagnosis (a maximize pass, not one juice change), then start the next round with a new `playtester`.
- **Main thread at light (headless-only).** Skip this skill. Feel-fun cannot pass on headless.
- **Main thread at medium effort, or `/gdp6-evalp-medium`.** Part of the shared playtest set, only when the feel-fun setting is true, on the blast radius when `/game-dev-mode` called this set after a task, or the full map on a direct `/gdp6-evalp-medium` call. Desk review first on this thread, then follow the shared play in `docs/for-agent/verify-playtest.md`. Return the verdict and the diagnosis so the caller can collect issues and re-run the set together. That caller owns the loop and go-on. If feel or fun fails, that caller runs `/gdp4-more-fun` on this scope and the diagnosis, and named feel or fun fixes.
- **`/gdp6-evalp-full`.** Run one round on the scope that caller named (full map on a direct call; blast radius when `/game-dev-mode` at full calls it; the scope `/gdp6-evalp-ultimate` named when ultimate uses this skill as part of the full test), only when the feel-fun setting is true. Desk review first. Shared play when this is the one playtest set. Do not start the other playtest skills. Return the verdict and the diagnosis so that caller can collect issues and re-run the playtest group together. If feel or fun fails, that caller runs `/gdp4-more-fun` on this scope and the diagnosis, and named feel or fun fixes. If cannot playtest, return that exit to that caller.
- **`/gdp6-evalp-ultimate` (playtest-edit stage).** Only when the feel-fun setting is true. Loop until desk review and both feel and fun pass. Do not finish the outer wrap-up from this section; return the verdict to `/gdp6-evalp-ultimate`. If the user declared a cap when they called `/gdp6-evalp-ultimate`, that skill owns it. If this skill is unfixable or hits that cap, return that verdict so `/gdp5-evalp-logic` can start; that is not a feel or fun pass, and not a release pass. If either check fails, the owning subagent edits to use `/gdp4-more-fun` on this scope and the diagnosis, then retry. Scope is full map on a distinct ultimate call; blast radius when `/game-dev-mode` at ultimate called ultimate.

## feel and fun oracle

Judge feel and fun from the play, the notes, and the video. These are qualitative judgments, not a score, not a psychology or HCI checklist, and not an auto-pass from logs. A pass is both feel and fun after desk review has passed. A fail must name every broken observable in scope so `/gdp4-more-fun` has a target. If a prompt does not apply to this game or this scope, mark it N/A; N/A is not a fail. Inconclusive is not a pass.

### feel

- Control is responsive and readable: input maps to motion in a way the player can trust. Floaty, laggy, or disembodied control is a fail.
- The player can tell what happened and can attribute it to their action.
- Interface friction (missing status, no way back, inconsistent controls, unclear errors) counts only when it blocked play or confidence. Do not run a full usability audit, and do not fail a genre's intended challenge, opacity, or uncertainty as bad usability.

### fun

- The repeated real-play loop is itself satisfying, readable, and fairly attributable to the player. A tight reward or compulsion loop is not a pass if the activity is a chore.
- The session was engaged, not bored or overwhelmed: wanted to continue vs wanted to quit, time flew vs clock-watching. This is not a multi-item flow or gamification score.
- Play felt authored (the player was making the play) rather than the game playing the player.
- If the game has characters, they felt present rather than dead. If the game has player-made or player-finished work, that work felt owned. If the game has neither, these are N/A, not a fail.

## lens catalog

Walk every lens as an observation, not a score. For each: applicable, N/A with a reason, a strength to protect, or a named weakness.

Almost always in scope:

- control and embodiment: timing, camera, weight, juice, "I am acting in this world."
- readability and attribution: the player can tell what happened and why it was their action.
- interface friction only when it blocked play or confidence (status, undo, errors, consistency).
- loop quality: the repeated real-play activity is itself satisfying, readable, and fairly attributable to the player.
- flow as symptoms: engaged, bored, or overwhelmed, with clear goals and feedback.
- authored play and competence: the player was making the play, and challenge felt fair and readable.

Only if the scope actually has them:

- character or social presence.
- real authorship or construction (player-made or player-finished work).
- randomness as variety or fairness, not as compulsion, and not as "more random means more fun."
- encounter or session closure.

## diagnosis

Always return a diagnosis `/gdp4-more-fun` can use: scope, game type, N/A list with reasons, strengths to protect, named weaknesses, and which levers fit this scope. A pass still includes this diagnosis. A fail names every broken observable in scope.

## each round

Desk-review loop first in an owning Task subagent: read maps, codes, and scenes in scope; name issues; that subagent edits fixes if this skill owns the loop, or returns issues to the caller. After desk review passes for the round, spawn `Task` with `subagent_type: "playtester"` as the owning eval-and-fix subagent for the feel and fun playtest, unless this is a shared set and `playtester` was already spawned for the set. That `playtester` plays, writes notes, and evals from the notes and the video(s). Hands and feel go in the notes. Follow `docs/for-agent/verify-playtest.md` for the evidence flow, the control chain, the call, and how verdicts combine. Do not restate those rules or the agent's rules. Feel and fun still need a real-time sample, or those judgments are not a pass.

When you spawn `playtester` (including the one `playtester` for a shared set), pass the scope, the game-type N/A list, and this skill's oracle and lens catalog in the brief. Do not pass a verdict from main.

If either check fails and this skill owns the loop (run alone), the owning subagent runs `/gdp4-more-fun` on this scope and the diagnosis in the same run, then re-evals. After that subagent finishes, spawn a new owning subagent. The loop ends on a direct pass with no fix. After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names that the table belongs to this skill. Recompute blast radius when the caller is blast-radius scoped. Playtest again, and both stages run again, with a new `playtester`. When the caller is `/gdp6-evalp-ultimate` in the playtest-edit stage, the owning subagent edits to use `/gdp4-more-fun` on this scope and the diagnosis, then retry. When the caller is `/game-dev-mode`, `/gdp6-evalp-medium`, or `/gdp6-evalp-full`, do not loop or auto-run `/gdp4-more-fun` here; return the verdict and the diagnosis so that caller can have the owning subagent edit the fix and re-run the playtest group together.

If the failure is cannot playtest, that is the exit. Follow `docs/for-agent/verify-playtest.md`. Feel and fun are not a pass. Do not loop it as a feel fail. Leave the game working if you can. If this skill was run alone inside an active `/poteto-mode` inner loop, do not stop that playbook. Return to it with that result, at the next step. If `/game-dev-mode`, `/gdp6-evalp-light`, `/gdp6-evalp-medium`, `/gdp6-evalp-full`, or `/gdp6-evalp-ultimate` called this skill, return that exit to that caller.

## bullet-time

If the game is real-time, and the agent cannot complete a checkable action at normal speed, it may use a debug bullet-time or time-scale aid to reach a moment. This must not ship in the player release. Cleanup must restore normal time, and must not leave the game slowed down. In Godot, use `Engine.time_scale`. On any other engine, use a documented path only; do not invent one. Feel and fun still need a real-time sample, or those judgments are not a pass.

---
name: gdp4-more-fun
description: Maximize feel and fun in a named scope by changing real play, starting from a /gdp5-playtest-feel-fun diagnosis when one exists. Use for /gdp4-more-fun, when the game is not fun enough yet, or when a containing flow needs a fun pass after /gdp5-playtest-feel-fun failed. Containing flows include this skill only when the feel-fun setting is true; a direct call still runs. Scope may be the blast radius, one system or slice, or the whole game.
---

# more fun

Run this in the game project, not in the gdpstack plugin folder. This skill revamps the current game to make it a lot more fun. It is a maximize pass on the named scope, not one juice change. A run has two sequenced waves, may take longer, and should when the diagnosis has several fitting levers.

Leave the game working. It launches and is playable. This is not a feature, feel, or fun pass by itself. After structural or content changes, point to `/gdp5-playtest-feel-fun`, or to `/gdp6-evalp-full` when a full eval should run the evals and playtests together. Do not invent a new eval command.

When this skill is a distinct job (including when the user runs it alone), the invoking thread is main for that run and delegates the edit job to `worker`. Follow `docs/for-agent/coordinator.md`. Main does not do the long edit in-thread.

## scope

Use the same scope as the `/gdp5-playtest-feel-fun` run that produced the diagnosis. If this skill was called directly, take the scope from the user: blast radius, one named system, feature, or slice, or the whole game. Stay inside that scope. Do not invent a new meta-progression, companion, or economy layer just because those are psychological tools.

## before you edit

If `/gdp5-playtest-feel-fun` returned a diagnosis, start from it. If this skill was run with no diagnosis, play or review the current game in the scope enough to build the same kind of diagnosis (game type, N/A list, strengths to protect, named weaknesses, fitting levers). Call `/gdp2-view-feature-map`, `/gdp2-view-inventory`, and `/gdp2-view-system-map` if you need the current indexes. Do not start a systems or inventory architecture revamp from this skill. Those are `/gdp4-revamp-system` and `/gdp4-revamp-inventory`, unless a fun change has to move wiring or extract a reusable object.

## start from the fail

If `/gdp5-playtest-feel-fun` named a feel or fun fail, start from those observables and change the real-play cause. Do not add retention chrome, meta-progress, or reward wrappers to paper over it.

If this skill was run with no named fail (the user asked to improve a system or the whole game, or called this skill directly after a pass), still start from the weakest real-play problems in the diagnosis, then run both waves. Do not auto-run this after a feel-fun pass on the main thread unless the user asked. Containing flows include this skill only when the feel-fun setting is true. Follow `docs/for-agent/settings.md`. A direct call still runs.

## revamp the game

Before each wave, take one snapshot and follow `docs/for-agent/edit-checkpoint.md`. If wave 2 breaks playability, restore from that wave's snapshot (the post-wave-1 tree) and retry wave 2 with a different approach; do not lose wave 1. Do not roll back a feel or fun fail while the game still runs.

Wave 1 closes the diagnosis with suitable psychology- and HCI-informed lever changes. Use only the levers that match the named fail, or the weakest real-play problems in the diagnosis. Plan applicable levers that still have headroom in this scope and game type, then change real play. Several coordinated changes are fine. Protect the strengths listed in the diagnosis. Skip N/A lenses and the do-not-use list.

Wave 2 then uses this brief exactly: "This game isn't fun enough yet. Make it a LOT more fun." This wave is for creative improvements in the same scope. It may invent in-scope creative improvements beyond the lever patches. It must still change real play, not only presentation chrome. It must protect strengths, including what wave 1 just improved. It must skip N/A and the do-not-use list. It must not invent a new meta-progression, companion, or economy layer just because those are psychological tools.

Keep the presentation rule: do not use on-screen text when a visual, audio, or spatial alternative can say the same thing. Do not ship debug bullet-time in the player release. If you use a documented time-scale path during work, restore normal time before you finish, and do not leave the game slowed down.

A new system must be added to the systems map before it is written. A new reusable object must be added to the inventory when you make it. Object scripts only wire systems. Do not require a specific ECS framework.

## levers

Use only the levers that match the named fail, or the weakest real-play problems in the diagnosis. Do not apply the whole list.

- Tighten the core loop: the repeating action, response, and feedback should have rhythm, and the reason to repeat should be the activity itself.
- Rebalance challenge and feedback.
- Improve control, camera, juice, encounter closure, and informative feedback.
- Add real authorship or construction only if this game's type already supports player-made or player-finished work.
- Add character gaze or reactive dialog only if characters exist and the fail was that they felt dead.
- Use randomness for variety or fairness, not as "more random means more fun."

## do not use

Do not add these as fun fixes, and do not treat their presence as a pass:

- variable-ratio or slot-like rewards, fake pre-filled progress, sunk-cost traps
- loss threats, streak anxiety, scarcity timers, gambling near-misses
- scarcity, unpredictability-as-compulsion, or loss-avoidance hooks
- favors or fear-arousal tricks meant to manufacture attachment

A skilled almost-win with readable feedback and a fair retry is ordinary dramatic tension, not a gambling near-miss. You may clarify telegraphs and retry; do not stage slot-like almost-jackpots.

## after the edit

After both waves, when the final tree is settled, call `/gdp2-what-happened` so the change table is presented (what changed, purpose, blast radius). If a checkpoint was restored, report only the changes that remain. Then, if the change adds or changes features, systems, or reusable objects, patch only those entries and their index path, including a local 30/15 split or merge of that leaf; follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout. Do not patch maps between waves, so a rolled-back creative pass is not left in the maps.

Say what you changed in the game. Point to `/gdp5-playtest-feel-fun` for the feel and fun playtest.

---
name: gdp4-more-fun
description: Revamp the current game to make it a lot more fun. Use for /gdp4-more-fun, when the game is not fun enough yet, or when /gdp5-playtest-eval-full or /gdp6-eval-edit-ultimate needs a fun pass after /gdp5-playtest-feel-fun failed.
---

# more fun

Run this in the game project, not in the gdpstack plugin folder. This skill revamps the current game to make it a lot more fun.

The brief is: "This game isn't fun enough yet. Make it a LOT more fun."

Leave the game working. It launches and is playable. This is not a feature, feel, or fun pass by itself. After structural or content changes, point to `/gdp5-playtest-feel-fun`, or to `/gdp5-playtest-eval-full` when a full eval should run the evals and playtests together. Do not invent a new eval command.

## before you edit

Play or review the current game enough to know what is weak. Call `/gdp2-view-feature-map`, `/gdp2-view-inventory`, and `/gdp2-view-system-map` if you need the current indexes. Do not start a systems or inventory architecture revamp from this skill; those are `/gdp4-revamp-system` and `/gdp4-revamp-inventory`, unless a fun change has to move wiring or extract a reusable object.

## revamp the game

Make the game a lot more fun. Change real play, not only presentation chrome. Keep the presentation rule: do not use on-screen text when a visual, audio, or spatial alternative can say the same thing. Do not ship debug bullet-time in the player release. If you use a documented time-scale path during work, restore normal time before you finish, and do not leave the game slowed down.

A new system must be added to the systems map before it is written. A new reusable object must be added to the inventory when you make it. Object scripts only wire systems. Do not require a specific ECS framework.

## after the edit

Call `/gdp2-what-happened` so the change table is presented (what changed, purpose, blast radius). Then, if the change adds or changes features, systems, or reusable objects, patch only those entries and their index path, including a local 30/15 split or merge of that leaf; follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout.

Say what you changed in the game. Point to `/gdp5-playtest-feel-fun` for the feel and fun playtest.

---
name: gdp5-eval-code
description: Eval whether code in scope is correct, readable, and can be reduced without changing logic. Named issues only. Use for /gdp5-eval-code, or when /game-dev-mode at light+ or any /gdp6-evalp-* skill runs this loop last after other evals and playtests.
---

# eval code

Run this in the game project, not in the gdpstack plugin folder. This skill is a code eval on correctness, readability, and reduction without changing logic. It is not a playtest, not a logic playtest, not trash-clean, and not a substitute for pstack `/no-comments`. Containing flows run this loop last, after all other evals and playtests, at light and above in `/game-dev-mode` and in every `/gdp6-evalp-*` skill.

When a multi-job caller runs this skill, the invoking thread runs this eval procedure. Fixes spawn `worker` on the caller. Follow `docs/for-agent/coordinator.md` for communication. Scoped checks start at the index and open only the path they need; do not read whole map trees, including `leaves/`, unless this job needs them.

## scope

Take the scope from the caller or the user:

- blast radius, when `/game-dev-mode` or a gdp6 hook called this skill after a task. Recompute the blast radius after every edit in this loop.
- the whole project, when this skill is run alone without a named scope, or when a distinct `/gdp6-evalp-*` call named the full map.
- a named folder, system, or file set, when the user or caller names it.

Items outside the scope stay unevaled this run: name them, and do not treat them as passes.

## judge

Evaluate only:

- correctness: the code does what the nearby maps, call sites, and observable behavior say it should.
- readability: a later editor can follow the control flow without guessing.
- reduction without changing logic: duplicated paths, dead branches in scope, or needless indirection that can shrink without behavior change.

Conservative rules:

- named issues only. no taste-only rewrites.
- no behavior change. if a shrink would change logic, skip it or name it as out of scope for this skill.
- do not replace `/gdp5-evalp-logic`, playtests, `/gdp4-trash-clean`, or `/no-comments`.
- do not invent engine APIs.

Cannot playtest does not apply in this skill.

## callers

- **When run alone.** This skill owns the loop: eval, spawn `worker` to fix named issues, re-eval, until pass, unfixable, or a declared cap. Leave the game working.
- **`/game-dev-mode` at light+, or any `/gdp6-evalp-*`.** Run last, after all other evals and playtests in that flow. Return the verdict so the caller can spawn `worker` to fix and re-run this skill. That caller owns the outer loop and go-on. Recompute blast radius after every edit when the caller is blast-radius scoped.

There is no default cap. Honor a cap only if the user or the outer caller declared one. Caps are in `docs/for-agent/verify-playtest.md`.

## verdict

Report pass, or named issues with file paths and what to change. After a fix that edited the game or the maps, the caller outputs `/gdp2-what-happened` and names that the table belongs to this code eval.

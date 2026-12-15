---
name: gdp5-eval-code
description: Eval whether code in scope is correct, readable, and can be reduced without changing logic. Named issues only. Use for /gdp5-eval-code, or when /game-dev-mode at light+ or any /gdp6-evalp-* skill runs this loop after other evals and playtests and before /gdp5-eval-rules. A lone call does not run rules eval.
---

# eval code

Run this in the game project, not in the gdpstack plugin folder. This skill is a code eval on correctness, readability, and reduction without changing logic. It is not a playtest, not a logic playtest, not trash-clean, and not a substitute for `/gdp5-eval-rules` or the comment ban in edit-rules. Containing flows run this loop after all other evals and playtests, then run `/gdp5-eval-rules` last, at light and above in `/game-dev-mode` and in every `/gdp6-evalp-*` skill. A lone call of this skill does not run rules eval.

When a multi-job caller runs this skill, the owning eval-and-fix subagent runs this eval procedure and edits fixes itself. Follow `docs/for-agent/coordinator.md` for communication. Scoped checks start at the index and open only the path they need; do not read whole map trees, including `leaves/`, unless this job needs them.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Take the scope from the caller or the user:

- blast radius, when `/game-dev-mode` or a gdp6 hook called this skill after a task. Recompute the blast radius after every edit in this loop.
- the whole project, when this skill is run alone without a declared scope, or when a distinct `/gdp6-evalp-*` call named the full map.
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
- do not replace `/gdp5-eval-rules`, `/gdp5-evalp-logic`, playtests, or `/gdp4-trash-clean`.
- do not invent engine APIs.

Cannot playtest does not apply in this skill.

## callers

- **When run alone.** This skill owns the outer loop: spawn a Task subagent that runs this skill's eval as an eval-and-fix loop until a direct pass, unfixable, or a declared cap. Leave the game working.
- **`/game-dev-mode` at light+, or any `/gdp6-evalp-*`.** Run after all other evals and playtests in that flow, and before `/gdp5-eval-rules`. Return the verdict so the caller can run the eval-and-fix loop. That caller owns the outer loop and go-on. Recompute blast radius after every edit when the caller is blast-radius scoped.

There is no default cap. Honor a cap only if the user or the outer caller declared one. Caps are in `docs/for-agent/verify-playtest.md`.

## verdict

Report pass, or named issues with file paths and what to change. After a fix that edited the game or the maps, the caller outputs `/gdp2-what-happened` and names that the table belongs to this code eval.

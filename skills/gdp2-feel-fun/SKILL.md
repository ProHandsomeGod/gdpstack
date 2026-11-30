---
name: gdp2-feel-fun
description: Evaluate feel and fun on a game project from a playtest. Use for /gdp2-feel-fun, a feel or fun-only check, or when the gdpstack project rule or /gdp3-ultimate-check calls this skill after /gdp2-feature-check has passed.
---

# feel and fun

Run this in the game project, not in the gdpstack plugin folder. This skill is the feel and fun eval. The project rule and `/gdp3-ultimate-check` call it after `/gdp2-feature-check` has passed. A user can also run it alone.

Start this eval only after `/gdp2-feature-check` has passed, unless the user explicitly asked to run `/gdp2-feel-fun` alone. If `/gdp2-feature-check` has not passed this run, say so. When the caller is the project rule or `/gdp3-ultimate-check`, do not start this skill until `/gdp2-feature-check` has passed.

Evaluate continuous feel (visual, response, and the rest) and evaluate fun. Feel and fun have no fixed rubric yet; judge those from the playtest. Evidence is the playtest plus notes. You may not skip this, and you may not pass with no evidence. Feel and fun are judgments, not auto-passes from logs, compile, or unit tests. A compile, an editor play click, and a unit-test green are not a pass. Inconclusive is not a pass.

## Callers

- **After a task, or when run alone:** loop until both feel and fun pass. Cap this loop at three rounds. Do not start a fourth round. If both have not passed by then, feel and fun are not a pass, and that is not a soft pass. Leave the game working: it launches and is playable. If the loop left it broken, fix that first. The feature gate has already passed if this followed `/gdp2-feature-check`; do not throw that away, and do not treat feel or fun as a pass. If this ran after a task in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with the failed result, at the next step; do not restart `/poteto-mode` or the playbook from the first step.
- **`/gdp3-ultimate-check`:** run one two-stage round and return the verdict to `/gdp3-ultimate-check`. Do not apply the three-round cap, and do not return to the pstack playbook. `/gdp3-ultimate-check` owns the outer loop.

## Each round: two stages

Each check round is the main agent check, then a new sub-agent check. Do not skip a stage, and do not resume a previous sub-agent. In each round, both stages run, even if Stage 1's feel or fun verdict is a fail.

The main agent runs the feel and fun eval. Then a new sub-agent that did not do this work must run the same feel and fun eval, including its own playtest when a playable surface can be launched. Give it only the task goal or release goal, the playtest evidence, and `verify-<game>`. It may use `verify-<game>` to playtest; it must not only re-grade the author's notes. Do not give it this conversation, your memories, or your self-justification. When you can pick a model, use a different model family.

Both stages must pass feel and fun. A pass from only one side is not a pass.

If either check fails and this skill owns the loop (after a task, or run alone), fix the named feel or fun issues — one juice pass in that round if fun is weak (make it a lot more fun). That fix starts the next round. Playtest again, and both stages run again, with a new sub-agent.

If the failure is missing evidence, that is a proof fail. Feel and fun are not a pass. Do not loop it as a feel fail, and do not run the sub-agent stage. Leave the game working. If this ran after a task in `/poteto-mode`, do not stop `/poteto-mode`. Return to the already-running pstack playbook with the proof fail, at the next step. If `/gdp3-ultimate-check` called this skill, return the proof fail to that caller.

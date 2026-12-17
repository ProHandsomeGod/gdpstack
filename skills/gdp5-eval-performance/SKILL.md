---
name: gdp5-eval-performance
description: eval performance from code. eval-edit loop.
---

# eval performance

Run this in the game project, not in the gdpstack plugin folder. This skill evals performance from the code in scope. It names likely performance costs, and it judges whether those costs are a fail for this project. A fail is followed by a fix in the eval-and-fix loop. It does not replace `/gdp5-playtest-performance`. A user can also run it alone.

When this skill is run alone as a multi-job flow, the invoking thread is main. Follow `docs/for-agent/coordinator.md` and the eval-and-fix loop in `docs/for-agent/verify-playtest.md`. Write headings `# Settings and rules`, `# Todo`, `# Eval performance`, and `# Final todo & conclusion` immediately on entering each state, before any thinking or prose for that state. Put the todo checklist in the session todolist tool (`TodoWrite` if offered; otherwise keep it in the reply). Do not paste the full checklist under the chat `# Todo` heading. Spawn a Task subagent with this skill's procedure as the owning eval-and-fix subagent. Do not fix named issues on main.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

Defaults when no scope is declared:

- **Direct call.** Full project.
- **Call from `/game-dev-mode` or a gdp6 flow.** The scope that caller named.

Stay inside that scope. Recompute the blast radius after every edit when the run is blast-radius scoped.

## what to eval

Read the code in scope. Name likely performance costs. Judge whether each named cost is a fail for this project and this scope.

A fail must name the cost and where it lives so a fix has a target. Inconclusive is not a pass. You may not skip this, and you may not pass with no evidence from the code read.

This skill does not measure frame time, hitches, or load spikes on a running game. That is `/gdp5-playtest-performance`.

## each round

Spawn a Task subagent that owns this check. That subagent reads the code, names costs, and judges. On a fail, it edits the fix itself and re-evals until it judges the check done. Follow `docs/for-agent/verify-playtest.md`. After that subagent finishes, spawn a new Task subagent for the same check. The loop ends on a direct pass with no fix, or on unfixable or a declared cap.

Cannot playtest does not apply. After a fix that edited the game or the maps, main outputs `/gdp2-what-happened` and names that the table belongs to this skill. Recompute blast radius when the caller is blast-radius scoped.

When a gdp6 flow calls this skill inside an eval set, return the verdict so that caller can collect issues and continue the set. That caller owns the outer spawn loop when the set shares one owning subagent; otherwise this skill owns its own eval-and-fix loop as that caller states.

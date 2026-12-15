---
name: gdp5-eval-rules
description: Eval whether edits in scope follow gdpstack edit-rules and project-rules. Named issues only. Use for /gdp5-eval-rules, or when /game-dev-mode or any /gdp6-evalp-* skill runs this after /gdp5-eval-code. A lone /gdp5-eval-code call does not run this skill.
---

# eval rules

Run this in the game project, not in the gdpstack plugin folder. This skill is "does edits follow rules?". It checks alignment with `.cursor/gdpstack/edit-rules.md` and `.cursor/gdpstack/project-rules.md`. It is not a playtest, not a code-correctness eval, and not a substitute for `/gdp5-eval-code`.

## scope

The user can declare the scope when they call this skill. A declared scope wins over the default. A declared scope is a folder, a system, a feature, or a file set, as the user names it.

- **From `/game-dev-mode`.** Blast radius. Recompute after every edit when this run is blast-radius scoped.
- **Direct call of this skill, or of `/gdp6-evalp-full` or another skill that includes it.** Full project, unless the caller named a folder, system, or file set.
- Items outside the scope stay unevaled this run: name them, and do not treat them as passes.

## read before you judge

1. `.cursor/gdpstack/edit-rules.md`. If the file is missing, that is a named fail: tell the user to re-run `/gdp1-setup` or `/gdp1-setup-everything`, then stop unless they ask you to run setup now.
2. `.cursor/gdpstack/project-rules.md`. If the file is missing or empty, there are no extra user rules. User rules add constraints. They cannot waive gdpstack gates.

## judge

Evaluate only whether the edits in scope follow those rules. Named issues only. Typical checks:

- before-any-edit reuse and map inventory
- composition and systems distinction
- presentation (no on-screen text when a better channel exists)
- minimum change
- comment ban on new code comments
- checkpoints and run-cleanup when this scope shows a miss
- each user project-rule that applies to this scope

Do not invent rules. Do not waive a gate because a user rule asks to. Cannot playtest does not apply in this skill.

## callers

- **When run alone.** This skill owns the loop: eval, the owning subagent edits named rules issues, re-eval, until pass, unfixable, or a declared cap. Leave the game working.
- **`/game-dev-mode` at any effort, including minimal.** From that outer playbook, the final task-and-rules subagent runs this skill on the blast radius after all eval and playtest loops. At light and above, the matching `/gdp6-evalp-*` skill also calls it after `/gdp5-eval-code`. At minimal, there is no gdp6 hook, so that final subagent is the rules check.
- **Any `/gdp6-evalp-*`.** Call this skill after `/gdp5-eval-code`. Return the verdict so the caller can run the eval-and-fix loop. That caller owns the outer loop and go-on.

A lone `/gdp5-eval-code` call does not run this skill.

There is no default cap. Honor a cap only if the user or the outer caller declared one. Caps are in `docs/for-agent/verify-playtest.md`.

## verdict

Report pass, or named issues with file paths and which rule failed. After a fix that edited the game or the maps, the caller outputs `/gdp2-what-happened` and names that the table belongs to this rules eval.

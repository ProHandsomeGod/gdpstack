---
name: gdp1-setup-everything
description: "In a game project, run plugin setup or update at the current version: /gdp1-setup, /gdp1-setup-proj-verify, then each /gdp3-update-* only if that map still needs the update skill's job. Use for /gdp1-setup-everything, or a one-shot setup or update of gdpstack in a game repo."
disable-model-invocation: true
---

# setup everything

Run this in the game project you want to work on, not in the gdpstack plugin folder. This is one run, at the current plugin version, of plugin setup or update.

Follow the called skills. Do not copy their bodies. Do not repeat a procedure a called skill in this run already just did.

## order

1. `/gdp1-setup`. pstack is optional. If pstack is missing, that skill says so and still finishes gdpstack setup. Do not stop only because pstack is missing. Do not invent a Cursor install click-path. Continue.
2. `/gdp1-setup-proj-verify`.
3. Each `/gdp3-update-*` (`/gdp3-update-inventory`, `/gdp3-update-feature-map`, `/gdp3-update-system-map`) only if that map still needs the update skill's job.

## skip

`/gdp1-setup` writes the rule, `.cursor/gdpstack/edit-rules.md` (always overwritten), the initial inventory and systems maps, `.cursor/gdpstack/settings.md` with defaults only if that file is missing, and `.cursor/gdpstack/project-rules.md` only if that file is missing. It never overwrites existing settings or project-rules. It always overwrites edit-rules. It does not split, merge, or migrate. `/gdp1-setup-proj-verify` writes `verify-<game>`, seeds the feature map, and may reconcile inventory and systems. It also does not migrate or split. The update skills own the completeness scan, the migration, the split, and the merge.

- If this run just wrote or fully reconciled a map that is already in the current allowed layout (a single file, or current indexes at the root plus a `leaves/` tree), skip that update.
- If setup or proj-verify left an existing map alone, or the layout is still old (old root beside the folder, flat all-files-in-the-top-folder, typed subfolders), run that update.

Do not offer or auto-run further eval or playtest, except the prove-once that `/gdp1-setup-proj-verify` already does.

After this run, remind the user to reload Cursor when the rule template changed.

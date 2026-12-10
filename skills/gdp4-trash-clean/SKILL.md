---
name: gdp4-trash-clean
description: On demand, scan a game project including .cursor for files that are useless now, will not affect the project if removed, and will not be used in the future; classify with a strict never-trash list under .cursor, wait on uncertain files, playtest before and after isolate, move only suspicious files back on fail, then hold for confirm delete. Use for /gdp4-trash-clean. Do not auto-run this after every task.
---

# trash clean

Run this in the game project, not in the gdpstack plugin folder. This skill is on-demand only. It is not on the default main thread. Do not auto-run it after every task. The project rule does not call it.

Leave the game working. It launches and is playable. Do not require `/gdp5-evalp-feel-fun` or `/gdp5-eval-inventory` for this gate.

A file is a candidate only if all three hold: it is useless for the project now, removing it will not affect the project, and it will not be used in the future. Future-use cannot be proved by tests. It is a judgment from the maps, names, and staged or planned notes. When classification itself is unclear, treat the file as uncertain, not as obvious trash.

Also treat useless empty folders as candidates under the same obvious or uncertain rules, and the same confirm-delete gate. Deletion has no size cap once the user has approved a delete set. The isolate and restore loop still has a cap of 3.

When this skill is a distinct job (including when the user runs it alone), the invoking thread is main for that run and delegates the edit job to `worker`. Follow `docs/for-agent/coordinator.md`. Main does not do the long edit in-thread.

## scan

Scan the project folder, including `.cursor` and `.cursor/gdpstack/`. Follow engine conventions. In Godot, do not treat `.import` or `.uid` files as independent trash without their source, and never candidate `project.godot`, export presets, or other engine project files.

Do not put disposable artifacts into `.cursor`. Playtest recordings, screenshots, and one-off test scripts must be deleted after the run that created them via `.cursor/gdpstack/trash-holding/run-cleanup.md`, not left for this skill.

### never trash under `.cursor`

Never isolate or delete these, even if they look unused:

- `.cursor/rules/gdpstack.mdc`
- `.cursor/gdpstack/settings.md`
- `.cursor/gdpstack/project-rules.md`
- inventory and systems-map trees under `.cursor/gdpstack/`
- `.cursor/gdpstack/inner-loop.md`
- `trash-holding/` operational files (`restore-index.md`, `run-cleanup.md`, and currently held isolates still in process)
- any other file that looks like project state, settings, rules, maps, or agent memory

### disposable under `.cursor`

Under `.cursor`, isolate only what is clearly disposable: orphaned playtest recordings, leftover per-test plans or analysis scripts, stale screenshots or dumps the run should have cleaned, leftover `.cursor/gdpstack/playtest-busy.md`, and obviously accidental junk. If there is any doubt, mark uncertain and wait. Do not isolate.

Do not delete, and do not candidate as trash outside those disposable cases:

- `.git`
- LICENSE, README
- engine project files
- anything a current feature or system still references

Inventory unused objects are never obvious trash. They may be listed as uncertain candidates only if they also fail the future-use test (no planned or upcoming note in the maps). Wait for the user before isolating them.

## classify, then wait if needed

Before isolating, classify the candidate list into two buckets, and write both on the manifest at `.cursor/gdpstack/trash-clean.md`:

1. **Obvious trash.** No need to ask the user. These may go to isolate and test.
2. **Uncertain files**, including inventory unused objects, useless empty folders that are not clearly trash, doubtful `.cursor` disposables, and any other file that is not clearly trash. List them and wait for the user to determine keep or delete, per file or as a set, before those files are isolated.

If the uncertain list is empty, do not wait. If the user keeps all uncertain items, only obvious trash goes to isolate and test. Do not isolate uncertain files until the user has approved them for isolation. After the user answers, record the keep or delete decisions on the manifest. Approved uncertain files join the isolate-and-test set with obvious trash. A passing playtest does not delete that set; files stay in holding until the user confirms delete.

If there is nothing to isolate (no obvious trash, and no approved uncertain files), say so and stop. Do not isolate or delete.

## playtest before, isolate, playtest after

1. Run `/gdp5-playtest-feature` and `/gdp5-playtest-system` on the full map before isolating. Record that before result. Follow those skills. This is a full-map check because removal is project-wide. Do not require feel-fun or inventory eval for this gate.
2. Isolate only the isolate-and-test set (obvious trash plus approved uncertain files) by moving those files and approved empty folders to `.cursor/gdpstack/trash-holding/`. Also write a restore path index with the original project path for each held item, at `.cursor/gdpstack/trash-holding/restore-index.md`. Do not permanently delete at isolate time. Do not move kept uncertain files, or uncertain files the user has not answered yet. Do not commit `trash-holding/` or the restore index.
3. Run the same full-map playtests after isolating. Record that after result.
4. Compare before and after:
   - If before and after match, the held files were unused. You may ask to delete them (confirm delete is still the last gate).
   - If before already failed, an after failure does not prove the held files were needed.
   - If after is worse than before, those files were needed.
5. If after is worse, or a fail shows held files were needed: do not restore the entire isolate set at once. Move back only the suspicious files, test again, and repeat. Find which missing file was actually needed. Record the reason and exclusions on the manifest. Exclude those needed files from the next candidate set. Scan again, and loop. Do not re-ask for files the user already approved for isolation, unless they were excluded as actually needed. New uncertain files from a rescan still wait.
6. If before and after match and allow delete: do not permanently delete, and do not clean the holding folder. Files stay in `trash-holding/` with the restore path index. Patch affected inventory, systems-map, and feature-map entries and their index paths, including a local 30/15 split or merge of that leaf; follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout. Call `/gdp2-what-happened`. Then, in chat, tell the user the trash-holding path. Group the held items by meaningful types (engine or file kind, and when mapped, inventory or system type). Do not dump a flat list. Wait. Confirm delete is the last gate, and the default end of this skill's passing path.
7. If you cannot playtest: restore everything from the restore index, stop, and leave the project working. Do not delete.
8. Default isolate/restore loop cap is 3. If the cap is hit: restore everything from the restore index. That is not a pass. Leave the project working. Do not delete. This cap is a loop limit, not a delete-volume cap, and not an eval/playtest skill cap.

If the holding folder or manifest is left after a restore, say so, and leave the project working from the restored files.

## confirm delete (last gate)

Only after the user confirms delete: permanently delete the held files and approved empty folders, clean the holding folder, leave `trash-clean.md` as a record of what was removed and of the user's decisions, and stop. Do not require another playtest for that confirm. Maps should already have been patched after the passing isolate. Do not call `/gdp2-what-happened` again for this confirm; it only drops holding copies.

If the user declines delete, or asks to restore or keep the files: restore everything from the restore index, patch affected map entries back, call `/gdp2-what-happened`, and stop. Do not delete.

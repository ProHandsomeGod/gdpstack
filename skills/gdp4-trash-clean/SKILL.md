---
name: gdp4-trash-clean
description: On demand, scan a game project for files that are useless now, will not affect the project if removed, and will not be used in the future; classify obvious trash vs uncertain files, wait for the user on the uncertain list, isolate the approved set to trash-holding with a restore path index, full-map playtest, then hold for confirm delete or restore-and-loop. Use for /gdp4-trash-clean. Do not auto-run this after every task.
---

# trash clean

Run this in the game project, not in the gdpstack plugin folder. This skill is on-demand only. It is not on the default main thread. Do not auto-run it after every task. The project rule does not call it.

Leave the game working. It launches and is playable. Do not require `/gdp5-playtest-feel-fun` or `/gdp5-eval-inventory` for this gate.

A file is a candidate only if all three hold: it is useless for the project now, removing it will not affect the project, and it will not be used in the future. Future-use cannot be proved by tests; it is a judgment from the maps, names, and staged or planned notes. Conservative: when classification itself is unclear, treat the file as uncertain, not as obvious trash.

## scan

Scan the project folder. Follow engine conventions. In Godot, do not treat `.import` or `.uid` files as independent trash without their source, and never candidate `project.godot`, export presets, or other engine project files.

Do not delete, and do not candidate as trash:

- `.git`
- LICENSE, README
- Cursor or plugin files (`.cursor/` rules and skills, including gdpstack maps)
- engine project files
- anything a current feature or system still references

Inventory unused objects are never obvious trash. They may be listed as uncertain candidates only if they also fail the future-use test (no planned or upcoming note in the maps). Wait for the user before isolating them.

## classify, then wait if needed

Before isolating, classify the candidate list into two buckets, and write both on the manifest at `.cursor/gdpstack/trash-clean.md`:

1. **Obvious trash.** No need to ask the user. These may go to isolate and test.
2. **Uncertain files**, including inventory unused objects and any other file that is not clearly trash. List them and wait for the user to determine keep or delete, per file or as a set, before those files are isolated.

If the uncertain list is empty, do not wait. If the user keeps all uncertain items, only obvious trash goes to isolate and test. Do not isolate uncertain files until the user has approved them for isolation. After the user answers, record the keep or delete decisions on the manifest. Approved uncertain files join the isolate-and-test set with obvious trash. A passing playtest does not delete that set; files stay in holding until the user confirms delete.

If there is nothing to isolate (no obvious trash, and no approved uncertain files), say so and stop. Do not isolate or delete.

## isolate, then playtest

1. Isolate only the isolate-and-test set (obvious trash plus approved uncertain files) by moving those files to `.cursor/gdpstack/trash-holding/`. Also write a restore path index with the original project path for each held file, at `.cursor/gdpstack/trash-holding/restore-index.md`. Do not permanently delete at isolate time. Do not move kept uncertain files, or uncertain files the user has not answered yet. Do not commit `trash-holding/` or the restore index.
2. Run `/gdp5-playtest-feature` and `/gdp5-playtest-system` on the full map, not a blast radius. Follow those skills. This is a full-map check because removal is project-wide. Do not require feel-fun or inventory eval for this gate.
3. If both pass: do not permanently delete, and do not clean the holding folder. Files stay in `trash-holding/` with the restore path index. Patch affected inventory, systems-map, and feature-map entries and their index paths, including a local 30/15 split or merge of that leaf; follow `docs/for-agent/map-storage.md`. Call a full `/gdp3-update-*` only when that map is missing, known-incomplete, or still on an old layout. Call `/gdp2-what-happened`. Then, in chat, tell the user the trash-holding path and group the held items by meaningful types (engine/file kind, and when mapped, inventory or system type — not a flat dump). Wait. Confirm delete is the last gate, and the default end of this skill's passing path.
4. If they do not pass (any fail other than cannot playtest / cap): find the reason (which test, which missing file was actually needed). Restore everything from the holding folder using the restore index. Record the reason and exclusions on the manifest. Exclude those needed files from the next candidate set. Scan again, and loop. Do not re-ask for files the user already approved for isolation, unless they were excluded as actually needed. New uncertain files from a rescan still wait.
5. If you cannot playtest: restore everything from the restore index, stop, and leave the project working. Do not delete.
6. Default isolate/restore loop cap is 3. If the cap is hit: restore everything from the restore index. That is not a pass. Leave the project working. Do not delete. This cap is not an eval/playtest skill cap.

If the holding folder or manifest is left after a restore, say so, and leave the project working from the restored files.

## confirm delete (last gate)

Only after the user confirms delete: permanently delete the held files, clean the holding folder, leave `trash-clean.md` as a record of what was removed and of the user's decisions, and stop. Do not require another playtest for that confirm. Maps should already have been patched after the passing isolate. Do not call `/gdp2-what-happened` again for this confirm; it only drops holding copies.

If the user declines delete, or asks to restore or keep the files: restore everything from the restore index, patch affected map entries back, call `/gdp2-what-happened`, and stop. Do not delete.

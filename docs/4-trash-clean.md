# trash clean

`/gdp4-trash-clean` is on-demand. it is not on the default main thread. do not auto-run it after every task.

a file is a candidate only if all three hold: it is useless for the project now, removing it will not affect the project, and it will not be used in the future. future-use cannot be proved by tests; it is a judgment from the maps, names, and staged or planned notes. when classification itself is unclear, treat the file as uncertain, not as obvious trash.

scan the project, including `.cursor` and `.cursor/gdpstack/`. be stricter under `.cursor`. never isolate or delete the project rule `.cursor/rules/gdpstack.mdc`, `.cursor/gdpstack/settings.md`, `project-rules.md`, inventory and systems-map trees, `inner-loop.md`, `trash-holding/` operational files (`restore-index.md`, `run-cleanup.md`, and currently held isolates still in process), or any other file that looks like project state, settings, rules, maps, or agent memory.

under `.cursor`, isolate only what is clearly disposable (orphaned playtest recordings, leftover per-test plans or analysis scripts, stale screenshots or dumps the run should have cleaned, leftover `.cursor/gdpstack/playtest-busy.md`, obviously accidental junk). if there is any doubt, mark uncertain and wait. do not isolate.

do not put disposable artifacts into `.cursor`. playtest recordings, screenshots, and one-off test scripts must be deleted after the run that created them, using `.cursor/gdpstack/trash-holding/run-cleanup.md`, not left for trash-clean.

scan is engine-aware. in Godot, do not treat `.import` or `.uid` files as independent trash without their source, and never candidate `project.godot`, export presets, or other engine project scaffolding. do not delete `.git`, LICENSE, README, engine project files, or anything a current feature or system still uses.

also treat useless empty folders as candidates under the same obvious or uncertain rules, and the same confirm-delete gate. deletion has no size cap once the user approved the delete set. the isolate and restore loop still has a cap of 3.

inventory unused objects are never obvious trash. they may be listed as uncertain candidates only if they also fail the future-use test, and they wait for the user.

before isolating, classify the candidate list into two buckets, and write both on `.cursor/gdpstack/trash-clean.md`:

- obvious trash: no need to ask the user.
- uncertain files, including inventory unused objects and any other file that is not clearly trash: list them and wait for the user to determine keep or delete, per file or as a set.

if the uncertain list is empty, do not wait. approved uncertain files join the isolate test set with obvious trash. a passing playtest does not delete that set; files stay in holding until the user confirms delete.

```mermaid
flowchart TD
    A["/gdp4-trash-clean"] --> B["scan the project, including .cursor"]
    B --> C[classify: never-trash, obvious, uncertain]
    C --> U{uncertain files?}
    U -->|yes| W[list them and wait for the user]
    W --> D[keep or delete, per file or as a set]
    U -->|no, do not wait| BEFORE
    D --> BEFORE["playtest before isolate"]
    BEFORE --> I["write trash-clean.md, isolate to trash-holding with restore-index.md"]
    I -->|nothing to isolate| S[stop, nothing deleted]
    I -->|files isolated| AFTER["playtest after isolate"]
    AFTER -->|before and after match| G["patch affected map entries"]
    G --> H["/gdp2-what-happened"]
    H --> P["report trash-holding path, grouped by type"]
    P --> W2[wait for confirm delete]
    W2 -->|confirm| F[delete held files, clean holding]
    F --> OK[passed]
    W2 -->|decline or restore| R2["restore from index, patch maps back, /gdp2-what-happened"]
    AFTER -->|after worse than before| R1["move only suspicious files back"]
    R1 --> T2[test again]
    T2 --> LOOP{still failing?}
    LOOP -->|yes, under cap| R1
    LOOP -->|needed files found| EX[exclude needed, rescan]
    EX --> B
    AFTER -->|cannot playtest| R["restore from index, stop, do not delete"]
    AFTER -->|cap, not a pass| R
```

gather both buckets, and the user's keep or delete decisions, in `.cursor/gdpstack/trash-clean.md`. isolate only obvious trash plus approved uncertain files in `.cursor/gdpstack/trash-holding/`, and write a restore path index at `.cursor/gdpstack/trash-holding/restore-index.md` with the original project path for each held file. do not permanently delete at isolate time, and do not commit `trash-holding/` or the restore index.

playtest before isolate and after isolate with `/gdp5-playtest-feature` and `/gdp5-playtest-system` on the full map, not a blast radius, and not feel-fun or inventory eval. if the before result and the after result are the same, the held files were unused, and you may ask to delete them. if the before test already failed, an after failure does not prove that the held files were needed. if the after result is worse than the before result, those files were needed.

when the after test fails, do not restore the entire isolate set at once. move back only the suspicious files, test again, and repeat. exclude files that were actually needed, then scan again, and loop.

if both before and after match as passes (or as the same non-worse result that still allows delete): do not permanently delete, and do not clean the holding folder. files stay in `trash-holding/` with the restore path index. patch affected map entries (a full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout), call `/gdp2-what-happened`, then tell the user the trash-holding path and group the held items by meaningful types (engine/file kind, and when mapped, inventory or system type). wait. confirm delete is the last gate.

do not re-ask for files the user already approved for isolation, unless they were excluded as actually needed. new uncertain files from a rescan still wait. default isolate/restore loop cap is 3. this cap is a loop limit, not a delete-volume cap. if the cap is hit, or you cannot playtest: restore everything from the restore index, stop, leave the project working. do not delete. if the holding folder or manifest is left after a restore, say so, and leave the project working from the restored files.

only after the user confirms delete: permanently delete the held files and empty folders approved for delete, clean the holding folder, leave `trash-clean.md` as a record of what was removed and of the user's decisions, and stop. do not require another playtest for that confirm. maps should already have been patched after the passing isolate.

if the user declines delete, or asks to restore or keep the files: restore everything from the restore index, patch affected map entries back, call `/gdp2-what-happened`, and stop. do not delete.

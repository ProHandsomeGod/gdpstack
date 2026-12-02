# trash clean

`/gdp4-trash-clean` is on-demand. it is not on the default main thread. do not auto-run it after every task.

a file is a candidate only if all three hold: it is useless for the project now, removing it will not affect the project, and it will not be used in the future. future-use cannot be proved by tests; it is a judgment from the maps, names, and staged or planned notes. when classification itself is unclear, treat the file as uncertain, not as obvious trash.

scan is engine-aware. in Godot, do not treat `.import` or `.uid` files as independent trash without their source, and never candidate `project.godot`, export presets, or other engine project scaffolding. do not delete `.git`, LICENSE, README, Cursor or plugin scaffolding (`.cursor/` rules and skills, including gdpstack maps), engine project files, or anything a current feature or system still references.

inventory unused objects are never obvious trash. they may be listed as uncertain candidates only if they also fail the future-use test, and they wait for the user.

before isolating, classify the candidate list into two buckets, and write both on `.cursor/gdpstack/trash-clean.md`:

- obvious trash: no need to ask the user.
- uncertain files, including inventory unused objects and any other file that is not clearly trash: list them and wait for the user to determine keep or delete, per file or as a set.

if the uncertain list is empty, do not wait. approved uncertain files join the isolate test set with obvious trash. a passing playtest does not delete that set; files stay in holding until the user confirms delete.

```mermaid
flowchart TD
    A["/gdp4-trash-clean"] --> B[scan the project]
    B --> C[classify: obvious trash vs uncertain]
    C --> U{uncertain files?}
    U -->|yes| W[list them and wait for the user]
    W --> D[keep or delete, per file or as a set]
    U -->|no, do not wait| I
    D --> I["write trash-clean.md, isolate to trash-holding with restore-index.md"]
    I -->|nothing to isolate| S[stop, nothing deleted]
    I -->|files isolated| E["/gdp5-playtest-feature and /gdp5-playtest-system: full map"]
    E -->|both pass| G["patch affected map entries"]
    G --> H["/gdp2-what-happened"]
    H --> P["report trash-holding path, grouped by type"]
    P --> W2[wait for confirm delete]
    W2 -->|confirm| F[delete held files, clean holding]
    F --> OK[passed]
    W2 -->|decline or restore| R2["restore from index, patch maps back, /gdp2-what-happened"]
    E -->|fail, loop under cap| R1[find the reason]
    R1 --> J[restore from index]
    J --> K[exclude needed files]
    K --> B
    E -->|cannot playtest| R["restore from index, stop, do not delete"]
    E -->|cap, not a pass| R
```

gather both buckets, and the user's keep or delete decisions, in `.cursor/gdpstack/trash-clean.md`. isolate only obvious trash plus approved uncertain files in `.cursor/gdpstack/trash-holding/`, and write a restore path index at `.cursor/gdpstack/trash-holding/restore-index.md` with the original project path for each held file. do not permanently delete at isolate time, and do not commit `trash-holding/` or the restore index. the gate is `/gdp5-playtest-feature` and `/gdp5-playtest-system` on the full map, not a blast radius, and not feel-fun or inventory eval.

if both pass: do not permanently delete, and do not clean the holding folder. files stay in `trash-holding/` with the restore path index. patch affected map entries (a full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout), call `/gdp2-what-happened`, then tell the user the trash-holding path and group the held items by meaningful types (engine/file kind, and when mapped, inventory or system type). wait. confirm delete is the last gate.

if they do not pass: find the reason, restore everything from the holding folder using the restore index, exclude the files that were actually needed, scan again, and loop.

do not re-ask for files the user already approved for isolation, unless they were excluded as actually needed. new uncertain files from a rescan still wait. default isolate/restore loop cap is 3. this cap is not an eval/playtest skill cap. if the cap is hit, or you cannot playtest: restore everything from the restore index, stop, leave the project working. do not delete. if the holding folder or manifest is left after a restore, say so, and leave the project working from the restored files.

only after the user confirms delete: permanently delete the held files, clean the holding folder, leave `trash-clean.md` as a record of what was removed and of the user's decisions, and stop. do not require another playtest for that confirm. maps should already have been patched after the passing isolate.

if the user declines delete, or asks to restore or keep the files: restore everything from the restore index, patch affected map entries back, call `/gdp2-what-happened`, and stop. do not delete.

# trash clean: `/gdp4-trash-clean`

a file is a candidate only if all three hold:
- it is useless for the project now.
- removing it will not affect the project.
- it will not be used in the future.

before isolating, classify into two buckets, and write on `<project folder>/.gdpstack/trash-clean.md`:
- obvious trash: no need to ask the user.
- uncertain files: list them and wait for the user to determine keep or delete.

inventory unused objects are never obvious trash.

playtest before isolate and after isolate on the full map:
- if the before result and the after result are the same, the held files were unused.
- if the after result is worse than the before result, those files were needed.

when the after test fails, move back the suspicious files, test again, and repeat. the isolate and restore loop has a cap of 3.

after the user confirms delete: permanently delete the held files, leave `trash-clean.md` as a record of what was removed.

```mermaid
flowchart TD
    A["/gdp4-trash-clean"] --> B["scan the project"]
    B --> C[classify: never trash, obvious, uncertain]
    
    C --> U{uncertain files?}
    U -->|yes| W[list them and wait for the user]
    W --> D[keep or delete, per file or as a set]
    U -->|no, do not wait| BEFORE
    D --> BEFORE["playtest before isolate"]

    BEFORE --> I["write trash-clean.md, isolate to trash-holding with restore-index.md"]
    I -->|nothing to isolate| S[stop, nothing deleted]
    I -->|files isolated| AFTER["playtest after isolate"]

    AFTER -->|before and after match| G["update affected maps"]
    G --> H["/gdp2-what-happened"]
    H --> P["report trash-holding path, grouped by type"]
    P --> W2[wait for confirm delete]
    W2 -->|confirm| F[delete held files, clean holding]
    F --> OK[passed]
    W2 -->|decline or restore| R2["restore from index, patch maps back, /gdp2-what-happened"]

    AFTER -->|after worse than before| R1["move suspicious files back"]
    R1 --> T2[test again]
    T2 --> LOOP{still failing?}
    LOOP -->|yes, under cap| R1
    LOOP -->|needed files found| EX[exclude needed, rescan]
    EX --> B
    
    AFTER -->|cannot playtest| R["restore from index, stop, do not delete"]
    AFTER -->|cap, not a pass| R
```

# work flow

start with `/game-dev-mode` and a checkable goal. that skill is the outer gdpstack playbook. first, main reads `.cursor/gdpstack/settings.md`, `.cursor/gdpstack/project-rules.md`, `.cursor/gdpstack/edit-rules.md`, and `.cursor/rules/gdpstack.mdc`. then it plans `# Main tasks` (split a big task into sequential parts when needed) and spawns `worker` agents one at a time. each worker reads settings, project-rules, and edit-rules again before it edits, because a spawned agent does not inherit main's context. the worker then may call `/poteto-mode` as an inner child when the [effort gate](#effort-gate-for-poteto-mode) says to and pstack is available.

after the child returns, or after the worker finishes a task with no `/poteto-mode`, `/game-dev-mode` runs the task-done loop until that check strictly passes, then the outer wrap-up: `/gdp2-what-happened`, then patch affected map entries (a full `/gdp3-update-*` only if that map is missing, known-incomplete, or still on an old layout). the post-task hook then follows [settings](1-settings.md): minimal has no gdp6 playtest hook; light runs `/gdp6-evalp-light` on the blast radius; medium runs `/gdp6-evalp-medium` on the blast radius; full runs `/gdp6-evalp-full` on the blast radius; ultimate runs `/gdp6-evalp-ultimate` on the blast radius. recompute the blast radius after every edit, including inside eval and playtest loops. a user-declared scope wins over the default. distinct skill calls with no declared scope still use the whole project. feel-fun is in those hooks only when that setting is on.

the project `.mdc` keeps always-on pointers, hook isolation, and proof gates. in-task edit rules, checkpoints, and run-cleanup live in `.cursor/gdpstack/edit-rules.md`. the `.mdc` does not auto-run the outer after-task hook. `/game-dev-mode` owns those outer steps. direct `/gdp*` commands still run their own skill procedures.

`/gdp5-eval-inventory` and `/gdp5-eval-system` stay callable on their own. when run alone they only judge and may point at a revamp; they do not start a revamp unless you ask. `/gdp4-trash-clean` is on-demand; it is not on this main-thread graph. see [trash clean](4-trash-clean.md).

the light and medium playtests run criteria in the set at once from one shared play, and they judge those criteria in one eval pass. full is still one set and one run, but it evals the metrics one by one. see [verify playtest](3-verify-playtest.md). `/gdp6-evalp-light` is the light batch (evals, then headless playtests, then code eval, then rules eval); see [light test](3-light-test.md). `/gdp6-evalp-medium` is the medium batch; see [medium test](3-medium-test.md). `/gdp6-evalp-full` is a callable full eval; see [full test](3-full-test.md). the heavy eval edit is in [ultimate](4-ultimate.md).

```mermaid
flowchart TD
    A["/game-dev-mode"] --> R["read settings, project-rules, edit-rules, and gdpstack rules"]
    R --> B["main plans tasks; spawns workers sequential"]
    B --> C{"worker effort gate and pstack?"}
    C -->|minimal/light, or no pstack, or easy fast task on medium/full| D{"task-done eval-and-fix loop"}
    C -->|medium/full hard task, or ultimate, with pstack| E["write .cursor/gdpstack/inner-loop.md"]
    E --> F["/poteto-mode task"]
    F --> G{"delete inner-loop.md; task-done eval-and-fix loop"}
    D -->|finished after a fix| DNEW["spawn new subagent"]
    DNEW --> D
    D -->|pass, no fix| WH["/gdp2-what-happened report"]
    G -->|finished after a fix| GNEW["spawn new subagent"]
    GNEW --> G
    G -->|pass, no fix| WH
    subgraph outer["task done"]
        WH --> UM["spawn worker, update maps"]
        UM --> HOOK{"main thread effort"}
        HOOK -->|light| LIGHT{"/gdp6-evalp-light on scope"}
        HOOK -->|medium| MED{"/gdp6-evalp-medium on scope"}
        HOOK -->|full| FULL{"/gdp6-evalp-full on scope"}
        HOOK -->|ultimate| ULT{"/gdp6-evalp-ultimate on scope"}
    end
    HOOK -->|minimal| TODO{"final task eval and rules eval"}
    LIGHT -->|cannot playtest| TODO
    LIGHT -->|done| TODO
    MED -->|cannot playtest| TODO
    MED -->|done| TODO
    FULL -->|cannot playtest| TODO
    FULL -->|done| TODO
    ULT -->|cannot playtest| TODO
    ULT -->|done| TODO
    TODO -->|finished after a fix| TODONEW["spawn new subagent"]
    TODONEW --> TODO
    TODO -->|pass, no fix| DONE["whole-run what-happened; run cleanup"]
    DONE --> CU["finish"]
```


while `.cursor/gdpstack/inner-loop.md` exists, do not run what-happened, the map patch, or the effort hook. those steps wait until the marker is cleared.

"done" means a full pass, or go on as not a full pass on unfixable or a declared cap. when a playtest hook ran, go on to the next step if feature playtest and system playtest passed, or cannot playtest in a playtest stage, or a section is unfixable, or a declared cap stopped an earlier section. go on does not mean the hook is finished. before it concludes, still run `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup. after the hook, `/game-dev-mode` runs the final task eval and rules eval loop. in that loop, a fresh subagent checks both: whether the user's assigned tasks are all done after all eval and playtest, and whether edits follow gdpstack edit-rules and project-rules (`/gdp5-eval-rules`, blast radius). this check catches a later eval or playtest edit that no longer matches those tasks, or a rules violation in the final state. if either check fails, that subagent edits the fix itself. then spawn a new subagent that checks both again. the loop ends on a direct pass with no fix, or on unfixable, cannot playtest, or a declared cap. then cleanup runs. at minimal, there is no gdp6 hook, so this loop is also where rules eval runs. a full pass of the medium set also needs inventory and system eval, perf, logic, code eval, and feel and fun when feel-fun is in the set. if those have not passed, go on as not a full pass only on unfixable or a declared cap.

if a mutating attempt broke a game that used to play, restore first. cannot playtest is not the exit after a successful restore. if an inner `/poteto-mode` is running, do not stop it from the outer hook. finish the outer wrap-up after the child returns.

there is no default cap. the main thread still finishes so work does not hang. details in [verify playtest](3-verify-playtest.md). effort and the feel-fun flag are in [settings](1-settings.md).

## effort gate for poteto-mode

- minimal or light: do not call `/poteto-mode`. the worker agent does the task without `/poteto-mode`.
- medium or full: call `/poteto-mode` when pstack is available and the task is not an easy fast task.
- ultimate: always call `/poteto-mode` when pstack is available.

an easy fast task is a typo fix, a small local change in an existing file, a copy or rename with no behavior change, or a value tweak that does not add a system, a reusable object, or a new control path. any new system, new reusable object, new control path, or behavior change across more than one file is not an easy fast task.

if pstack is not available, the worker agent always does the task without `/poteto-mode`, at every effort. Opening a PR happens only on the original task inside `/poteto-mode`. later poteto runs still verify, and they do not open a PR. later outer-hook fixes land on that PR or on a follow-up. `/game-dev-mode` does not open a PR of its own.

## roles

- main only does the coordinator duties: writes a `# heading` immediately on entering each state (before any thinking or prose for that state), copies the flow steps into the session todolist tool after the rules read (`TodoWrite` if offered; otherwise keep the list in the reply), confirms macro direction, delegates, outputs `/gdp2-what-happened` to the user, and at the end checks that the todos are done. it owns scheduling, and does not review or edit. see [coordinator](for-agent/coordinator.md) (agents use that path).
- worker is the `worker` agent in `agents/worker.md`. main spawns it for the assigned task, for map patches, and for a long edit skill outside an eval-and-fix loop. it reads settings, project-rules, gdpstack rules, and maps on spawn, applies the effort gate, then does the assigned work (and `/poteto-mode` when gated). Opening a PR happens only on the original task. only one editing worker at a time.
- playtester / eval owns each eval or playtest check as an eval-and-fix subagent. for playtests that subagent is `playtester`. for scan evals, code eval, and rules eval, spawn a Task subagent with that skill's procedure. the owning subagent evals, edits fixes itself when needed, and re-evals until it judges the check done. then spawn a new subagent for the same check. the loop ends on a direct pass with no fix. main does not run heavy work such as headless play, scan evals, or the code optimization pass.

runs stay serial: one owning eval-and-fix subagent at a time. a playtest set is still one shared play per review. ultimate's playtest-edit order stays: feature, then system, then feel-fun if on, then visual, then logic, then perf, then `/gdp6-evalp-full`, then `/gdp5-eval-code`, then `/gdp5-eval-rules`. if feel-fun is off, visual still runs, after system and before logic. do not skip ahead in that edit order. in a light through ultimate hook, any early exit that still finishes that containing flow still runs `/gdp5-eval-code`, then `/gdp5-eval-rules`, then cleanup, then go on with that earlier outcome. those exits are cannot playtest, unfixable, a declared cap on an earlier section, or go on as not a full pass when an earlier eval or playtest did not pass.

- during the work:
    - follow user project rules at `.cursor/gdpstack/project-rules.md`. they add constraints and cannot waive gdpstack gates.
    - if a current system can be used or expanded, do not make a new one. if one scene already has a system, other scenes use or expand that same system.
    - for new work and for edits, take the minimum change. deletion has no size cap once the user approved the delete set.
    - if something can be placed or tuned in the engine's scene, not generate from code.
    - an object used more than once becomes a reusable object.
    - a distinct system is its own system, not a script tied to one object.
    - write a system once. everyone related uses it. editing it changes all users.
    - the systems map lists every system. add a new system there before writing it.
    - the inventory lists every reusable object. add a new one there when you make it.
    - it does not use text when a visual, audio, or alternative can say the same thing.
    - before a mutating edit, the agent checkpoints and may roll back if the game breaks. see [edit checkpoint](1-edit-checkpoint.md).

- during the eval:
    - from `/game-dev-mode`, light through ultimate are blast-radius scoped. light is headless-only for playtests and skips feel-fun, perf, and visual. medium and above use driver and real-time when headless cannot help.
    - `playtester` owns the playtest eval-and-fix loop. a direct pass is when that subagent passes with no fix. see [verify playtest](3-verify-playtest.md).
    - for real-time games, agents may slow the game so it can finish an action, then set speed back.
    - feel and fun: see [feel and fun](3-feel-fun.md).
    - `/gdp5-eval-code` runs before `/gdp5-eval-rules`. rules eval runs last after other evals and playtests at light and above. at minimal, `/game-dev-mode` still runs the task-done loop, then the final task eval and rules eval.

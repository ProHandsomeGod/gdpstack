# edit checkpoint

shared procedure for a local git snapshot before a mutating attempt, and a rollback if that attempt breaks playability. this does not need GitHub or a remote. do not invent a git API, an MCP tool, a recorder API, a wrapper script, or a new slash command.

```mermaid
flowchart TD
  A[snapshot at the start of the mutating attempt] --> B[edit]
  B --> C{did the attempt leave the game playable?}
  C -->|yes| D[keep the tree]
  C -->|broke playability, and it used to play| E[restore the snapshot]
  E --> F{restore-and-retry cycles under 3?}
  F -->|yes| G[retry the same step, different approach]
  G --> A
  F -->|cap hit| H[stay on the last working tree and report]
```

## trigger

a mutating attempt is one pass of `/gdp4-more-fun` (each wave is its own attempt; follow that skill), `/gdp4-revamp-inventory`, `/gdp4-revamp-system`, or any other mutating fix in an eval or edit loop that changes the game, including a main-thread or ultimate fix of named issues. snapshot once at the start of that attempt, not on every file write. a retry of the same step is a new attempt, so it takes a new snapshot from the restored tree.

`/gdp4-trash-clean` keeps its own restore-index path. do not wrap it in this checkpoint system, and do not change trash-clean behavior.

only the agent that made the edit takes the checkpoint and rolls back. when `playtester` edits a fix, it takes the checkpoint and may roll back.

the agent does not run git in the terminal. write `checkpoint` in the job file to take the snapshot, and write `restore` in the job file to roll back. the debug editor add-on runs git for those jobs. follow the engine job files in [verify playtest](verify-playtest.md). if the status file shows the engine is not open, open the engine only as the last option, then write the job. if the engine is still not open, say so and skip this path.

if `git` is not available, say so and skip this path. do not invent a second backup system.

## snapshot

the snapshot includes the game files and the map patches from that attempt (inventory, systems map, and feature map). exclude playtest videos, timing logs, per-test plans, and other disposable run artifacts listed on `.cursor/gdpstack/trash-holding/run-cleanup.md`. do not include a remote.

never `git push`, never add a remote, never create a GitHub repo, never force-push, and never rewrite the user's history.

respect an existing project `.gitignore` if there is one. do not write or edit a project `.gitignore`. still include the map patches even if those paths would otherwise be ignored. path excludes for recordings may live in `.git/info/exclude` (that dies with an ephemeral `.git`) or in the add or snapshot command.

## existing repo

if the game project root already has a `.git` directory or gitfile (even with no remote, and even if the user never used GitHub), this is the user's repo. take local snapshots only. do not commit to the user's current branch or HEAD. do not delete their `.git`. do not write the ephemeral markers into a user repo.

for example, `git stash create`, or a tree or commit from a temporary index, then store it at a unique ref under `refs/gdpstack/checkpoints/`. restore the worktree and the index to that snapshot without moving HEAD, and without `git reset --hard` on the user's branch. if the attempt added files that were not in the snapshot, remove those so the worktree matches.

at the end of the mutating skill or fix loop, delete only the refs and any gdpstack checkpoint state files this run created (for example a temporary index). leftover refs under `refs/gdpstack/checkpoints/` from a crashed earlier run of this procedure may also be deleted. never delete a user branch, tag, or other user ref.

## ephemeral repo

if the game project root has no git, create an ephemeral local repo there (`git init`). do not add a remote. a commit in that repo is fine; the repo will be deleted.

record that we created it with both markers: `.git/gdpstack-ephemeral` and `.cursor/gdpstack/ephemeral-git-created`. presence is what matters.

as the last step of that mutating skill or fix loop, after any final restore, on every exit path (pass, fail, cap, unfixable, cannot playtest): delete the produced `.git` and the `.cursor/gdpstack/ephemeral-git-created` marker. delete `.git` only if we created it: both markers are present, and it did not exist at the start of this skill, or it is a leftover ephemeral repo from a crashed earlier run that still has both markers. never delete a user `.git`. if a leftover ephemeral repo with both markers is found at the start, reuse it for this skill and delete it at the end, or delete it first and re-init; either is fine, but do not leave it behind when the skill finishes. if `.git` exists at the start without both markers, it is the user's repo; never treat it as ephemeral.

ephemeral git lifetime is the mutating skill's run, including its retry loop. cleanup happens when that skill or fix loop finishes, before the run is treated as done, so a later skill or the main-thread playtest set does not inherit a produced repo.

## rollback

roll back only if that attempt broke playability: the game will not boot, crashes, or becomes cannot playtest, and it used to play at the checkpoint. do not roll back on a feel, fun, logic, or perf fail while the game still runs, and do not roll back a feature or system fail if the game still launches and is playable.

split: "we broke a game that used to play" versus "it was never playable." only the first rolls back. if it was never playable at the checkpoint, cannot playtest is still the exit; do not invent a rollback.

after rollback, the worktree and the map files in the snapshot must match. keep the diagnosis of what broke, and retry the same step with a different approach. the cap is 3 restore-and-retry cycles for that attempt (the same idea as trash-clean's isolate or restore cap; this is not an eval or playtest cap). if the cap is hit, stay on the last working tree, report, and do not call that cannot playtest if the game works again. after a successful restore, cannot playtest is not the exit. do not restart the whole main thread or `/gdp6-evalp-ultimate` from scratch.

call `/gdp2-what-happened` only for changes that remain after the final tree is settled. do not report rolled-back edits as if they shipped.

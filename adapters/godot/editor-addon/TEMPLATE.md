# Godot debug editor add-on template

This is debug infrastructure for `verify-<game>`. Enable it only in the editor, not in the player release.

`/gdp1-setup-proj-verify` specializes this for the game repo. Use a Godot editor plugin, which Godot 4.7 documents. Do not invent an editor API.

## What it must do

- Run while the Godot editor is open.
- Write `.cursor/gdpstack/engine-jobs/status` while the editor is open, and delete that status file when the editor closes.
- Record the time of the last status write in the status file.
- Read `.cursor/gdpstack/engine-jobs/job`.
- Do one verb from that job inside the open editor: doctor, drive, `drive suite`, cleanup, composition pin, packed export, checkpoint, or restore.
- Write `.cursor/gdpstack/engine-jobs/result`.
- Run git for `checkpoint` and `restore`, using the snapshot rules in `docs/for-agent/edit-checkpoint.md`.
- Delete the job file after reading the job.
- Delete the result file when the next job starts, when cleanup runs, and when the editor closes.

## What it must not do

- Ship in the player release
- Accept a verb that is not in the list above
- Run as a terminal command that the agent starts

## Placement

Write the add-on under the game project, not inside the gdpstack plugin folder. The generated `verify-<game>` skill must say how to enable it, the status refresh interval, and the file paths in `docs/for-agent/verify-playtest.md`.

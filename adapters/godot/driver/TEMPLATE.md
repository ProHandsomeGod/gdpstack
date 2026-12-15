# Godot in-process driver template

This is test infrastructure for `verify-<game>`. Add it only to a verify or debug export preset, not to the player release.

`/gdp1-setup-proj-verify` specializes this for the game repo. Do not invent APIs past Godot 4.7 / 4.7.2-stable docs.

## What it must do

- Stay installed as the one debug driver for all playtests. Each test writes a plan for this driver, then deletes that plan when the test is done. Real-time control, when available, is an extra run, not a substitute for the driver.
- Live in-process in the running game, for example as a debug-only autoload or addon.
- Read a per-test plan (items to check, shortcuts, captures). Reset between tests so one test's state does not leak into the next.
- Accept inspect and input in-process only, with `Input.parse_input_event` and `Viewport.push_input`.
- For a real-time playtest, may set `Engine.time_scale` below 1 when the agent cannot complete a checkable action at normal speed. Restore it to 1 before cleanup finishes. Feel and fun still need a real-time sample, or those judgments are not a pass.
- Stop the tree with `SceneTree.quit`. Do not call `OS.quit()`.
- For a visual capture, wait for `await RenderingServer.frame_post_draw`, then use `Viewport.get_texture`. Never do this in headless: it disables all rendering, RenderingServer methods return dummy values, and there are no pixels.

## What it must not do

- Ship in the player release
- Use DAP or remote-debug as a scene-tree bus
- Inject input at the OS level
- Use `Input.action_press` if the game handles input in `_input()`
- Treat physics as deterministic
- Claim a screenshot from a headless run is visual proof

## Placement

Install one debug driver under the game project, not inside the gdpstack plugin folder. Prefer a path under a debug folder that the generated skill documents. Do not create a new driver script per test. Each test writes a plan for this driver; list that plan on `.cursor/gdpstack/trash-holding/run-cleanup.md`, and delete the plan when the test is done. The installed driver stays. Always use this installed driver for the windowed path when a documented inspect/input path exists. Real-time control, when available, is an extra run; both must pass. The driver must not ship in the player release. The generated `verify-<game>` skill must say how to enable drive, how to invoke it, and where the per-test plan goes.

## expected behavior

the driver plays and captures evidence. it is not the rule. do not treat a hardcoded string in this driver or in a driver plan as the pass or fail rule unless the assigned task, the feature map, or project rules required that wording.

# Godot in-process driver template

This is test infrastructure for `verify-<game>`. Add it only to a verify or debug export preset, not to the player release.

`/gdp1-setup-proj-verify` specializes this for the game repo. Do not invent APIs past Godot 4.7 / 4.7.2-stable docs.

## What it must do

- Be created for one windowed test, then deleted after that test. Real-time control, when available, is an extra run, not a substitute for the driver.
- Live in-process in the running game, for example as a debug-only autoload or addon for that test.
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

Write each per-test driver under the game project, not inside the gdpstack plugin folder. Prefer a short-lived path for that test, for example under a debug folder the generated skill documents. Do not keep one leftover driver shared across tests. Delete the per-test driver after the test, and list it on `.cursor/gdpstack/trash-holding/run-cleanup.md`. Always write a per-test driver for the windowed path when a documented inspect/input path exists. Real-time control, when available, is an extra run; both must pass. The generated `verify-<game>` skill must say how to enable drive and how to invoke it.

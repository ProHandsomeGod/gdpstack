# Godot in-process driver template

This is test infrastructure for `verify-<game>`. Add it only to a verify or debug export preset, not to the player release.

The create skill specializes this for the game repo. Do not invent APIs past Godot 4.7 / 4.7.2-stable docs.

## What it must do

- Live in-process in the running game, for example as a debug-only autoload or addon.
- Accept inspect and input in-process only, with `Input.parse_input_event` and `Viewport.push_input`.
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

Write the driver under the game project, not inside the gd-pstack plugin folder. Name the files clearly, for example `addons/gd-pstack-driver/` or a debug autoload the generated skill documents. The generated `verify-<game>` skill must say how to enable it and how to invoke it.

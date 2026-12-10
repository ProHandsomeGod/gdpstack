# Official adapter contract

An official adapter is optional help for a known engine. It is not what makes gdpstack work on a game project. The project-local rule and the generated `verify-<game>` skill are.

This file is the schema. The Godot pack at `adapters/godot/` is the first instance. Do not invent engine APIs. Only document what that engine's version already documents.

To add an adapter, create `adapters/<id>/ADAPTER.md` (plus any templates it names) and add its marker to the detect list in `skills/gdp1-setup/SKILL.md` and `skills/gdp1-setup-proj-verify/SKILL.md`. Those skills run inside the game project, so they must carry the detect list themselves.

## What an ADAPTER.md must declare

### Identity

- `id` — short slug, for example `godot`
- display name

### Detect

- Marker paths relative to the project root
- How to read the engine version, or `unknown` if it cannot be read
- First matching official adapter wins. If two match, stop and ask. Auto-invoke writes nothing in that case.
- Unknown means no pack matched, not "this is not a game." Setup and `/gdp1-setup-proj-verify` still observe the project first and only ask what they cannot observe.

### Bounds

- Supported versions
- If the project is outside them: warn, and do not claim version-bounded behavior. The core rule may still be written.

### Composition

- `inventory_objects` — what to inventory before creating something new
- `place_and_tune_document` and `reusable_instance`, or none

### Surfaces

For each of `logic`, `packed_smoke`, `visual`, and `player_eval`:

- Supported or not
- A documented launch recipe
- Valid evidence, and evidence that is not valid

### Driver

- Supported or not
- The documented inspect/input mechanism only. If the engine has no documented agent-callable inspect/input path, the driver is not supported.
- Debug-only templates. They must not ship in the player release.
- If the engine documents a time-scale or slow-mo path, the adapter may allow it as debug bullet-time for real-time playtests. Cleanup must restore normal time. Do not invent one. Feel and fun still need a real-time sample, or those judgments are not a pass.
- Do not invent a shared driver that claims to work on every engine. Keep one installed debug driver per project for the windowed path. Each test writes a plan for that driver, and deletes the plan after that test. If real-time control is also available, that is one extra run; both must pass.

### Editor add-on

- Supported or not
- A debug-only editor add-on that runs while the editor is open
- It reads the job file, writes the result file, and keeps the status file fresh, as in `docs/for-agent/verify-playtest.md`
- It runs git for a `checkpoint` or `restore` job
- It deletes the one-time job file and result file after they are no longer used
- Use only an editor add-on mechanism that the engine documents. Do not invent one.
- Do not invent one add-on that claims to work on every engine
- Template: `adapters/<id>/editor-addon/TEMPLATE.md` when the pack ships one

### Pitfalls

- Fail-closed rules for this engine

### Skill defaults

- Starter Launch, Doctor, Drive, Evidence, and Cleanup text that `/gdp1-setup-proj-verify` can specialize

## Ownership

- Adapter packs live in this plugin.
- The project rule and `verify-<game>` live in the game repo.
- Setup writes the rule.
- `/gdp1-setup-proj-verify` writes `verify-<game>` and patches the skill name into the rule.
- Agents doing work only see that rule and that skill. Playbooks never see adapters.

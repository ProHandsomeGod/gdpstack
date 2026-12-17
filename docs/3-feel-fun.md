# feel and fun

`/gdp5-evalp-feel-fun` and `/gdp4-more-fun` are the feel and fun eval and improve path. they can go deep, and a run may take longer. they work on any game type, on a blast radius, one system or slice, or the whole game.

first a desk-review loop reads maps, codes, and scenes. that loop is a design and implementation review, not a feel pass. then a playtest loop judges feel and fun from a thorough play of that scope (notes, video, a real-time sample, and `playtester`). a pass is desk review plus both feel and fun. a fail names the broken observables. inconclusive is not a pass. feel-fun cannot pass on headless alone. the improve skill starts from that diagnosis and changes real play in the same scope, not only presentation chrome. playtest evidence and shared play are in [verify playtest](3-verify-playtest.md).

```mermaid
flowchart TD
    A["/gdp5-evalp-feel-fun"] --> B[lock scope and game type]
    B --> DR{"desk review: same subagent eval-and-fix"}
    DR -->|finished after a fix| DRNEW["spawn new subagent"]
    DRNEW --> DR
    DR -->|pass, no fix| PT{"playtest: same subagent eval-and-fix"}
    PT -->|finished after a fix| PTNEW["spawn new subagent"]
    PTNEW --> DR
    PT -->|pass, no fix| H[passed, with diagnosis]
    H --> I{user asked to improve anyway?}
    I -->|yes| F["/gdp4-more-fun: in scope"]
    F --> A
    I -->|no| J[stop]
```

## scope

- the user can declare a scope. a declared scope wins over the default.
- blast radius, when the main thread runs feel-fun after a task.
- one named system, feature, or slice, when you name it.
- the whole game, on a direct whole-game call, a direct `/gdp6-evalp-medium` call, a direct `/gdp6-evalp-full` call, or a distinct ultimate call.
- the scope that caller named, when `/game-dev-mode` calls a batch from light through ultimate, including ultimate's full test (blast radius).

the run stays inside that scope. a deep pass on a jump or a combat system may change that play a lot. it must not invent a new meta-progression, companion, or economy layer just to apply more psychology.

the same skills work for any game type. a visual novel, a fighting game, a cozy builder, and a horror game do not share a mandatory feature list. if a lens does not apply, it is N/A, not a fail.

## eval

`/gdp5-evalp-feel-fun` locks the scope and the game type, desk-reviews maps and scenes, plays that scope thoroughly, and walks a lens catalog as observations, not as a score. in a shared playtest set, it starts from the shared play; if the lenses are not yet judgeable, it may play more in the scope before a verdict. feature, system, perf, and logic can still eval from the shared evidence.

the gate is binary. feel: control is responsive and readable; the player can tell what happened and attribute it to their action; interface friction counts only when it blocked play or confidence. fun: the repeated real-play loop is itself satisfying; the session was engaged rather than bored or overwhelmed; play felt authored rather than the game playing the player; characters or player-made work are judged only when they exist.

it always returns a diagnosis: game type, N/A list, strengths to protect, named weaknesses, and which levers fit this scope. a pass still includes that diagnosis.

## improve

`/gdp4-more-fun` is a pass on that scope, not one juice change. it starts from the diagnosis (or builds one if you called it alone). improve is two waves: suitable psychology and HCI informed lever changes, then a creative "make it a LOT more fun" pass in the same scope. both waves protect listed strengths, and skip N/A and the do-not-use list.

in a containing flow, and only when feel-fun is in that flow, it runs only after a feel or fun fail, then the playtest set re-runs until the gate passes, or until unfixable or a declared cap. a further run after a pass happens only when you call `/gdp4-more-fun`, or ask to improve a system or the whole game.

## lenses

almost always: control and embodiment; readability and attribution; interface friction only when it blocked play; whether the repeated real-play loop is itself satisfying; flow as symptoms (engaged, bored, or overwhelmed, with clear goals and feedback); authored play and competence.

only if the scope has them: character or social presence; real authorship or construction; randomness as variety or fairness, not as compulsion; encounter or session closure.

psychological perspective, deepening feel, mastery, authorship, and the real loop, do not stack retention hooks.

## in the default flow

containing flows include this skill only when the feel-fun setting is on. a direct call still runs. see [settings](1-settings.md). go-on rules are in [work flow](1-work-flow.md). a full-map run is in [full test](3-full-test.md) and [ultimate](4-ultimate.md).

## techniques to try

check whether psychology, hci, and these can be added or used to boost feel and fun. do not fail only because the game lacks a technique.

- coyote time
- hitstop
- impact frame
- perceived latency
- optimistic ui
- progressive disclosure
- information scent
- liveness

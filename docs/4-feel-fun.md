# feel and fun: `/gdp5-evalp-feel-fun`, `/gdp4-more-fun`

## eval

`/gdp5-evalp-feel-fun` locks the scope and the game type, reviews maps and scenes, playtest, and visual observations.

- feel: control is responsive and readable. the player can tell what happened and attribute it to their action.
- fun: the repeated real-play loop is itself satisfying. the session was engaged rather than bored or overwhelmed. play felt authored.
- returns a diagnosis: game type, N/A list, strengths to protect, named weaknesses, and which levers fit this scope.

## improve

- improve is two waves: suitable psychology and HCI, then a creative "make it a LOT more fun" in the same scope.
    - protect listed strengths, and skip N/A list.

## lenses

almost always:
- control and embodiment
- readability and attribution
- interface friction only when it blocked play
- whether the repeated real-play loop is itself satisfying
- flow as symptoms (engaged, bored, or overwhelmed, with clear goals and feedback)
- authored play and competence

only if the scope has them:
- character or social presence
- real authorship or construction
- randomness as variety or fairness, not as compulsion
- encounter or session closure
- psychological perspective, deepening feel, mastery, authorship, and the real loop.

## techniques to try

check whether psychology, hci, and these can be added or used to boost feel and fun:
- coyote time
- hitstop
- impact frame
- perceived latency
- optimistic ui
- progressive disclosure
- information scent
- liveness

```mermaid
flowchart TD
    A["/gdp5-evalp-feel-fun"] --> B[find scope and game type]
    B --> DR{"desk review: eval and fix"}
    DR -->|finished after a fix| DRNEW["spawn new subagent"]
    DRNEW --> DR
    DR -->|pass, no fix| PT{"playtest: eval and fix"}
    PT -->|finished after a fix| PTNEW["spawn new subagent"]
    PTNEW --> DR
    PT -->|pass, no fix| H[diagnosis]
    H --> I{improve anyway?}
    I -->|yes| F["/gdp4-more-fun in scope"]
    F --> A
    I -->|no| J[stop]
```

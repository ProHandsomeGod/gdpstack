# what happened: `/gdp2-what-happened`.

the table has three columns. simple and concise:
- what changed: say changed from [original] to [after edit].
- purpose: why, in plain words that are easy to understand.
- blast radius: which scripts, scenes, and other assets, and which features or systems, are affected in which part.

at the conclusion of `/game-dev-mode` and each project eval skills, print every tables from the whole run. tables stay in run order, separated by section sub headings.

```mermaid
flowchart TD
    A["after an edit stage | conclusion"] --> B["/gdp2-what-happened"]
    B --> C["table: what changed, purpose, blast radius"]
    C --> D[next step]
```

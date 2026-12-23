# work flow: `/game-dev-mode`

main agent only does the coordinator duties:
- writes `# heading` on each state
- copies the flow steps into the session todolist tool
- confirms macro direction
- delegates to sub agents
- outputs change tables to the user
- check if the todos are done

edits follow:
- gdpstack rules at `<project folder>/.gdpstack/rules/edit-rules.md`.
- user project rules at `<project folder>/.gdpstack/rules/project-rules.md`.

if an edit broke a game that used to be fine, it restore.

```mermaid
flowchart TD
    gdm["/game-dev-mode"] --> read["read settings, project-rules, gdpstack rules"]
    read --> plan["plan tasks, todo"]

    subgraph mains["main tasks"]
        plan --> setting{"effort? task easy? pstack?"}
        setting -->|"minimal | light | no pstack | easy task"| task["a task per subagent"]
        setting -->|"(ultimate | hard task) & pstack"| inner["write .gdpstack/inner-loop.md"]
        inner --> poteto["a task per /poteto-mode subagent"]

        task --> eval{"eval and fix loop"}
        poteto --> eval
        eval -->|finished, fixed| sub["new subagent to eval"]
        sub --> eval
        eval -->|pass, no fix| map["update maps"]
    end

    map --> setting2{"effort?"}
    subgraph evals["eval on blast radius"]
        setting2 -->|light| light["light eval skill"]
        setting2 -->|medium| med["medium eval skill"]
        setting2 -->|full| full["full eval skill"]
        setting2 -->|ultimate| ult["ultimate eval skill"]
    end

    setting2 -->|minimal| output["output what why where edited"]
    light --> output
    med --> output
    full --> output
    ult --> output
    output --> clean["leftover cleanup"]
    clean --> fin["finish"]
```

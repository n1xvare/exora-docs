# Dropdown

![Dropdown](../assets/dd.png){ .shot width="560" }

## Single choice

```lua
local mode = Section:Dropdown({
    Title = "Target part",
    Options = { "Head", "Torso", "Closest" },
    Default = "Head",
    Flag = "target_part",
    Callback = function(choice) print(choice) end,
})
```

## Multiple choice

With `Multi = true` the user can tick several options. `Default` and the value are lists.

```lua
local parts = Section:Dropdown({
    Title = "Ignore",
    Options = { "Teammates", "Friends", "Dead players" },
    Multi = true,
    Default = { "Teammates" },
    Callback = function(list)
        print(table.concat(list, ", "))
    end,
})
```

The field shows the chosen options separated by commas, or `None`.

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Dropdown"` |
| `Options` | list of strings | `{}` |
| `Default` | string, or list with `Multi` | first option, or empty list |
| `Multi` | boolean | `false` |
| `Flag` | string | none |
| `Callback` | `function(value)` | none |

## Methods

```lua
mode:Set("Torso")
parts:Set({ "Friends", "Dead players" })
print(mode:Get())

-- replace the list, for example with the current players
local names = {}
for _, p in ipairs(game.Players:GetPlayers()) do table.insert(names, p.Name) end
mode:SetOptions(names)
```

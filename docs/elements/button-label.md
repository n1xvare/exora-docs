# Button and label

## Button

A full-width button. It has no value and no flag.

```lua
Section:Button({
    Title = "Rejoin",
    Callback = function()
        game:GetService("TeleportService"):Teleport(game.PlaceId)
    end,
})
```

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Button"` |
| `Callback` | `function()` | none |

## Label

A line of grey text, useful for hints.

```lua
local status = Section:Label("Waiting for a target...")
status:Set("Target: Builderman")
```

`Section:Label` takes either a string or a table with `Title`.

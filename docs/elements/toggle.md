# Toggle

A checkbox with a label. Clicking anywhere on the row switches it.

```lua
local esp = Section:Toggle({
    Title = "Player ESP",
    Default = false,
    Flag = "esp",
    Callback = function(on)
        print("ESP", on)
    end,
})
```

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Toggle"` |
| `Default` | boolean | `false` |
| `Flag` | string | none |
| `Callback` | `function(on)` | none |
| `Inline` | `function(I)` | none |

## Methods

```lua
esp:Set(true)          -- switch on and run the callback
esp:Set(false, true)   -- switch off silently
print(esp:Get(), esp.Value)
```

## Inline settings

`Inline` adds a gear icon on the right of the toggle. Clicking it opens a small menu next to the toggle, which is handy for options that only matter when the toggle is on.

```lua
Section:Toggle({
    Title = "Player ESP",
    Flag = "esp",
    Inline = function(I)
        I:Toggle({ Title = "Show names", Default = true, Flag = "esp_names" })
        I:Slider({ Title = "Max distance", Min = 50, Max = 1000, Default = 400, Suffix = " m", Paren = false })
        I:Dropdown({ Title = "Box style", Options = { "Corners", "Full" }, Default = "Corners" })
    end,
})
```

The function runs every time the menu opens, so the elements inside it are created fresh each time. Give them a `Flag` if you need their values elsewhere, and read them from `Exora.Flags`.

## Hotkeys

Any toggle can be bound to a key combo, either by the user in the hotkey manager or from code. See [hotkeys](../hotkeys.md).

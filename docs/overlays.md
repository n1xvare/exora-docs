# Indicators

A compact HUD in the menu's accent color: a watermark line, the list of enabled features, keybinds, spectators, cooldowns and notifications. Small type, one accent line on top of each box, quiet motion. Boxes stack in a left and a right column, and boxes in one column share a width.

![Indicators](assets/hud.png){ .shot }

```lua
local HUD = Window:Indicators({
    Widgets = { Watermark = true, Modules = true, Keybinds = true, Cooldowns = true },
})
```

| Option | Type | Default |
|---|---|---|
| `Widgets` | table of names | Watermark, Modules, Keybinds, Cooldowns |
| `Scale` | number | `1` (on top of the screen size) |
| `Title`, `Subtitle` | string | the window's |
| `EditKey` | KeyCode | `Insert` |

Boxes: `Watermark`, `Modules`, `Keybinds`, `Spectators`, `Cooldowns`.

## Filled by the menu

- **Modules** lists every enabled toggle that has `Indicator = true` or a hotkey, and active Toggle-mode keybinds. The longest name is on top, the key is in brackets.
- **Keybinds** lists the active binds with their key or mode.
- The accent follows `Exora:SetAccent` and the color picker.

## Edit mode

Press **Insert**. Drag a box anywhere, drop it near the left or right edge to dock it in that column. `HUD:SaveLayout()` and `HUD:LoadLayout()` keep the layout between runs.

## Calls

```lua
HUD:Show("Spectators", true)
HUD:AddModule("Fly", nil, "F")             HUD:RemoveModule("Fly")
HUD:AddKeybind("Thirdperson", nil, "MMB")  HUD:RemoveKeybind("Thirdperson")
HUD:AddSpectator("Name")                   HUD:RemoveSpectator("Name")
HUD:AddCooldown("Dash", nil, nil, 5)       HUD:TriggerCooldown("Dash")
HUD:SetEditMode(true)
```

## Notifications

```lua
Window:Notify({ Title = "Config saved", Text = "InFamous/default.json", Duration = 4 })
```

Small boxes stack in the bottom right corner, a line under each one shows the time left. `Exora:Notify(...)` does the same.

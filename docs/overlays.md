# Indicators

HUD boxes made from the menu's own parts: the same dark surface with the warm accent glow, section-style headers, checkboxes, key fields and slider bars. There is a watermark, the list of enabled features, keybinds, spectators, cooldowns and notifications. Boxes stack in a left and a right column, share a width per column, and rows slide in and out.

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

- **Modules** lists every enabled toggle that has `Indicator = true` or a hotkey, and active Toggle-mode keybinds. Each row has a checkbox and the key in a field on the right.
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

Small boxes stack in the bottom right corner, a slider-like line under each one shows the time left. `Exora:Notify(...)` does the same.

# Indicators

HUD widgets in the menu's accent color: watermark, active modules, keybinds, cooldowns, notifications, effects, spectators, a player card and a radar. Each widget is its own plate in front of the camera, so it is sharp and can lean toward you like a cockpit HUD, or stay straight.

```lua
local HUD = Window:Indicators({
    Widgets = { Watermark = true, Modules = true, Keybinds = true, Cooldowns = true },
    Tilt = 23,        -- 0 = everything straight
    Blur = true,      -- blurred glass behind the widgets
})
```

| Option | Type | Default |
|---|---|---|
| `Widgets` | table of names | Watermark, Modules, Keybinds, Cooldowns |
| `Tilt` | number or `0` | `23` |
| `Straight` | table of names | none (these widgets stay flat) |
| `Blur` | boolean | `true` |
| `Opacity` | number | `0.72` |
| `Scale` | number | follows the screen height |
| `Title`, `Subtitle` | string | the window's |
| `EditKey` | KeyCode | `Insert` |

Widget names: `Watermark`, `Modules`, `Keybinds`, `Cooldowns`, `Notifications`, `Effects`, `Spectators`, `Player`, `Radar`.

## Edit mode

Press **Insert**. Drag a widget anywhere, drop it near the left or right edge to dock it in that column. **Right click** a widget to switch it between tilted and straight. The cross in a header hides the widget. `HUD:SaveLayout()` and `HUD:LoadLayout()` keep the layout between runs.

## Filled by the menu

- **Modules** shows every enabled toggle that has `Indicator = true` or a hotkey, and active Toggle-mode keybinds.
- **Keybinds** shows the active binds with their keys.
- The accent follows `Exora:SetAccent` and the color picker.

Pick an icon for a toggle with `Icon`: `Section:Toggle({ Title = "Bunnyhop", Indicator = true, Icon = "hop" })`.

## Calls

```lua
HUD:Show("Radar", true)
HUD:SetTilt("Watermark", false)            -- straight
HUD:Set("Perspective", false)              -- all straight
HUD:Set("Blur", false)
HUD:AddModule("Fly", "bolt", "F")          HUD:RemoveModule("Fly")
HUD:AddCooldown("Dash", "run", Color3.fromRGB(255, 96, 96), 5)
HUD:TriggerCooldown("Dash")
HUD:AddEffect("Speed boost", "run", 8)
HUD:AddSpectator("Name")                   HUD:RemoveSpectator("Name")
HUD:SetPlayer({ Weapon = "AK-47", Ammo = "24 / 90", Kills = 18 })
HUD:SetEditMode(true)
```

Icons: `user`, `users`, `eye`, `keyboard`, `flask`, `heart`, `kill`, `skull`, `grenade`, `smoke`, `flash`, `bolt`, `target`, `sun`, `clockback`, `peek`, `recoil`, `hop`, `glow`, `shield`, `arrow`, `run`, `crosshair`, `ghost`, `dot`, `wifi`, `gear`, `monitor`, `cpu`, `clock`.

## Notifications

```lua
Window:Notify({ Title = "Config saved", Text = "Stored in InFamous/default.json", Icon = "shield", Duration = 4 })
```

They show up in the Notifications widget with a countdown and a bar. The widget appears by itself and hides when it's empty. `Exora:Notify(...)` does the same.

# Indicators

Small cards with the same look as the menu. They stack by themselves in two columns: the watermark, features, notifications and timers on the left, the player list and keybinds on the right. Rows slide in and out and the cards resize smoothly. They stay on screen when the menu is hidden.

Both columns are slightly turned inward in 3D, like a HUD in a car. Set the angle with `IndicatorTilt` in `CreateWindow` (default `14`, `0` for flat cards). Drag a card to take it out of its column, the cross in a card's header hides it. Pass `Dock = "Left"` or `"Right"` to move a card to the other column, or `Position = UDim2` for a flat card at a fixed spot.

## Watermark

```lua
local wm = Window:Watermark({
    Text = "My Script",
    Segments = { "fps", "ping", "time" },
})
```

| Option | Type | Default |
|---|---|---|
| `Text` | string | window title |
| `Segments` | table | `{ "fps", "ping", "time" }` |
| `Position` | UDim2 | docked in the left column |
| `Size` | number | `1` |
| `Visible` | boolean | `true` |

Built-in segments are `"fps"`, `"ping"`, `"time"`, `"user"` and `"game"`. A segment can also be a function that returns a string, it's called twice a second:

```lua
wm:SetSegments({ "fps", function() return #game.Players:GetPlayers() .. " players" end })
```

Methods: `wm:SetText(text)`, `wm:SetSegments(list)`, `wm:SetVisible(on)`, `wm:Destroy()`.

## Keybind list

```lua
local list = Window:KeybindList({ OnlyActive = false })
```

It lists every [Keybind](elements/keybind.md) element and every toggle bound in the [hotkey manager](hotkeys.md). Active binds get an accent dot and a highlighted key, the counter in the corner shows how many are on.

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Keybinds"` |
| `OnlyActive` | boolean | `false` |
| `Position` | UDim2 | docked in the right column |
| `Width` | number | `158` |
| `Size` | number | `1` |
| `Visible` | boolean | `true` |

Methods: `list:SetVisible(on)`, `list:SetOnlyActive(on)`, `list:Destroy()`.

A common setup is a toggle for each card in your settings page:

```lua
Section:Toggle({ Title = "Watermark", Default = true, Callback = function(v) wm:SetVisible(v) end })
Section:Toggle({ Title = "Keybind list", Default = true, Callback = function(v) list:SetVisible(v) end })
```

## Feature list

```lua
local features = Window:FeatureList({})
Section:Toggle({ Title = "Fly", Indicator = true, Icon = "world" })
```

Shows every enabled toggle that has `Indicator = true` or a hotkey, and every active Toggle-mode keybind. Each one is its own small card with an icon and the key on the right. The icon is the toggle's `Icon` or its page icon.

Add your own rows with `features:Add("id", { Name = "Fly", Key = "F", Icon = "world" })` and remove them with `features:Drop("id")`.

## Timers

```lua
local cd = Window:Timers({ Title = "Cooldowns" })
cd:Start("Dash", 5, { Icon = "aimbot" })
```

The bar fills while the timer runs, then the row says Ready. `cd:Start` again restarts it, `cd:Stop(name)` removes the row. Options: `ReadyText` per timer.

## Player list

```lua
Window:PlayerList({ Title = "Nearby", Max = 5, Range = 300, Close = 25 })
```

The closest players with their distance, refreshed twice a second. Players closer than `Close` studs get the accent color.

For any other list use `Window:InfoList({ Title, Icon })` and fill it yourself: `list:Set(id, { Name = "Boss", Value = "12k HP", Active = true })`, `list:Remove(id)`, `list:Clear()`.

## Notifications

```lua
Window:Notify({ Title = "Config saved", Text = "Stored in InFamous/default.json", Icon = "save", Duration = 4 })
```

Notifications show up in the left column as small cards with a countdown and a thin bar. A click closes one early, and the oldest goes away when more than four are on screen. `Exora:Notify(...)` does the same for the current window.

All cards have `SetVisible(on)` and `Destroy()`.

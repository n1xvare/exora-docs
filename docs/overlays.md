# Watermark and keybind list

Two small cards with the same look as the menu. They live outside the window, so they stay on screen when the menu is hidden. Drag them anywhere with the mouse.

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
| `Position` | UDim2 | top left corner |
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
| `Position` | UDim2 | middle of the left edge |
| `Width` | number | `158` |
| `Size` | number | `1` |
| `Visible` | boolean | `true` |

Methods: `list:SetVisible(on)`, `list:SetOnlyActive(on)`, `list:Destroy()`.

A common setup is a toggle for each card in your settings page:

```lua
Section:Toggle({ Title = "Watermark", Default = true, Callback = function(v) wm:SetVisible(v) end })
Section:Toggle({ Title = "Keybind list", Default = true, Callback = function(v) list:SetVisible(v) end })
```

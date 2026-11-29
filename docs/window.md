# Creating a window

```lua
local Window = Exora:CreateWindow({
    Title = "My Script",
    Subtitle = "internal",
    ToggleKey = Enum.KeyCode.RightShift,
    Theme = "Dark",
    Accent = { Color3.fromRGB(245, 245, 248), Color3.fromRGB(150, 150, 158) },
    Width = 448,
    Height = 359,
})
```

Use one window per script. If you run the script again, call `Window:Destroy()` on the old window first, or you will have two menus on screen.

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `Title` | string | `"Exora"` | Name in the header. |
| `Subtitle` | string | `"internal"` | Small grey text next to the title. |
| `ToggleKey` | `Enum.KeyCode` | `RightShift` | Key that hides and shows the menu. |
| `Theme` | string | `"Dark"` | `"Dark"` or `"Light"`. |
| `Accent` | `{Color3, Color3}` | orange pair | The two accent colors. See [themes](themes.md). |
| `Width`, `Height` | number | `448`, `359` | Window size in menu units. Width 400 to 1000, height 300 to 760. |
| `Size` | number | `1` | Zoom for the whole menu, 0.5 to 1.6. |
| `Scale` | number | auto | Base scale. Leave it out and the menu sizes itself to the screen. |
| `Header` | string | `"Top"` | Where the header sits. See [layout zones](zones.md). |
| `Nav` | string | `"LeftOut"` | Where the page bar sits. |
| `Tabs` | string | `"Top"` | Where the tab bar sits. |
| `PinFollow` | boolean | `true` | Pinned panel follows your character. See [3D pin mode](pin.md). |
| `Levitate` | boolean | `true` | Pinned panel floats and bobs. |
| `Snap` | boolean | `false` | Pinned panel sticks to walls and floors when moved. |
| `PinBar` | boolean | `true` | Shows the control bar while pinned. |
| `AssetsURL` | string | built in | Where icons and images are downloaded from. Only change this if you host them yourself. |

## Showing and hiding

```lua
Window:Toggle()            -- hide if shown, show if hidden
Window:SetVisible(false)
print(Window.Visible)
```

## Size and zoom

The bottom-right corner of the window is a resize grip. Dragging it diagonally zooms everything inside; dragging only sideways or only down gives the window more room. The same from code:

```lua
Window:SetSize(600, 420)   -- more room, text stays the same size
Window:SetSize(600, nil)   -- only width
print(Window:GetSize())    -- 600 420

Window:SetScale(1.2)       -- zoom everything, 0.5 to 1.6
print(Window:GetScale())
```

When the user changes the size with the grip, `Window.OnSize` runs. Use it to keep a slider in sync:

```lua
local widthSlider = Section:Slider({ Title = "Menu width", Min = 400, Max = 1000, Default = 448,
    Paren = false, Callback = function(v) Window:SetSize(v, nil) end })

Window.OnSize = function(w, h)
    widthSlider:Set(w, true)   -- true = don't fire the callback again
end
```

`Window.OnScale(v)` works the same way for zoom.

## Removing the window

```lua
Window:Destroy()
```

This removes the menu, the 3D panel if it's pinned, and the input connections the library made.

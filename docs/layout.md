# Pages, tabs and sections

The menu is built in four levels:

```
Window
└── Page      (button in the page bar, with an icon)
    └── Tab   (button in the tab bar)
        └── Section   (a box in the left or right column)
            └── elements: toggles, sliders, ...
```

## Pages

```lua
local Combat = Window:Page({ Title = "Combat", Icon = "aimbot" })
local Visuals = Window:Page({ Title = "Visuals", Icon = "players" })
```

| Option | Default | Notes |
|---|---|---|
| `Title` | `"Page"` | Shown under the icon. Keep it short, about 8 characters. |
| `Icon` | `"aimbot"` | One of the [built-in icons](icons.md). |

The first page you create is opened at start. Switch from code with `Window:SelectPage(Visuals)`.

## Tabs

```lua
local General = Combat:Tab({ Title = "General" })
local Misc = Combat:Tab({ Title = "Miscellaneous", Short = "Misc" })
```

`Short` is used when the tab bar is moved to a side column, where long names don't fit. Switch from code with `Combat:SelectTab(Misc)`.

## Sections

```lua
local Aim = General:Section({ Title = "Aim", Side = "Left" })
local Trigger = General:Section({ Title = "Trigger", Side = "Right" })
```

`Side` is `"Left"` or `"Right"`. Leave it out and the section goes to the shorter column. You can also pass just the title: `General:Section("Aim")`.

Sections grow to fit their elements. When a tab is taller than the window, it scrolls.

![Window layout](assets/settings.jpg){ .shot width="640" }

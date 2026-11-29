# Layout zones

The header, the page bar and the tab bar are separate blocks. Each one can be dragged with the mouse to another side of the window, inside or outside it. The content reflows while you drag, and the spot where the block will land is highlighted.

- **Header**: drag it by the logo.
- **Page bar**: drag it by any page icon.
- **Tab bar**: drag it by any tab.

The side is picked by whichever edge the cursor is closest to. Outside the window you get the outer zone on that side, inside the window the inner one.

## Available zones

| Block | Zones | Default |
|---|---|---|
| `Header` | `Top`, `TopOut`, `Left`, `Right`, `RightOut` | `Top` |
| `Nav` (page bar) | `LeftOut`, `Left`, `RightOut`, `Bottom`, `TopOut` | `LeftOut` |
| `Tabs` | `Top`, `TopOut`, `Bottom`, `Left`, `RightOut` | `Top` |

`Out` zones sit outside the window as a separate floating bar. The rest are inside the window.

## From code

```lua
Window:SetZone("Nav", "Bottom")
Window:SetZone("Tabs", "Left")
```

`SetZone` returns `false` if the zone name isn't valid for that block.

Or set them when creating the window:

```lua
Exora:CreateWindow({ Title = "My Script", Header = "Top", Nav = "Left", Tabs = "Bottom" })
```

The layout is saved in [configs](configs.md).

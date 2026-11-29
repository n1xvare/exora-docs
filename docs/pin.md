# 3D pin mode

The pin icon in the header turns the menu into a panel in the game world. It hangs next to your character, and everything on it keeps working: toggles, sliders, dropdowns, dragging blocks and hotkeys. Click the pin again (or **Unpin** on the bar) and the menu goes back to the screen exactly as it was.

The panel has a thin body on the sides and a cover with the logo on the back, so it looks right from any angle.

![Pinned panel with the control bar](assets/pin-bar.jpg){ .shot }

![Back of the pinned panel](assets/pin-back.jpg){ .shot }

## Controls

| Action | How |
|---|---|
| Move the panel | Drag any empty spot on it. |
| Tilt it | Hold <kbd>Ctrl</kbd> (or <kbd>R</kbd>) while dragging. Left and right turns it, up and down tilts it. |
| Closer or further | The **−** and **+** buttons on the bar (click for a step, hold to move smoothly), or the mouse wheel while holding the panel. |
| Resize | Drag the bottom-right corner. In 3D there's no size limit. |
| Leave it in place | **Attached to you** on the bar switches to **Free in world**. |
| Bring it back | **Attached to you** again. The panel flies back to you from where it was. |
| Stick it to surfaces | **Snap** on the bar. While moving, the panel stands on floors, lies flat on walls and hangs under ceilings. |

While the panel is attached it follows your character, leans a little when you move and slowly bobs up and down. A panel snapped to a surface stays where it is.

## The bar

While pinned, a bar at the top of the screen shows the controls above plus **Unpin**. You can turn it off; the pin icon in the header still unpins.

```lua
Window:SetPinBar(false)
```

## From code

```lua
Window:SetPinned(true)     -- pin
Window:SetPinned(false)    -- back to the screen
print(Window.Pinned)

Window:SetPinFollow(false) -- leave the panel where it is
Window:SetLevitate(false)  -- no floating
Window:SetSnap(true)       -- stick to surfaces
Window:PushPinned(2)       -- 2 studs further away, negative = closer
```

The same settings as window options:

```lua
Exora:CreateWindow({
    Title = "My Script",
    PinFollow = true,
    Levitate = true,
    Snap = false,
    PinBar = true,
})
```

`Window.OnPinFollow(on)` and `Window.OnSnap(on)` run when the user changes these on the bar, so you can keep toggles in your settings page in sync:

```lua
local follow = Section:Toggle({ Title = "Pinned menu follows you", Default = true,
    Callback = function(v) Window:SetPinFollow(v) end })
Window.OnPinFollow = function(v) follow:Set(v, true) end
```

!!! note
    Resizing or zooming the 3D panel only affects the panel. When you unpin, the screen menu comes back with its own size and zoom.

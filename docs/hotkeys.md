# Hotkeys

Any toggle can be switched with a key combo. Users set them up in the hotkey manager; you can also bind them from code.

![Hotkey manager](assets/hotkeys.jpg){ .shot width="560" }

## Hotkey manager

The keyboard icon in the header opens it.

1. Press the record button and hold a combo, for example <kbd>A</kbd>+<kbd>S</kbd>+<kbd>D</kbd>.
2. Drag the combo onto any toggle in the menu. From now on that combo switches the toggle.
3. To remove a binding, drag it from the list onto the bin.

Toggles inside [inline settings](elements/toggle.md#inline-settings) can't be bound.

## From code

```lua
local fly = Section:Toggle({ Title = "Fly", Flag = "fly" })

Window:Bind(fly, "F")
Window:Bind(fly, "LeftControl+F")   -- combos are key names joined with +
Window:Unbind(fly)
```

Key names are `Enum.KeyCode` names: `F`, `LeftShift`, `LeftControl`, `One`, `Insert` and so on. A toggle has one binding at a time; binding it again replaces the old one.

Bindings are saved in [configs](configs.md).

## Menu key

The key that hides and shows the menu is set with `ToggleKey` when creating the window:

```lua
Exora:CreateWindow({ Title = "My Script", ToggleKey = Enum.KeyCode.Insert })
```

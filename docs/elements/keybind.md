# Keybind

A row with a key box on the right. Click the box and press a key to change it. Esc cancels, Backspace clears the bind. Right click the box to switch the mode.

```lua
local aim = Section:Keybind({
    Title = "Aim key",
    Default = Enum.KeyCode.E,
    Mode = "Hold",
    Flag = "aimkey",
    Callback = function(active)
        print("aiming", active)
    end,
})
```

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Keybind"` |
| `Default` | `Enum.KeyCode` or string | `"None"` |
| `Mode` | `"Toggle"`, `"Hold"` or `"Always"` | `"Toggle"` |
| `Flag` | string | none |
| `Callback` | `function(active)` | none |
| `Changed` | `function(key)` | none |

## Modes

- **Toggle**: every press flips the state.
- **Hold**: active while the key is held down.
- **Always**: always active, the key does nothing.

Mouse buttons work too: `MouseRight` and `MouseMiddle`.

## Methods

```lua
aim:Set(Enum.KeyCode.Q)   -- or aim:Set("Q")
aim:SetMode("Toggle")
aim:SetActive(false)
print(aim:Get(), aim.Mode, aim.Active)
```

The key is saved with [configs](../configs.md) when the element has a `Flag`. Active keybinds show up in the [Keybinds and Modules indicators](../overlays.md#filled-by-the-menu).

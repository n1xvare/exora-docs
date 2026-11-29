# Slider

```lua
local fov = Section:Slider({
    Title = "Field of view",
    Min = 1,
    Max = 180,
    Default = 70,
    Increment = 1,
    Suffix = "°",
    Flag = "fov",
    Callback = function(v) workspace.CurrentCamera.FieldOfView = v end,
})
```

| Option | Type | Default | Notes |
|---|---|---|---|
| `Title` | string | `"Slider"` | |
| `Min`, `Max` | number | `0`, `100` | |
| `Default` | number | `Min` | Clamped to `Min`..`Max`. |
| `Increment` | number | `1` | Step size. `0.1` shows one decimal place. |
| `Suffix` | string | none | Added after the number, for example `"%"` or `" ms"`. |
| `Paren` | boolean | `true` | Shows the value as `( 70% )`. Set `false` for plain `70%`. |
| `Format` | string or function | none | Custom value text. A string goes to `string.format`; a function gets the value and returns text. |
| `Flag` | string | none | |
| `Callback` | `function(v)` | none | Runs while dragging. |

## Custom value text

```lua
Section:Slider({ Title = "Delay", Min = 0, Max = 2, Increment = 0.05, Default = 0.5,
    Format = "%.2f s" })

Section:Slider({ Title = "Quality", Min = 1, Max = 3, Default = 2,
    Format = function(v) return ({ "Low", "Medium", "High" })[v] end })
```

## Methods

```lua
fov:Set(90)
fov:Set(90, true)   -- without the callback
print(fov:Get())
```

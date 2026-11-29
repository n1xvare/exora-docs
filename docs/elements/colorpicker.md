# Color picker

A row with a small color swatch. Clicking the swatch opens a picker with a saturation square, a hue bar and a hex field.

![Color picker](../assets/picker.jpg){ .shot width="560" }

```lua
local boxColor = Section:ColorPicker({
    Title = "Box color",
    Default = Color3.fromRGB(255, 255, 255),
    Flag = "box_color",
    Callback = function(c) print(c) end,
})
```

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Color"` |
| `Default` | `Color3` | white |
| `Flag` | string | none |
| `Callback` | `function(color)` | none |

## Methods

```lua
boxColor:Set(Color3.fromRGB(255, 0, 0))
boxColor:Set(Color3.new(0, 0, 0), true)   -- silently
print(boxColor:Get())
```

Colors are saved in configs like every other flag.

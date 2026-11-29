# Elements

Elements are added to a section. Every element method takes one table of options and returns an object you can keep to change the element later.

```lua
local speed = Section:Slider({ Title = "Speed", Min = 0, Max = 100, Default = 50, Flag = "speed" })

speed:Set(75)          -- moves the slider and runs its callback
speed:Set(75, true)    -- moves it without running the callback
print(speed:Get())     -- 75
print(speed.Value)     -- 75
```

| Element | Method | Value |
|---|---|---|
| [Toggle](toggle.md) | `Section:Toggle` | `boolean` |
| [Slider](slider.md) | `Section:Slider` | `number` |
| [Dropdown](dropdown.md) | `Section:Dropdown` | `string`, or a list of strings with `Multi = true` |
| [Color picker](colorpicker.md) | `Section:ColorPicker` | `Color3` |
| [Button](button-label.md) | `Section:Button` | none |
| [Label](button-label.md#label) | `Section:Label` | text |

## Options every element shares

| Option | What it does |
|---|---|
| `Title` | Text shown next to the element. |
| `Default` | Starting value. |
| `Flag` | A name for the value. It's stored in `Exora.Flags[name]` and saved with [configs](../configs.md). |
| `Callback` | Function called with the new value whenever it changes. |

Errors inside a callback are caught and shown as a warning in the console, so one broken callback doesn't stop the menu.

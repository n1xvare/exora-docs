# Configs and flags

## Flags

Give an element a `Flag` and its current value is always in `Exora.Flags`:

```lua
Section:Toggle({ Title = "Auto farm", Flag = "autofarm" })
Section:Slider({ Title = "Farm delay", Min = 0, Max = 5, Increment = 0.1, Default = 1, Flag = "farm_delay" })

task.spawn(function()
    while task.wait(Exora.Flags.farm_delay) do
        if Exora.Flags.autofarm then
            -- farm
        end
    end
end)
```

The element itself is in `Exora.Options[flag]`, so you can change it from anywhere:

```lua
Exora.Options.autofarm:Set(false)
```

Flag names have to be unique within the script.

## Saving and loading

```lua
Exora:SaveConfig("legit")   -- returns true on success
Exora:LoadConfig("legit")   -- returns false if the file doesn't exist
```

A config is a JSON file at `InFamous/<name>.json` in the executor's workspace. It stores:

- the value of every element that has a `Flag`
- where the header, page bar and tabs are docked
- theme, both accent colors and glow
- hotkey bindings

Loading runs every element's callback with the loaded value, so your script reacts as if the user had changed it.

## A simple config page

```lua
local Config = Window:Page({ Title = "Config", Icon = "config" }):Tab({ Title = "Configs" })
local S = Config:Section({ Title = "Profiles", Side = "Left" })

local name = "default"
S:Dropdown({ Title = "Profile", Options = { "default", "legit", "rage" }, Default = "default",
    Callback = function(v) name = v end })
S:Button({ Title = "Save", Callback = function() Exora:SaveConfig(name) end })
S:Button({ Title = "Load", Callback = function() Exora:LoadConfig(name) end })
```

Saving needs `writefile`. If the executor doesn't have it, `SaveConfig` returns `false`.

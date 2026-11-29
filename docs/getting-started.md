# Installation

After you buy Exora you get a link to the library file. In the examples on this site that link is called `LIBRARY_URL`.

## Loading

```lua
local LIBRARY_URL = "your link here"
local Exora = loadstring(game:HttpGet(LIBRARY_URL))()
```

The library uses Luau's `@native` attribute to speed up the code that runs every frame. A few executors ship an older Luau that can't parse it. If `loadstring` returns `nil` on yours, load it like this instead, which strips the attribute and runs the same code without it:

```lua
local src = game:HttpGet(LIBRARY_URL)
local chunk = loadstring(src) or loadstring((src:gsub("@native%s+", "")))
local Exora = chunk()
```

When the library has loaded, the console shows `[Exora] loaded v1.14.4` (or whatever version you have).

## Executor requirements

| Function | Used for | Without it |
|---|---|---|
| `loadstring`, `game:HttpGet` | loading the library | nothing works |
| `writefile`, `readfile`, `isfile`, `isfolder`, `makefolder` | caching images, configs | no icons, no configs |
| `getcustomasset` (or `getsynasset`) | icons, glow and shadow images | the menu works, but without icons |

Images are downloaded once and cached in the `InFamous/v1` folder of your executor's workspace.

## Your first window

```lua
local Exora = loadstring(game:HttpGet(LIBRARY_URL))()

local Window = Exora:CreateWindow({
    Title = "My Script",
    Subtitle = "v1.0",
    ToggleKey = Enum.KeyCode.RightShift,
})

local Page = Window:Page({ Title = "Main", Icon = "aimbot" })
local Tab = Page:Tab({ Title = "General" })
local Section = Tab:Section({ Title = "Movement", Side = "Left" })

Section:Slider({ Title = "Walk speed", Min = 16, Max = 100, Default = 16, Callback = function(v)
    local hum = game.Players.LocalPlayer.Character and game.Players.LocalPlayer.Character:FindFirstChildOfClass("Humanoid")
    if hum then hum.WalkSpeed = v end
end })
```

Press **RightShift** to hide and show the menu. Next: [creating a window](window.md) lists every option `CreateWindow` takes.

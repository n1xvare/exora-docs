---
hide:
  - navigation
  - toc
---

<div class="hero" markdown>

![Exora UI Library](assets/settings.jpg)

# Exora UI Library

A dark, black-and-white menu library for Roblox scripts, written in Luau. You build the menu out of pages, tabs and sections, and the library handles layout, animation, themes, hotkeys and configs.

[Get started](getting-started.md){ .md-button .md-button--primary }
[API reference](api.md){ .md-button }

</div>

```lua
local Exora = loadstring(game:HttpGet(LIBRARY_URL))()

local Window = Exora:CreateWindow({ Title = "My Script" })
local Main = Window:Page({ Title = "Main", Icon = "aimbot" }):Tab({ Title = "General" })
local Section = Main:Section({ Title = "Combat", Side = "Left" })

Section:Toggle({ Title = "Enabled", Default = true, Flag = "enabled", Callback = function(on)
    print("enabled:", on)
end })
```

<div class="cards">

<a href="elements/"><strong>Elements</strong><span>Toggle, slider, dropdown, color picker, button, label.</span></a>
<a href="zones/"><strong>Layout zones</strong><span>Move the header, page bar and tabs to any side.</span></a>
<a href="themes/"><strong>Themes</strong><span>Dark and light, two accent colors, glow and opacity.</span></a>
<a href="hotkeys/"><strong>Hotkeys</strong><span>Bind a key combo to any toggle.</span></a>
<a href="configs/"><strong>Configs</strong><span>Save values, layout and colors to a file.</span></a>
<a href="pin/"><strong>3D pin mode</strong><span>Put the menu into the game world as a panel.</span></a>

</div>

![Exora window](assets/settings.jpg){ .shot width="720" }

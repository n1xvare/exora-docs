# Themes and colors

## Dark and light

```lua
Exora:SetTheme("Light")
Exora:SetTheme("Dark")
```

The moon icon in the header does the same for the user.

<div class="grid" markdown>
![Dark theme](assets/settings.jpg){ .shot width="420" }
![Light theme](assets/light.jpg){ .shot width="420" }
</div>

## Accent colors

The accent is a gradient between two colors. It's used on checkboxes, slider fills, the active tab, the glow behind the window and the scrollbar.

```lua
-- black and white (the look in our screenshots)
Exora:SetAccent(Color3.fromRGB(245, 245, 248), Color3.fromRGB(150, 150, 158))

-- violet
Exora:SetAccent(Color3.fromRGB(200, 40, 255), Color3.fromRGB(70, 90, 255))

-- change only the second color
Exora:SetAccent(nil, Color3.fromRGB(0, 190, 255))
```

The two dots in the header open a color picker for each accent color, so users can pick their own.

## Glow and opacity

```lua
Exora:SetGlow(0.5)      -- 0 = no glow, 1 = full
Exora:SetOpacity(0.85)  -- 0.2 to 1, background of the window
```

The slider in the header controls the glow. Text stays fully opaque at any opacity.

## Setting them at start

```lua
local Window = Exora:CreateWindow({
    Title = "My Script",
    Theme = "Dark",
    Accent = { Color3.fromRGB(245, 245, 248), Color3.fromRGB(150, 150, 158) },
})
Exora:SetGlow(0.4)
```

Theme, accent and glow are saved in [configs](configs.md).

# API reference

Everything on one page. `Exora` is what the loader returns.

## Library

| Call | Returns | Notes |
|---|---|---|
| `Exora:CreateWindow(options)` | Window | [Options](window.md#options) |
| `Exora:SetTheme(mode)` | | `"Dark"` or `"Light"` |
| `Exora:SetAccent(color1, color2)` | | `nil` keeps that color |
| `Exora:SetGlow(v)` | | 0 to 1 |
| `Exora:SetOpacity(v)` | | 0.2 to 1 |
| `Exora:SaveConfig(name)` | boolean | |
| `Exora:LoadConfig(name)` | boolean | |
| `Exora:Notify(options)` | | toast on the current window |
| `Exora:KeySystem(options)` | boolean | [Key system](key-system.md), waits for the user |
| `Exora.Flags` | table | flag → current value |
| `Exora.Options` | table | flag → element |
| `Exora.Icons` | table | icon names |
| `Exora.Version` | string | |

## Window

| Call | Returns | Notes |
|---|---|---|
| `Window:Page(options)` | Page | `Title`, `Icon` |
| `Window:SelectPage(page)` | | |
| `Window:Toggle()` | | hide / show |
| `Window:SetVisible(on)` | | |
| `Window:SetZone(block, zone)` | boolean | [zones](zones.md) |
| `Window:SetSize(w, h)` | | `nil` keeps that side |
| `Window:GetSize()` | `w, h` | |
| `Window:SetScale(v)` | | 0.5 to 1.6, up to 50 while pinned |
| `Window:GetScale()` | number | |
| `Window:Bind(toggle, combo)` | | `"LeftControl+F"` |
| `Window:Unbind(toggle)` | | |
| `Window:ToggleHotkeys()` | | opens or closes the hotkey manager |
| `Window:ClosePopups()` | | closes dropdowns, pickers, inline menus |
| `Window:SetPinned(on)` | | [3D pin mode](pin.md) |
| `Window:SetPinFollow(on)` | | |
| `Window:SetLevitate(on)` | | |
| `Window:SetSnap(on)` | | |
| `Window:SetPinBar(on)` | | |
| `Window:PushPinned(studs)` | | |
| `Window:Watermark(options)` | Watermark | [Indicators](overlays.md#watermark) |
| `Window:KeybindList(options)` | KeybindList | [Indicators](overlays.md#keybind-list) |
| `Window:FeatureList(options)` | FeatureList | [Indicators](overlays.md#feature-list) |
| `Window:Timers(options)` | Timers | [Indicators](overlays.md#timers) |
| `Window:PlayerList(options)` | list | [Indicators](overlays.md#player-list) |
| `Window:InfoList(options)` | list | [Indicators](overlays.md#player-list) |
| `Window:Notify(options)` | | [Indicators](overlays.md#notifications) |
| `Window:Destroy()` | | |
| `Window.Visible`, `Window.Pinned` | boolean | read only |

Callbacks you can set on the window:

| Field | Arguments | Runs when |
|---|---|---|
| `Window.OnSize` | `w, h` | the window is resized |
| `Window.OnScale` | `v` | the zoom changes |
| `Window.OnPinFollow` | `on` | the user attaches or frees the pinned panel |
| `Window.OnSnap` | `on` | the user turns snapping on or off |

## Page and tab

| Call | Returns | Notes |
|---|---|---|
| `Page:Tab(options)` | Tab | `Title`, `Short` |
| `Page:SelectTab(tab)` | | |
| `Tab:Section(options)` | Section | `Title`, `Side` |

## Section

| Call | Returns |
|---|---|
| `Section:Toggle(options)` | [Toggle](elements/toggle.md) |
| `Section:Slider(options)` | [Slider](elements/slider.md) |
| `Section:Dropdown(options)` | [Dropdown](elements/dropdown.md) |
| `Section:ColorPicker(options)` | [Color picker](elements/colorpicker.md) |
| `Section:Button(options)` | [Button](elements/button-label.md) |
| `Section:Label(text)` | [Label](elements/button-label.md#label) |
| `Section:Keybind(options)` | [Keybind](elements/keybind.md) |

## Elements

| Call | Notes |
|---|---|
| `element:Set(value, silent)` | `silent = true` skips the callback |
| `element:Get()` | current value |
| `element.Value` | current value (for a multi dropdown, a set of `[option] = true`; use `Get()` for a list) |
| `dropdown:SetOptions(list)` | replaces the options |
| `label:Set(text)` | |

---
title: Exora docs
hide:
  - navigation
  - toc
---

<div class="ex-hero">
  <p class="ex-kicker ex-in" style="--d:.05s">( 00 ) Documentation · UI library for Roblox</p>
  <h1 class="ex-title" aria-label="Exora docs">
    <span class="ex-line"><span style="--d:.1s">EXORA</span></span>
    <span class="ex-line ex-line--outline"><span style="--d:.2s">DOCS</span></span>
  </h1>
  <div class="ex-hero__row ex-in" style="--d:.45s">
    <p>A black-and-white menu library for Roblox scripts, written in Luau. You build the menu out of pages, tabs and sections. Exora handles layout, animation, themes, hotkeys and configs.</p>
    <p class="ex-actions">
      <a class="md-button md-button--primary" href="getting-started/"><span>Installation</span></a>
      <a class="md-button" href="api/"><span>API reference</span></a>
    </p>
  </div>
</div>

<div class="ex-stage">
  <div class="ex-screen" data-theme="dark">
    <img class="ex-shot ex-shot--dark" src="assets/settings.jpg" alt="Exora menu, dark theme" width="1332" height="844">
    <img class="ex-shot ex-shot--light" src="assets/light.jpg" alt="Exora menu, light theme" width="1332" height="844" loading="lazy">
  </div>
  <div class="ex-switch" role="group" aria-label="Preview the menu theme">
    <span class="ex-switch__label">Try it</span>
    <button type="button" data-shot="dark" aria-pressed="true">Dark</button>
    <button type="button" data-shot="light" aria-pressed="false">Light</button>
    <code class="ex-switch__code">Exora:SetTheme("Dark")</code>
  </div>
</div>

<p class="ex-label">( 01 ) Quickstart</p>

<div class="ex-steps">
  <div class="ex-step ex-reveal"><span>01</span><strong>Get the library</strong><p>After you buy Exora you get a link to the library file. The examples call it <code>LIBRARY_URL</code>.</p></div>
  <div class="ex-step ex-reveal"><span>02</span><strong>Load it</strong><p>One <code>loadstring</code> call. If your executor is older, there's a <a href="getting-started/#loading">fallback loader</a>.</p></div>
  <div class="ex-step ex-reveal"><span>03</span><strong>Build the menu</strong><p>Window, page, tab, section, then the elements. That's the whole menu below.</p></div>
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

<p class="ex-label">( 02 ) Explore</p>

<div class="cards">
<a class="ex-reveal" href="elements/"><span class="n">01</span><strong>Elements</strong><span>Toggle, slider, dropdown, color picker, button, label.</span></a>
<a class="ex-reveal" href="zones/"><span class="n">02</span><strong>Layout zones</strong><span>Move the header, page bar and tabs to any side.</span></a>
<a class="ex-reveal" href="themes/"><span class="n">03</span><strong>Themes</strong><span>Dark and light, two accent colors, glow and opacity.</span></a>
<a class="ex-reveal" href="hotkeys/"><span class="n">04</span><strong>Hotkeys</strong><span>Bind a key combo to any toggle.</span></a>
<a class="ex-reveal" href="configs/"><span class="n">05</span><strong>Configs</strong><span>Save values, layout and colors to a file.</span></a>
<a class="ex-reveal" href="pin/"><span class="n">06</span><strong>3D pin mode</strong><span>Put the menu into the game world as a panel.</span></a>
</div>

<div class="ex-bigword" aria-hidden="true">EXORA</div>

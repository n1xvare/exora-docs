# FAQ

**The menu shows up without icons.**
Your executor is missing `getcustomasset` or the file functions, or the image download failed. The menu works without them. Check that your executor supports the functions listed on the [installation](getting-started.md#executor-requirements) page, then run the script again.

**`loadstring` returns nil.**
Your executor's Luau is too old for `@native`. Use the second loader on the [installation](getting-started.md#loading) page.

**I ran the script twice and now there are two menus.**
Call `Window:Destroy()` on the old window before creating a new one. A simple way is to keep it in `getgenv()`:

```lua
if getgenv().ExoraWindow then getgenv().ExoraWindow:Destroy() end
getgenv().ExoraWindow = Exora:CreateWindow({ Title = "My Script" })
```

**Where are configs saved?**
As JSON files in the executor's workspace folder. Use `SaveConfig(name)` and `LoadConfig(name)` to work with them, see [configs](configs.md).

**Can I change the font?**
There's no font option. The layout is measured for the built-in font.

**Does it work on mobile?**
Taps and dragging work with touch. There's no on-screen button to open and close the menu, so on a phone you need another way to call `Window:Toggle()`.

Something not covered here? Open a ticket on our [Discord](https://discord.gg/pjS3n9xehq).

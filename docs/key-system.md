# Key system

A key window in the menu's style. Call it before `CreateWindow`. It waits until the user enters a valid key and returns `true`, or returns `false` if they close it.

```lua
local Exora = loadstring(game:HttpGet("..."))()

local ok = Exora:KeySystem({
    Title = "My Script",
    Subtitle = "key system",
    Key = { "KEY-1", "KEY-2" },
    Link = "https://discord.gg/yourserver",
})
if not ok then return end

local Window = Exora:CreateWindow({ Title = "My Script" })
```

| Option | Type | Default |
|---|---|---|
| `Title` | string | `"Exora"` |
| `Subtitle` | string | `"key system"` |
| `Key` | string or table | none |
| `Check` | `function(key)` | none |
| `Link` | string | none |
| `Note` | string | short hint text |
| `SaveKey` | boolean | `true` |
| `FileName` | string | `"key"` |
| `Theme` | `"Dark"` or `"Light"` | `"Dark"` |
| `Accent` | `{ Color3, Color3 }` | default accent |
| `Callback` | `function(ok)` | none |
| `OnGetKey` | `function(link)` | none |

**Get key** copies `Link` to the clipboard. **Continue** (or Enter in the field) checks the key. A wrong key shakes the window and shows a message.

## Checking keys on a server

Plain `Key` values sit inside your script, so anyone who reads the script can see them. For real protection check the key on your own server with `Check`:

```lua
Exora:KeySystem({
    Link = "https://discord.gg/yourserver",
    Check = function(key)
        local ok, res = pcall(game.HttpGet, game, "https://your.api/check?key=" .. key)
        return ok and res == "valid"
    end,
})
```

`Check` can take its time, the window shows "Checking..." until it returns.

## Saved key

With `SaveKey` on, a working key is written to `InFamous/key.txt` in the executor's workspace and checked again on the next run, so the user only types it once. If the saved key stops working, the window shows up again. Delete the file to test the window yourself.

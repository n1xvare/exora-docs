# Key system

A login card in the menu's style: the card rises in, its lines appear one after another, errors show up as small notes in the corner, and a working key turns the card into a spinner with a few status lines before the menu opens. Call it before `CreateWindow`. It waits until the user enters a valid key and returns `true`, or returns `false` if they close it.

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
| `Heading` | string | `"Please log in to continue"` |
| `Note` | string | two short lines under the heading |
| `Placeholder` | string | `"License key"` |
| `ButtonText` | string | `"Login"` |
| `LinkText`, `LinkWord` | string | `"Don't have a key? Click here to "`, `"get one"` |
| `LoadingSteps` | table of strings | three status lines |
| `SaveKey` | boolean | `true` |
| `FileName` | string | `"key"` |
| `Theme` | `"Dark"` or `"Light"` | `"Dark"` |
| `Accent` | `{ Color3, Color3 }` | default accent |
| `Callback` | `function(ok)` | none |
| `OnGetKey` | `function(link)` | none |

The line under the button copies `Link` to the clipboard. **Login** (or Enter in the field) checks the key. An empty or wrong key shakes the card and shows a note in its corner.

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

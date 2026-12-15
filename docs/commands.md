[← Jarvis Pilot](../README.md) · [Language guides](languages/README.md) · [Local voice setup](local.md#add-voice-with-whisper)

# Local desktop commands

For a quick offline test, choose **Skip for now**, type `label Hello` in the Command Deck, and press <kbd>Enter</kbd>. A cyan HUD label appears for a few seconds without an account, API key, or installed model. Clear it anytime with `clear hud`.

Try the following commands in an empty browser window (submit each line separately):

```text
open a new tab
zoom in
reset zoom
open downloads
```

## What runs locally?

- **Typed commands.** Jarvis Pilot checks the whole phrase before calling a model. Matching commands execute directly. For a strict offline test, use **Skip for now** with no provider configured. With a provider connected, any phrase that does not match a local command goes to the active model. Use **Stop** to end any live sharing session first.
- **Voice with local Whisper.** With Ollama, MonstarX Studio, or Vercel AI Gateway, Jarvis Pilot checks the local Whisper transcript against built-in commands before requesting a screenshot or querying the vision model. Vercel uses the cloud only for requests that require the model. See [Whisper setup](local.md#add-voice-with-whisper) for supported languages.
- **Other voice connections** process audio through the selected connection. Gemini Live and MiniCPM Live continuously receive audio and screen updates during an active session (MiniCPM runs locally). See [Security and privacy](../SECURITY.md).

Spoken English accepts optional wake and politeness prefixes such as **“Hey Jarvis”**, “Jarvis”, “Can you”, “Could you”, and “please”. For example, try **“Hey Jarvis, can you open Chrome?”** or **“Hey Jarvis, open terminal”**. The wake phrase strips cleanly when the microphone is already active (it does not turn the microphone on by itself). For other languages, see [exact local phrases](../app/phrases.json) or choose a [translated guide](languages/README.md).

## Open an app or a folder

| Type | Result |
| --- | --- |
| `open terminal` · `open vscode` · `open activity` | Launch the system terminal, Visual Studio Code, or Activity Monitor / system monitor. |
| `open browser` · `open chrome` · `open files` | Launch the configured browser, Chrome/Chromium, or file manager. |
| `open calculator` · `open calendar` · `open notes` | Open the corresponding app if installed. See [commands.js](../app/commands.js) or [linux.js](../app/linux.js). |
| `open downloads` · `open my pictures folder` | Open a standard user folder (`desktop`, `downloads`, `documents`, `pictures`, `videos`) in the system file manager. |

## Move around

| Type | What happens |
| --- | --- |
| `scroll down` · `scroll up 400` | Scroll under the pointer. Default amount is `600`; accepts integers up to `3000`. |
| `scroll down a bit` · `scroll up a little` | Smaller scroll of `200`. |
| `a little more` · `a bit more` | Scroll another `200` in the same direction within 15 seconds of a successful local scroll. Any other command or **Stop** clears the direction. |
| `scroll to the top` · `scroll to the bottom` | Jump to the beginning or end in the focused app. |
| `page up` · `page down` · `press the left arrow key` | Send a page or arrow key (`left`, `right`, `up`, `down`). |
| `click` · `double click` · `right click` | Click at the current pointer position. Place the pointer first, then submit with <kbd>Enter</kbd>. |
| `switch apps` | Send `Command+Tab` on macOS or `Alt+Tab` on Windows and Linux. |

## Work in a browser

| Type | What happens |
| --- | --- |
| `new tab` · `reopen closed tab` | Open a tab or restore the most recently closed tab. |
| `next tab` · `previous tab` · `switch to tab 3` · `last tab` | Switch browser tabs (`1`–`8` select a tab index; `9` jumps to the last tab). |
| `go back` · `go forward` | Navigate browser history. |
| `address bar` · `find on page` | Focus the address field or open in-page find. |
| `zoom in` · `zoom out` · `reset zoom` | Adjust page zoom or reset to 100%. |

## Work with text

Focus a scratch document before testing. Text commands send standard shortcuts to the active window.

| Type | What happens |
| --- | --- |
| `start of line` · `end of line` | Move the caret to the start or end of the line. |
| `select previous word` · `select next word` | Extend the selection by one word. |
| `select to the start of the line` · `select to the end of the line` | Select from the caret to the start or end of the line. |
| `select all` · `copy selection` | Select everything or copy the selection to the clipboard. |
| `bold the selection` · `italicize the selection` · `underline the selection` | Toggle formatting in a compatible editor. |
| `type Hello, world!` | Type literal text after the first space. |
| `press primary+a` | Send `Command+A` on macOS or `Ctrl+A` on Windows/Linux. Supported modifiers: `primary`, `ctrl`, `alt`, `shift`, `meta`. |

## HUD & screen capture

| Type | Result |
| --- | --- |
| `label Look here` | Show a temporary cyan HUD label on screen. The text after `label` is literal. |
| `clear hud` | Immediately dismiss all active HUD overlay labels, reticles, boxes, and lines. |
| `screenshot` · `take a screenshot` | Copy the primary display image to the clipboard, replacing its previous contents. |
| `record 3` | Save a silent WebM recording to Movies or Videos (`1`–`15` seconds). |

If input goes to the wrong window, press **Stop**, refocus the target app, and try a single shortcut. Check **Settings → System Access** (**Permissions**) for screen capture and desktop control. On Windows, keep target windows at standard privileges. On Linux, check [desktop tools and Hyprland bindings](linux.md).

[All supported phrases](../app/shortcuts.js) · [Matching and limits](../app/commands.js) · [Tests](../test/shortcuts.test.js)

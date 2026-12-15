# Linux and Omarchy

Jarvis Pilot works on **X11** and includes experimental support for **Omarchy with Hyprland**. On Hyprland, use one active display. Other Wayland compositors are not supported yet. Always run `jarvis-pilot` as your regular user — never run it as root or grant raw input device access.

## 1. Install the desktop tools

**On Omarchy / Hyprland**, install the Wayland capture and input tools (review the [wlrctl AUR package](https://aur.archlinux.org/packages/wlrctl) before installing):

```sh
sudo pacman -S --needed grim wtype xorg-xwayland
yay -S --needed wlrctl
```

**On X11**, install `xdotool` instead.

For the system tray icon, your desktop requires a status notifier host. To store API keys securely, unlock Secret Service or KWallet.

## 2. Build and link `jarvis-pilot`

Build the Linux x64 archive from source with Node.js and npm:

```sh
npm install
npm run dist:linux
```

Extract the generated `dist/JarvisPilot-*-linux-x64.tar.gz` archive (or inspect `dist/linux-unpacked`) and link the `jarvis-pilot` executable into `~/.local/bin`:

```sh
mkdir -p ~/.local/opt ~/.local/bin
tar -xzf dist/JarvisPilot-*-linux-x64.tar.gz -C ~/.local/opt
ln -sfn ~/.local/opt/JarvisPilot-*-linux-x64/jarvis-pilot ~/.local/bin/jarvis-pilot
~/.local/bin/jarvis-pilot
```

Keep the `jarvis-pilot` executable alongside its unpacked resource files, and ensure `~/.local/bin` is on your desktop session’s `PATH`.

## 3. Set up shortcuts on Omarchy

Hyprland can intercept `Ctrl + Space` and `Esc`. Run `omarchy menu keybindings --print` to check for conflicts, then copy the [Jarvis Pilot shortcuts and window rules](../packaging/omarchy/jarvis-pilot.lua) into `~/.config/hypr/bindings.lua`. These rules use Omarchy’s Lua configuration to float the Command Deck and position the non-focusable HUD overlay.

| Shortcut | Terminal command | What it does |
| --- | --- | --- |
| `Super + Alt + J` | `jarvis-pilot` | Open Jarvis Pilot or bring the Command Deck back. |
| `Super + Alt + Esc` | `jarvis-pilot --stop` | End the active session and hide the deck. |

If `jarvis-pilot` is outside your `PATH`, use the full path to `~/.local/bin/jarvis-pilot` in both bindings. Test the stop shortcut before letting a model control your desktop.

## 4. Check your setup

Close private windows and open a blank document. Try these commands in the Command Deck:

| Type in the deck | What to check |
| --- | --- |
| `label Hello` | A cyan HUD label appears on the desktop. |
| `clear hud` | The HUD label clears immediately. |
| `screenshot` | Paste the captured image into a local image editor. |
| `type Hello` | The word “Hello” appears in the document when focus returns. |
| `scroll down` | Point at a scrollable page and verify it scrolls. |

If you use display scaling, confirm pointers land accurately. **Stop if a click is off target.** On Linux, Jarvis Pilot detects pointer movement during a task, though typing detection is limited.

## Troubleshooting

- **The deck or pointer is misplaced.** The deck uses XWayland for window bounds while Hyprland handles native Wayland input and capture. Jarvis Pilot reads display size and cursor coordinates via `hyprctl` and moves the pointer with the Lua dispatcher. See [Omarchy bindings](https://github.com/basecamp/omarchy/blob/master/config/hypr/bindings.lua) and [Hyprland dispatchers](https://wiki.hypr.land/configuring/core/dispatchers/).
- **Typing, clicking, or capture fails.** On Hyprland, `wtype` sends keystrokes, `wlrctl` handles clicks and scrolling, and `grim` captures screenshots. Screen recording uses Electron and may require desktop portal support.
- **An app won’t open.** Check [linux.js](../app/linux.js) for mapped Linux binaries (for example, `open files` uses `xdg-open`, `open calculator` uses `gnome-calculator`, and `open notes` uses `obsidian`).

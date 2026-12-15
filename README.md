<p align="center">
  <a href="https://github.com/dk2462000/jarvis-pilot"><img src="docs/banner.png" width="100%" alt="Jarvis Pilot — Your desktop, by voice, vision, and HUD."></a>
</p>

<p align="center">
  <a href="https://github.com/dk2462000/jarvis-pilot/actions/workflows/ci.yml"><img alt="Build and test" src="https://github.com/dk2462000/jarvis-pilot/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0891b2"></a>
  <a href="#build-from-source"><img alt="Platforms" src="https://img.shields.io/badge/platforms-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0e7490"></a>
  <a href="docs/linux.md"><img alt="Omarchy setup" src="https://img.shields.io/badge/Omarchy-Hyprland-155e75"></a>
</p>

<p align="center">
  <a href="docs/languages/es.md">Español</a> ·
  <a href="docs/languages/fr.md">Français</a> ·
  <a href="docs/languages/de.md">Deutsch</a> ·
  <a href="docs/languages/pt-BR.md">Português</a> ·
  <a href="docs/languages/ar.md">العربية</a> ·
  <a href="docs/languages/sw.md">Kiswahili</a> ·
  <a href="docs/languages/hi.md">हिन्दी</a> ·
  <a href="docs/languages/bn.md">বাংলা</a> ·
  <a href="docs/languages/zh.md">简体中文</a> ·
  <a href="docs/languages/ja.md">日本語</a> ·
  <a href="docs/languages/ko.md">한국어</a> ·
  <a href="docs/languages/README.md"><strong>All languages →</strong></a>
</p>

<p align="center">
  <a href="#demo">Watch the demo</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#inside-jarvis-pilot">Screenshots</a> ·
  <a href="#choose-a-connection">Models</a> ·
  <a href="#local-commands">Commands</a> ·
  <a href="docs/local.md">Local AI</a> ·
  <a href="docs/linux.md">Omarchy</a> ·
  <a href="#build-from-source">Build</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

# Control your desktop by voice, vision, and HUD

**Jarvis Pilot lets you navigate, highlight, type, and automate apps by voice or text on macOS, Windows, and Linux.**

On a call and need to find a control fast? Try **“label Mute mic.”** Browsing or reviewing work? Try **“scroll down a bit”** or **“Add that to cart.”** Need a shell? Try **“Hey Jarvis, open terminal.”** Built-in commands run locally in milliseconds, while multi-step tasks stream cleanly to the vision or realtime model you choose.

## Demo

Jarvis Pilot combines a floating **Command Deck** (`Ctrl + Space` / `Alt + Space`) with a transparent cyan **HUD Overlay** that points to and highlights controls directly on your screen without stealing window focus.

[![Watch the Jarvis Pilot desktop demo](docs/demo/preview.jpg)](docs/demo/jarvis-pilot-demo.mp4)

[**Watch the MP4 demo (`docs/demo/jarvis-pilot-demo.mp4`)**](docs/demo/jarvis-pilot-demo.mp4) · Re-render anytime with `npm run demo:video`

## Quick start

To try Jarvis Pilot immediately with no account or API key, choose **Skip for now**, type `label Hello` in the Command Deck, and press <kbd>Enter</kbd>. A cyan HUD reticle appears on your screen — type `clear hud` to dismiss it. [More offline commands ↓](#local-commands)

For voice control or screen-aware assistance, open **AI Engine** (`Settings → Connection`) and **System Access** (`Permissions`):

1. **Pick a connection.** Choose **ChatGPT subscription · Codex**, **Gemini Live**, **OpenAI Realtime**, **OpenRouter**, **Vercel AI Gateway**, or run completely offline with **Ollama**, **MonstarX Studio**, **Whisper**, and **MiniCPM Live**.
2. **Verify OS permissions.** Check **Desktop control** (**Accessibility** on macOS), **Screen capture**, and **Microphone** (optional for typed commands).
3. **Summon anytime.** Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> (or <kbd>Alt</kbd> + <kbd>Space</kbd>) or click the Jarvis Pilot tray icon. Use <kbd>↑</kbd> / <kbd>↓</kbd> in the input bar to recall command history, or click quick-action chips (`Screenshot`, `Scroll down`, `Terminal`, `Clear HUD`).

> [!IMPORTANT]
> Press **Stop** in the Command Deck or tray to end a live session. **Gemini Live and MiniCPM Live continuously share microphone audio and primary screen frames even during silence.** MiniCPM processes media locally. Close private windows before sharing and read [Security & Privacy](SECURITY.md).

### Use your language

Read a [quick-start guide in your language](docs/languages/README.md) (74 translations). In **Settings → AI Engine → Language**, keep **Automatic** to match your request naturally or select a specific language for short voice commands and replies.

## Inside Jarvis Pilot

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/command.png" alt="Jarvis Pilot Command Deck" width="100%"><br>
      <sub><strong>Command Deck</strong> — Floating spotlight bar with model telemetry &amp; history</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/listening.png" alt="Jarvis Pilot Voice Listening" width="100%"><br>
      <sub><strong>Live Voice Mode</strong> — Active arc-emblem halo &amp; animated waveform</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/connect.png" alt="Jarvis Pilot AI Engine Settings" width="100%"><br>
      <sub><strong>AI Engine</strong> — Cloud realtime, gateway, or local model selection</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/preferences.png" alt="Jarvis Pilot Preferences" width="100%"><br>
      <sub><strong>Preferences</strong> — Custom instructions, smooth pointer glide &amp; shortcuts</sub>
    </td>
  </tr>
</table>

## Choose a connection

Paste API keys in **Settings** (encrypted via Electron `safeStorage`) or export environment variables before launching:

| Connection | Mode | Key / Setup |
| --- | --- | --- |
| **ChatGPT subscription · Codex** | Voice clip + screenshot via signed-in Codex CLI | `codex login` |
| **Gemini Live · Google AI Studio** | Live bidirectional audio + 1 fps screen (`gemini-4-live`) | `GEMINI_API_KEY` |
| **Gemini Live · OpenRouter** | Live audio + screen via OpenRouter (`google/gemini-3.8-live`) | `OPENROUTER_API_KEY` |
| **OpenAI API · Realtime** | Streaming voice + dynamic frames (`gpt-realtime-2.1`) | `OPENAI_API_KEY` |
| **OpenRouter API** | Vision + tool calls across OpenRouter models | `OPENROUTER_API_KEY` |
| **Vercel AI Gateway** | Text + vision on demand, optional local Whisper | `AI_GATEWAY_API_KEY` |
| **Ollama + Whisper** | 100% offline local vision + speech-to-text | [Local setup](docs/local.md#ollama) |
| **MonstarX Studio + Whisper** | Local MLX/Studio vision + speech-to-text | [Local setup](docs/local.md#monstarx-studio) |
| **MiniCPM Live** | Local streaming audio + screen Q&amp;A | [Local setup](docs/local.md#minicpm-live) |

Additional overrides:
- `JARVIS_MODEL`: Override the default OpenAI Realtime model (`gpt-realtime-2.1`).
- `JARVIS_OLLAMA_PORT`, `JARVIS_STUDIO_PORT`, `JARVIS_WHISPER_PORT`, `JARVIS_MINICPM_PORT`: Override local loopback ports ([details](docs/local.md#local-services-and-privacy)).

## Local commands

Built-in commands execute directly in the main process with zero model round-trip. Spoken English accepts optional wake phrases (`"Hey Jarvis"`, `"OK Jarvis"`, `"Jarvis"`, `"Computer"`).

| Command | Action |
| --- | --- |
| `open terminal` · `open vscode` · `open activity` | Launch terminal, VS Code, or Activity Monitor / system monitor |
| `open browser` · `open files` · `open downloads` | Open your browser, file manager, or standard user folders |
| `label Look here` | Pin a cyan HUD reticle at the target or center |
| `clear hud` | Dismiss all active HUD overlay labels, boxes, and lines |
| `screenshot` | Copy the primary display to the clipboard |
| `record 3` | Save a silent WebM recording (`1–15s`) to Movies / Videos |
| `scroll down` · `scroll up 400` · `a little more` | Scroll smoothly under the cursor |
| `click` · `double click` · `right click` | Click at the current pointer coordinates |
| `type Hello` · `press primary+a` | Type literal text or trigger cross-platform shortcuts |

See the complete command reference in [docs/commands.md](docs/commands.md).

## Safety & takeover guard

- **Instant manual override:** Moving your mouse (`> 6 px`), typing physically, or focusing the Command Deck immediately cancels the active AI batch and pauses control.
- **Double-Esc panic hide:** Press <kbd>Esc</kbd> once to stop and pause, or twice within one second to stop and hide the deck.
- **Strict batch validation:** Every action batch (`1–8` steps) is validated against an allowlist schema in [`app/commands.js`](app/commands.js) before any OS input runs — models can never run arbitrary shell strings.

## Architecture

| Module | Responsibility |
| --- | --- |
| [`app/main.js`](app/main.js) | App bootstrap, IPC orchestration, config persistence, and provider lifecycle |
| [`app/windows.js`](app/windows.js) | Floating Command Deck (`deck.html`), HUD Overlay (`hud.html`), tray, and global shortcuts |
| [`app/executor.js`](app/executor.js) | Action validation, smooth pointer glide, takeover detection, app launcher, and recording |
| [`app/preload.js`](app/preload.js) | Sandboxed `window.jarvis` IPC bridge |
| [`app/deck.js`](app/deck.js) & [`app/settings-ui.js`](app/settings-ui.js) | Command Deck UI, command history, quick chips, and setup tabs |
| [`app/commands.js`](app/commands.js) & [`app/shortcuts.js`](app/shortcuts.js) | Wake-word parsing, 74-language local phrase matching, and desktop tool schema |

## Build from source

Requires **Node.js** (`>=20.12.0`) and **npm**. On Linux, install the desktop tools in the [Linux & Omarchy guide](docs/linux.md) first.

```sh
git clone https://github.com/dk2462000/jarvis-pilot.git
cd jarvis-pilot
npm install
npm start
```

| Script | Purpose |
| --- | --- |
| `npm run check` | Verify Prettier formatting and run the full offline unit test suite (`node --test`). |
| `npm run smoke` | Launch an isolated Electron smoke test covering UI, HUD overlay, media capture, audio worklet, and permissions. |
| `npm start` | Launch Jarvis Pilot from source. |
| `npm run demo:video` | Re-render the H.264 MP4 demo video ([`docs/demo/jarvis-pilot-demo.mp4`](docs/demo/jarvis-pilot-demo.mp4)). |
| `npm run screenshots` | Capture light/dark UI gallery shots into `docs/screenshots/`. |
| `npm run pack` | Build and inspect an unpacked desktop bundle for your OS. |
| `npm run dist` | Build platform installers (`dist:linux` for Linux x64 `.tar.gz`). |

## License

Created by **Deep Kapadia** under the [MIT License](LICENSE). Third-party models and local inference servers are governed by their own respective terms.

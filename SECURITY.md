# Security and Privacy

If you discover a security vulnerability in **Jarvis Pilot** (`jarvis-pilot`), report it privately via GitHub Security Advisories on your repository rather than opening a public issue. Include the version, your desktop environment, reproduction steps using sample data, and the potential impact. Keep API keys, recordings, personal screenshots, and exploit details out of public issues.

## Before you let Jarvis Pilot act

Jarvis Pilot can click and type in applications using your desktop permissions. A model can misread a request, target the wrong window, or follow untrusted instructions visible on screen. Jarvis Pilot instructs models to confirm sensitive actions, but the operating system does not enforce that boundary. Keep private windows closed, watch each action, and use a separate workspace with sample data when testing.

**Press Stop in the Command Deck or system tray to end a session.** You can use the tray even when the deck is hidden. Stop cancels pending work, though it cannot undo a click or keystroke already delivered to an app. On Omarchy/Hyprland, configure the [stop shortcut](docs/linux.md) (`jarvis-pilot --stop`) before testing.

## What leaves your computer?

| Connection | What gets sent and where |
| --- | --- |
| Built-in commands | No model call. `screenshot` replaces the clipboard contents. `record` saves WebM files locally. Clipboard managers and cloud sync tools may keep copies. Stop any live session first to end streaming. |
| Ollama or MonstarX Studio | Text and screenshots go to the selected local vision server. For speech, local Whisper receives command audio on this machine. Exact built-in transcripts run locally without a vision call. |
| MiniCPM Live | While listening, one second of audio and a screen frame at a time go to Studio’s local MiniCPM server. Replies are text only. The server writes temporary media files on disk; a crash or forced exit may leave files behind. |
| ChatGPT via Codex | Prompts, selected screenshots, and voice clips go to ChatGPT through a local Codex CLI process. Codex manages sign-in and may keep local logs or apply its own terms. |
| OpenAI Realtime | OpenAI receives microphone audio while listening, along with prompts and selected screen images. |
| Vercel AI Gateway | Model lists come from Vercel’s public catalog without credentials. Local Whisper transcribes speech on this machine. For model requests, Vercel and the upstream provider receive your text, recent conversation, tool results, and a current screenshot. Exact built-in commands bypass the gateway. |
| OpenRouter API | OpenRouter and its routed providers receive text, screenshots, and voice clips. Jarvis Pilot uses OpenRouter’s public catalog to list models. |
| Gemini Live · Google AI Studio | Google receives microphone audio and primary screen frames throughout a listening session. |
| Gemini Live · OpenRouter | OpenRouter and Google receive the same streaming audio and screen updates. |

### Local connections

Use [trusted local servers](docs/local.md). Disable Ollama cloud features and Studio network sharing for strictly offline use. Jarvis Pilot restricts local requests to IPv4 loopback (`127.0.0.1`), rejects redirects, and checks model metadata. Because loopback checks cannot distinguish another process running under your local user account, keep untrusted software away from local service ports. Initial model and server downloads require internet access.

### While Gemini Live is listening

**Sharing continues through silence.** Background speech or private notifications can become part of the session. Jarvis Pilot samples your primary screen at up to one frame per second and sends extra images with typed commands and action results. In text-only mode, it sends images on demand.

For requests such as “point to the pause button”, Jarvis Pilot can check for an exact English text match in a frame it has already shared using bundled local OCR files (`label-worker.js`). A match can refine a HUD label position, but never triggers a click.

Opening Settings or pressing **Stop** ends sharing. Review [Google’s data-use terms](https://ai.google.dev/gemini-api/terms) before sharing sensitive content.

### When Jarvis Pilot starts

**Listen automatically on launch** is optional. When enabled, the microphone starts as soon as Jarvis Pilot opens (and screen sharing starts too for Gemini Live or MiniCPM Live). Disable it under **Settings → System Access** (**Permissions**) to prevent automatic capture on the next launch. Switching providers clears this option by default.

## Where keys and settings live

- Jarvis Pilot ships with no embedded provider keys. Saved keys are encrypted via Electron’s `safeStorage` in the main process ([main.js](app/main.js)). On Linux, Jarvis Pilot refuses to persist a key if only the `basic_text` backend is available. You can also supply keys via [environment variables](README.md#connections--environment-variables).
- Both OpenRouter connections share `OPENROUTER_API_KEY`. Removing it clears both. Vercel AI Gateway, Google Gemini, and OpenAI each store separate keys.
- Custom instructions, preferences, and connection metadata are stored in plain text inside Electron’s user data directory (`jarvis-pilot-config.json` / config store). Keep secrets out of custom instructions.
- Renderer files ([deck.js](app/deck.js), [settings-ui.js](app/settings-ui.js), [hud-overlay.js](app/hud-overlay.js)) run sandboxed with context isolation enabled and communicate exclusively through [preload.js](app/preload.js). Window lifecycle, action execution, and theming live in [windows.js](app/windows.js), [executor.js](app/executor.js), and [theme.css](app/theme.css).

## Linux permissions

On Hyprland, `grim` captures the display without a portal prompt, and input tools (`wtype`, `wlrctl`) run as your current user. Never run Jarvis Pilot as root or disable the Chromium sandbox to work around a launch issue.

See the [MIT license](LICENSE) for warranty terms.

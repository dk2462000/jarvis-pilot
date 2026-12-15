# Contributing to Jarvis Pilot

If a click lands a few pixels off on your display or Jarvis Pilot cuts you off mid-sentence, please open an issue or pull request with the command and platform details so it can be reproduced.

## Run a local copy

Fork the repository, clone your fork, and run these commands with Node.js (20.12+ / 24 recommended) and npm:

```sh
npm install
npm run check
npm run smoke
npm start
```

The smoke test opens real windows in an isolated profile using synthetic screen data and makes no model calls. Run it in a graphical session or with `xvfb-run -a npm run smoke` on a headless Linux CI host.

Two optional scripts contact live providers: `npm run test:chatgpt` sends a fixed prompt and the bundled icon through your signed-in Codex account, and `npm run test:gemini` sends a changing test image against Gemini Live (API charges may apply).

## Find your way around

| Area | Start here |
| --- | --- |
| Main process, IPC lifecycle, and session orchestration | [main.js](app/main.js) |
| Floating Command Deck, HUD window, tray, and global shortcuts | [windows.js](app/windows.js) |
| Action execution, takeover guard, app launching, and capture | [executor.js](app/executor.js) |
| Command recognition, tool contract, and batch validation | [commands.js](app/commands.js) |
| Desktop drivers | [native.js](app/native.js) and [linux.js](app/linux.js) |
| Command Deck renderer, settings UI, and trusted IPC bridge | [deck.js](app/deck.js), [settings-ui.js](app/settings-ui.js), and [preload.js](app/preload.js) |
| Cyan HUD overlay renderer and theme styles | [hud-overlay.js](app/hud-overlay.js) and [theme.css](app/theme.css) |
| Audio and speech boundaries | [audio.js](app/audio.js) and [speech.js](app/speech.js) |
| Model sessions | [gemini.js](app/gemini.js), [gemini-wire.js](app/gemini-wire.js), [codex.js](app/codex.js), [realtime.js](app/realtime.js), [local-vision.js](app/local-vision.js), [minicpm.js](app/minicpm.js), [openrouter.js](app/openrouter.js), and [vercel.js](app/vercel.js) |
| Provider selection and permissions | [providers.js](app/providers.js) and [permissions.js](app/permissions.js) |
| Icons and tray artwork | Edit the SVG files in `assets/`, then run `npm run assets` |

## Before opening a pull request

- Describe what changed, which OS you tested it on, and what you couldn’t test. Call out any new dependencies, permissions, or network destinations.
- Keep built-in commands independent of cloud models.
- Validate the full action batch before acting on the desktop, check for cancellation after asynchronous work, and never pass a model-generated command to a shell.
- Keep API credentials in the main process. Use synthetic images, simulated connections, and harmless sample text in automated tests.
- Run `npx prettier --write app scripts test package.json` and `npm run check`. For packaging changes, also run `npm run pack` and inspect the unpacked app.

## Package a build

Run `npm run dist -- --publish never` on the OS and architecture you’re targeting. For Linux x64, use `npm run dist:linux`. Building on the target OS lets npm install the matching optional Koffi binary. The packaging check in `scripts/verify-package.js` flags unexpected top-level files and missing native binaries on macOS and Windows.

For macOS release verification, use `npm run verify:mac -- path/to/JarvisPilot.zip`. The [Windows verification workflow](.github/workflows/verify-downloads.yml) checks the installer, compares installed files with the portable ZIP, and tests uninstallation on a clean runner.

Keep signing credentials out of the repository. If you distribute a fork, update the `appId`, repository metadata, and branding.

Contributions are accepted under the [MIT license](LICENSE).

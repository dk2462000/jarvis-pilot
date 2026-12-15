# Run Jarvis Pilot locally

If you want to say “scroll down” or point to a button without a cloud account, start with **Ollama and Whisper**. If you use [MonstarX Studio](https://github.com/saadkamal/monstarx-studio), load a vision model there and skip Ollama. For live spoken questions about a changing screen, use **MiniCPM Live**.

Once your models are downloaded, all three routes can operate completely offline with no API key or per-minute charges. Local servers run separately from Jarvis Pilot on loopback (`127.0.0.1`).

## Ollama

1. Install [Ollama](https://ollama.com/download), disable its cloud features, and start the local server on `127.0.0.1:11434`.
2. Pull a local vision model such as `ollama pull qwen3-vl:2b-instruct`.
3. Open **Settings → AI Engine** (**Connection**) in Jarvis Pilot, select **Ollama**, pick the installed model, and save. Try `point to the mute button` while call controls are visible to draw a cyan HUD label without clicking.

Jarvis Pilot verifies the model’s local metadata and vision capability before sending screenshots. Text-only models, `:cloud` tags, and remote aliases are rejected. For speech input, add local Whisper below.

## MonstarX Studio

1. Open [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) on macOS or Windows and load a vision-capable model (for example, Qwen4 35B-A3B 4-bit on Apple silicon). Keep network sharing off.
2. Keep the local API on port `8080`. In Jarvis Pilot, select **MonstarX Studio** and click **Refresh** to detect the loaded model. Refresh again whenever you switch models in Studio.
3. Save and try `highlight the Save button` on a window with sample data.

## Add voice with Whisper

Jarvis Pilot supports a local `whisper.cpp` HTTP server (`whisper-server`) listening on `127.0.0.1:8178` (exposing `/health` and `/inference`).

1. Build or install [whisper.cpp](https://github.com/ggml-org/whisper.cpp) and download a multilingual model such as `ggml-base.bin` or `ggml-small.bin` (models ending in `.en` only transcribe English).
2. Start `whisper-server` bound to loopback on port `8178` (or set `JARVIS_WHISPER_PORT` if you use another port):

   ```sh
   whisper-server --host 127.0.0.1 --port 8178 -m path/to/ggml-base.bin
   ```

3. In Jarvis Pilot, open **Settings → AI Engine** (**Connection**) and select **Ollama**, **MonstarX Studio**, or **Vercel AI Gateway**. Click **Refresh** and verify **Whisper ready** appears.
4. Set **Language** for short spoken phrases, or leave it on **Automatic** for automatic detection.

Allow microphone access and try saying “scroll down” or “Hey Jarvis, open terminal”. When the local transcript matches a [built-in command](commands.md), Jarvis Pilot skips the screenshot and vision model entirely. With Ollama or Studio, non-matching requests stay on your computer; with Vercel AI Gateway, only the transcript and screenshot are sent to the cloud.

Whisper can mishear speech, and a matched command executes immediately. Keep **Stop** handy in the Command Deck or system tray.

## MiniCPM Live

MiniCPM-o 4.5 accepts both microphone audio and screen frames directly, answering questions in text without needing Whisper, Ollama, or a separate vision model. Its replies do not click or type, though you can still run [built-in local commands](commands.md) yourself.

1. Start Studio’s loopback-only MiniCPM server on `127.0.0.1:9060` (or configure `JARVIS_MINICPM_PORT`).
2. Select **MiniCPM Live · Experimental** in Jarvis Pilot and start listening.
3. Ask a question about what is on screen. Jarvis Pilot sends one second of audio and one JPEG frame at a time locally, including during silence. Press **Stop** to close the session.

## Local services and privacy

| Service | Default address | Port override env var |
| --- | --- | --- |
| Ollama | `127.0.0.1:11434` | `JARVIS_OLLAMA_PORT` |
| MonstarX Studio | `127.0.0.1:8080` | `JARVIS_STUDIO_PORT` |
| Whisper | `127.0.0.1:8178` | `JARVIS_WHISPER_PORT` |
| MiniCPM | `127.0.0.1:9060` | `JARVIS_MINICPM_PORT` |

Port overrides change the client port only (`1`–`65535`). Jarvis Pilot connects strictly to IPv4 loopback (`127.0.0.1`), rejects HTTP redirects, and checks model metadata. Because loopback checks cannot distinguish another program running under your user account, keep untrusted software away from these ports. Review [Security and privacy](../SECURITY.md) before sharing sensitive windows.

If a model list is empty, confirm the server is running and click **Refresh**. If Jarvis Pilot shows **Text only**, verify Whisper is running on `127.0.0.1:8178` (or `JARVIS_WHISPER_PORT`). No local provider ever falls back to a cloud service automatically.

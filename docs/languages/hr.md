[← Jezici](README.md) · [English](../../README.md)

# Jarvis Pilot · Prvi koraci

Upravljaj računalom glasom ili pisanim naredbama. Jarvis Pilot je eksperimentalna alternativa otvorenog koda nadahnuta projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Na Macu otvori DMG datoteku i povuci Jarvis Pilot u mapu **Applications**. Na Windowsima pokreni `Setup.exe`. Na Linuxu instaliraj potrebne alate, raspakiraj arhivu i pokreni `./jarvis-pilot`.
2. Za probu bez računa odaberi **Skip for now**, upiši `label Bok` i pritisni <kbd>Enter</kbd>. Nakratko ćeš vidjeti pozdrav.
3. U izborniku **Settings → Connection** odaberi ChatGPT ili unesi API ključ.
4. U odjeljku **Permissions** provjeri **Desktop control** (na Macu **Accessibility**) i **Screen capture**. **Microphone** je potreban samo za glasovne naredbe. Usluge u oblaku mogu primati snimke zaslona i zvuk.

Verzija 0.6.0 još ne podržava višejezične naredbe. [Izgradi Jarvis Pilot iz izvornog koda](../../README.md#build-from-source), u izborniku **Settings → Connection → Language** odaberi hrvatski i isprobaj `Pomakni se dolje`. Podrška za glasovne naredbe ovisi o modelu.

> **Stop** završava sesiju. Uz globalne prečace dva pritiska na <kbd>Esc</kbd> unutar sekunde skrivaju i traku.

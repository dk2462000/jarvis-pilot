[← Nyelvek](README.md) · [English](../../README.md)

# Jarvis Pilot · Első lépések

Vezéreld gépedet hanggal vagy szöveggel. Az Jarvis Pilot az [OpenAI Skydive](https://openai.com/index/meet-skydive/) ihlette kísérleti, nyílt forráskódú alternatíva.

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Macen húzd az Jarvis Pilott a DMG-fájlból az **Applications** mappába. Windowson futtasd a `Setup.exe` fájlt. Linuxon telepítsd az eszközöket, majd kicsomagolás után futtasd a `./jarvis-pilot` parancsot.
2. Fiók nélkül válaszd a **Skip for now** lehetőséget, írd be a `label Szia` parancsot, majd nyomj <kbd>Enter</kbd>-t.
3. A **Settings → Connection** menüben válaszd a ChatGPT-t, vagy adj meg API-kulcsot.
4. A **Permissions** lapon ellenőrizd a **Desktop control** (Macen **Accessibility**) és a **Screen capture** engedélyt. A **Microphone** csak hangvezérléshez kell. A felhőszolgáltatók képernyőképeket és hangot kaphatnak.

A 0.6.0 még nem támogat többnyelvű parancsokat. [Fordítsd le az Jarvis Pilott forráskódból](../../README.md#build-from-source), válaszd a magyart a **Settings → Connection → Language** menüben, és próbáld ki a `Görgess lefelé` parancsot. A beszédfelismerés a modelltől függ.

> A **Stop** lezárja a munkamenetet. Aktív globális gyorsbillentyűkkel az <kbd>Esc</kbd> kétszeri megnyomása egy másodpercen belül a sávot is elrejti.

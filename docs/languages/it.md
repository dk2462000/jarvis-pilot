[← Lingue](README.md) · [English](../../README.md)

# Jarvis Pilot · Primi passi

Controlla il computer a voce o per iscritto. Jarvis Pilot è un’alternativa sperimentale open source ispirata a [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Su Mac, trascina Jarvis Pilot dal DMG in **Applications**. Su Windows, avvia `Setup.exe`. Su Linux, installa gli strumenti necessari, estrai l’archivio ed esegui `./jarvis-pilot`.
2. Per provare senza account, scegli **Skip for now**, scrivi `label Ciao` e premi <kbd>Enter</kbd>. Vedrai il saluto.
3. In **Settings → Connection** scegli ChatGPT o inserisci una chiave API.
4. In **Permissions** verifica **Desktop control** (**Accessibility** su Mac) e **Screen capture**. **Microphone** serve solo per i comandi vocali. I servizi cloud possono ricevere schermate e audio.

La versione 0.6.0 non include comandi multilingue. [Compila Jarvis Pilot dal codice sorgente](../../README.md#build-from-source), scegli l’italiano in **Settings → Connection → Language** e prova `Scorri giù`. Il riconoscimento vocale dipende dal modello.

> **Stop** termina la sessione. Con le scorciatoie globali attive, due pressioni di <kbd>Esc</kbd> in un secondo nascondono anche la barra.

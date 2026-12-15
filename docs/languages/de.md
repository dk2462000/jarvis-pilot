[← Sprachen](README.md) · [English](../../README.md)

# Jarvis Pilot · Erste Schritte

Mit Jarvis Pilot steuerst du deinen Desktop per Sprache oder Text. Die experimentelle Open-Source-Alternative ist von [OpenAI Skydive](https://openai.com/index/meet-skydive/) inspiriert.

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Ziehe Jarvis Pilot auf dem Mac aus der DMG-Datei nach **Applications**. Starte unter Windows `Setup.exe`. Unter Linux installierst du die Werkzeuge, entpackst das Archiv und startest `./jarvis-pilot`.
2. Wähle zum Testen ohne Konto **Skip for now**, tippe `label Hallo` ein und drücke <kbd>Enter</kbd>. Der Gruß erscheint kurz.
3. Wähle unter **Settings → Connection** ChatGPT oder gib einen API-Schlüssel ein.
4. Prüfe unter **Permissions** die Einträge **Desktop control** (auf dem Mac **Accessibility**) und **Screen capture**. **Microphone** brauchst du nur zur Sprachsteuerung. Cloud-Dienste können Bildschirminhalte und Ton empfangen.

Mehrsprachige Befehle fehlen in Version 0.6.0. [Baue Jarvis Pilot aus dem Quellcode](../../README.md#build-from-source), wähle unter **Settings → Connection → Language** Deutsch und probiere `Scroll nach unten`. Die Spracherkennung hängt vom Modell ab.

> **Stop** beendet die Sitzung. Wenn globale Tastenkürzel funktionieren, drücke innerhalb einer Sekunde zweimal <kbd>Esc</kbd>, um auch die Leiste auszublenden.

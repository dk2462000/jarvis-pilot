[← Langues](README.md) · [English](../../README.md)

# Jarvis Pilot · Premiers pas

Pilotez votre ordinateur à la voix ou au clavier. Jarvis Pilot est une alternative expérimentale open source inspirée d’[OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Sur Mac, glissez Jarvis Pilot du DMG vers **Applications**. Sous Windows, lancez `Setup.exe`. Sous Linux, installez les outils, décompressez l’archive et lancez `./jarvis-pilot`.
2. Sans compte, choisissez **Skip for now**, tapez `label Bonjour` et appuyez sur <kbd>Enter</kbd>. Le message s’affiche.
3. Dans **Settings → Connection**, choisissez ChatGPT ou saisissez une clé API.
4. Dans **Permissions**, vérifiez **Desktop control** (**Accessibility** sur Mac) et **Screen capture**. **Microphone** est facultatif. Les services cloud peuvent recevoir des captures d’écran et du son.

La version 0.6.0 ne propose pas encore les commandes multilingues. [Compilez Jarvis Pilot depuis les sources](../../README.md#build-from-source), sélectionnez le français dans **Settings → Connection → Language** et essayez `Fais défiler vers le bas`. La reconnaissance vocale dépend du modèle.

> **Stop** termine la session. Avec les raccourcis globaux, deux pressions sur <kbd>Esc</kbd> en une seconde masquent aussi la barre.

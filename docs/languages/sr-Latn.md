[← Jezici](README.md) · [English](../../README.md)

# Jarvis Pilot · Prvi koraci

Upravljaj računarom glasom ili pisanim komandama. Jarvis Pilot je eksperimentalna alternativa otvorenog koda inspirisana projektom [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Na Mac računaru prevuci Jarvis Pilot iz DMG datoteke u fasciklu **Applications**. Na Windowsu pokreni `Setup.exe`. Na Linuxu instaliraj potrebne alate, raspakuj arhivu i pokreni `./jarvis-pilot`.
2. Za probu bez naloga izaberi **Skip for now**, unesi `label Zdravo` i pritisni <kbd>Enter</kbd>. Videćeš pozdrav.
3. U meniju **Settings → Connection** izaberi ChatGPT ili unesi API ključ.
4. U odeljku **Permissions** proveri **Desktop control** (na Mac računaru **Accessibility**) i **Screen capture**. **Microphone** je potreban samo za glasovne komande. Usluge u oblaku mogu da primaju snimke ekrana i zvuk.

Verzija 0.6.0 još ne podržava višejezične komande. [Kompajliraj Jarvis Pilot iz izvornog koda](../../README.md#build-from-source), u meniju **Settings → Connection → Language** izaberi srpski (latinica) i isprobaj `Pomeri se nadole`. Prepoznavanje govora zavisi od modela.

> Dugme **Stop** završava sesiju. Uz globalne prečice dva pritiska na <kbd>Esc</kbd> u sekundi sakrivaju i traku.

[← Jeziki](README.md) · [English](../../README.md)

# Jarvis Pilot · Prvi koraki

Upravljaj računalnik z glasom ali s pisnimi ukazi. Jarvis Pilot je poskusna odprtokodna alternativa, ki jo je navdihnil projekt [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Na Macu povleci Jarvis Pilot iz datoteke DMG v mapo **Applications**. V sistemu Windows zaženi `Setup.exe`. V Linuxu namesti orodja, razširi arhiv in zaženi `./jarvis-pilot`.
2. Brez računa izberi **Skip for now**, vpiši `label Živjo` in pritisni <kbd>Enter</kbd>. Prikaže se pozdrav.
3. V razdelku **Settings → Connection** izberi ChatGPT ali vnesi ključ API.
4. V razdelku **Permissions** preveri dovoljenji **Desktop control** (na Macu **Accessibility**) in **Screen capture**. **Microphone** potrebuješ le za glasovne ukaze. Storitve v oblaku lahko prejemajo posnetke zaslona in zvok.

Različica 0.6.0 še ne podpira večjezičnih ukazov. [Prevedi Jarvis Pilot iz izvorne kode](../../README.md#build-from-source), v meniju **Settings → Connection → Language** izberi slovenščino in preizkusi `Pomakni se navzdol`. Prepoznavanje govora je odvisno od modela.

> **Stop** konča sejo. Če delujejo globalne bližnjice, z dvema pritiskoma na <kbd>Esc</kbd> v eni sekundi skriješ tudi vrstico.

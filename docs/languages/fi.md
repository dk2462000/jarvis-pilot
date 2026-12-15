[← Kielet](README.md) · [English](../../README.md)

# Jarvis Pilot · Näin pääset alkuun

Ohjaa tietokonettasi puheella tai kirjoittamalla. Jarvis Pilot on kokeellinen avoimen lähdekoodin vaihtoehto, jonka esikuvana on [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Avaa Macissa DMG-tiedosto ja vedä Jarvis Pilot kansioon **Applications**. Suorita Windowsissa `Setup.exe`. Asenna Linuxissa tarvittavat työkalut, pura paketti ja suorita `./jarvis-pilot`.
2. Kokeile ilman tiliä. Valitse **Skip for now**, kirjoita `label Hei` ja paina <kbd>Enter</kbd>. Tervehdys näkyy hetken näytöllä.
3. Valitse kohdassa **Settings → Connection** ChatGPT tai anna API-avain.
4. Tarkista kohdasta **Permissions** oikeudet **Desktop control** (Macissa **Accessibility**) ja **Screen capture**. Salli **Microphone** vain puheohjausta varten. Pilvipalvelut voivat vastaanottaa kuvakaappauksia ja mikrofonin ääntä.

Versio 0.6.0 ei vielä tue monikielisiä komentoja. [Käännä Jarvis Pilot lähdekoodista](../../README.md#build-from-source), valitse kohdasta **Settings → Connection → Language** suomi ja kokeile komentoa `Vieritä alas`. Puheohjauksen kielituki riippuu mallista.

> **Stop** päättää istunnon. Jos järjestelmänlaajuiset pikanäppäimet toimivat, voit samalla piilottaa komentopalkin painamalla <kbd>Esc</kbd> kahdesti sekunnin sisällä.

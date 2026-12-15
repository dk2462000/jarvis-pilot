[← Valodas](README.md) · [English](../../README.md)

# Jarvis Pilot · Pirmie soļi

Vadiet datoru ar balsi vai rakstiskām komandām. Jarvis Pilot ir eksperimentāla atvērtā pirmkoda alternatīva, kas tapusi, iedvesmojoties no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Mac datorā atveriet DMG failu un ievelciet Jarvis Pilot mapē **Applications**. Windows vidē palaidiet `Setup.exe`. Linux vidē instalējiet nepieciešamos rīkus, izpakojiet arhīvu un palaidiet `./jarvis-pilot`.
2. Lai izmēģinātu bez konta, izvēlieties **Skip for now**, ierakstiet `label Sveiki` un nospiediet <kbd>Enter</kbd>. Ekrānā īslaicīgi parādīsies sveiciens.
3. Sadaļā **Settings → Connection** izvēlieties ChatGPT vai ievadiet API atslēgu.
4. Sadaļā **Permissions** pārbaudiet atļaujas **Desktop control** (Mac datorā **Accessibility**) un **Screen capture**. Atļauja **Microphone** vajadzīga tikai balss komandām. Mākoņpakalpojumu sniedzēji var saņemt ekrānuzņēmumus un mikrofona skaņu.

Versijā 0.6.0 vēl nav daudzvalodu komandu. [Kompilējiet Jarvis Pilot no pirmkoda](../../README.md#build-from-source), sadaļā **Settings → Connection → Language** izvēlieties latviešu valodu un izmēģiniet komandu `Ritini uz leju`. Runas atpazīšana ir atkarīga no modeļa.

> Poga **Stop** beidz sesiju. Ja darbojas globālie īsinājumtaustiņi, divreiz nospiežot <kbd>Esc</kbd> vienas sekundes laikā, paslēpsiet arī joslu.

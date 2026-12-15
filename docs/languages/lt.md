[← Kalbos](README.md) · [English](../../README.md)

# Jarvis Pilot · Pirmieji žingsniai

Valdykite kompiuterį balsu arba rašytinėmis komandomis. „Jarvis Pilot“ – eksperimentinė atvirojo kodo alternatyva, įkvėpta projekto „[OpenAI Skydive](https://openai.com/index/meet-skydive/)“.

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. „Mac“ kompiuteryje atverkite DMG failą ir nuvilkite „Jarvis Pilot“ į aplanką **Applications**. „Windows“ sistemoje paleiskite `Setup.exe`. „Linux“ sistemoje įdiekite reikiamus įrankius, išpakuokite archyvą ir paleiskite `./jarvis-pilot`.
2. Jei norite išbandyti be paskyros, pasirinkite **Skip for now**, įrašykite `label Labas` ir paspauskite <kbd>Enter</kbd>. Ekrane trumpam pasirodys pasisveikinimas.
3. Skiltyje **Settings → Connection** pasirinkite „ChatGPT“ arba įveskite API raktą.
4. Skiltyje **Permissions** patikrinkite leidimus **Desktop control** („Mac“ kompiuteryje – **Accessibility**) ir **Screen capture**. Leidimo **Microphone** reikia tik balso komandoms. Debesijos paslaugų teikėjai gali gauti ekrano kopijas ir garsą iš mikrofono.

Versijoje 0.6.0 dar nėra daugiakalbių komandų. [Sukompiliuokite „Jarvis Pilot“ iš pirminio kodo](../../README.md#build-from-source), skiltyje **Settings → Connection → Language** pasirinkite lietuvių kalbą ir išbandykite `Slink žemyn`. Kalbos atpažinimas priklauso nuo modelio.

> Mygtukas **Stop** užbaigia seansą. Jei veikia visuotiniai spartieji klavišai, dukart per sekundę paspaudę <kbd>Esc</kbd> paslėpsite ir juostą.

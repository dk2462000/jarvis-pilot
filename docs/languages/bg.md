[← Езици](README.md) · [English](../../README.md)

# Jarvis Pilot · Първи стъпки

С Jarvis Pilot управлявате компютъра си с глас или текст. Това е експериментална алтернатива с отворен код, вдъхновена от [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. На Mac отворете DMG файла и плъзнете Jarvis Pilot в **Applications**. В Windows стартирайте `Setup.exe`. Под Linux инсталирайте нужните инструменти, разархивирайте файла и изпълнете `./jarvis-pilot`.
2. За проба без регистрация изберете **Skip for now**, въведете `label Здравей` и натиснете <kbd>Enter</kbd>. Ще видите кратък поздрав.
3. В **Settings → Connection** изберете ChatGPT или въведете API ключ.
4. В **Permissions** проверете **Desktop control** (**Accessibility** на Mac) и **Screen capture**. **Microphone** е нужен само за гласови команди. Облачните услуги може да получават екранни снимки и звук.

Версия 0.6.0 още не поддържа многоезични команди. [Компилирайте Jarvis Pilot от изходния код](../../README.md#build-from-source), изберете български от **Settings → Connection → Language** и пробвайте `Превърти надолу`. Гласовата поддръжка зависи от модела.

> **Stop** прекратява сесията. При активни глобални клавишни комбинации двойното натискане на <kbd>Esc</kbd> за секунда скрива и лентата.

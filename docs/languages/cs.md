[← Jazyky](README.md) · [English](../../README.md)

# Jarvis Pilot · Začínáme

Ovládejte počítač hlasem i textem. Jarvis Pilot je experimentální alternativa s otevřeným zdrojovým kódem inspirovaná projektem [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Na Macu otevřete soubor DMG a přetáhněte Jarvis Pilot do složky **Applications**. Ve Windows spusťte `Setup.exe`. V Linuxu nainstalujte potřebné nástroje, rozbalte archiv a spusťte `./jarvis-pilot`.
2. Pro vyzkoušení bez účtu zvolte **Skip for now**, zadejte `label Ahoj` a stiskněte <kbd>Enter</kbd>. Uvidíte pozdrav.
3. V nabídce **Settings → Connection** vyberte ChatGPT nebo zadejte klíč API.
4. V části **Permissions** zkontrolujte **Desktop control** (na Macu **Accessibility**) a **Screen capture**. **Microphone** povolte jen pro hlasové ovládání. Cloudové služby mohou přijímat snímky obrazovky a zvuk z mikrofonu.

Verze 0.6.0 ještě nepodporuje vícejazyčné příkazy. [Sestavte Jarvis Pilot ze zdrojového kódu](../../README.md#build-from-source), v nabídce **Settings → Connection → Language** zvolte češtinu a zkuste `Posuň stránku dolů`. Podpora hlasového ovládání závisí na modelu.

> Tlačítkem **Stop** ukončíte relaci. S globálními zkratkami skryjete i lištu dvojím stisknutím <kbd>Esc</kbd> během sekundy.

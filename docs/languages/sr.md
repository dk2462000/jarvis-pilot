[← Језици](README.md) · [English](../../README.md)

# Jarvis Pilot · Први кораци

Управљај рачунаром гласом или писаним командама. Jarvis Pilot је експериментална алтернатива отвореног кода инспирисана пројектом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. На Mac рачунару превуци Jarvis Pilot из DMG датотеке у фасциклу **Applications**. На Windows-у покрени `Setup.exe`. На Linux-у инсталирај потребне алате, распакуј архиву и покрени `./jarvis-pilot`.
2. За пробу без налога изабери **Skip for now**, унеси `label Здраво` и притисни <kbd>Enter</kbd>. Видећеш поздрав.
3. У менију **Settings → Connection** изабери ChatGPT или унеси API кључ.
4. У одељку **Permissions** провери **Desktop control** (на Mac рачунару **Accessibility**) и **Screen capture**. **Microphone** је потребан само за гласовне команде. Услуге у облаку могу да примају снимке екрана и звук.

Верзија 0.6.0 још не подржава вишејезичне команде. [Компајлирај Jarvis Pilot из изворног кода](../../README.md#build-from-source), у менију **Settings → Connection → Language** изабери српски и испробај `Помери се надоле`. Препознавање говора зависи од модела.

> Дугме **Stop** завршава сесију. Уз глобалне пречице два притиска на <kbd>Esc</kbd> у секунди сакривају и траку.

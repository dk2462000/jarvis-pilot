[← Мови](README.md) · [English](../../README.md)

# Jarvis Pilot · Перші кроки

Керуйте комп’ютером голосом або текстовими командами. Jarvis Pilot — експериментальна альтернатива з відкритим кодом, натхненна проєктом [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. На Mac відкрийте файл DMG і перетягніть Jarvis Pilot до папки **Applications**. У Windows запустіть `Setup.exe`. У Linux установіть потрібні інструменти, розпакуйте архів і виконайте `./jarvis-pilot`.
2. Щоб спробувати без облікового запису, виберіть **Skip for now**, введіть `label Привіт` і натисніть <kbd>Enter</kbd>. З’явиться привітання.
3. У розділі **Settings → Connection** виберіть ChatGPT або введіть ключ API.
4. У розділі **Permissions** перевірте дозволи **Desktop control** (на Mac — **Accessibility**) і **Screen capture**. Дозвіл **Microphone** потрібен лише для голосових команд. Хмарні сервіси можуть отримувати знімки екрана й звук із мікрофона.

У версії 0.6.0 ще немає багатомовних команд. [Зберіть Jarvis Pilot з вихідного коду](../../README.md#build-from-source), виберіть українську в **Settings → Connection → Language** і спробуйте `Прокрути вниз`. Розпізнавання мовлення залежить від моделі.

> **Stop** завершує сеанс. Якщо працюють глобальні сполучення клавіш, двічі натисніть <kbd>Esc</kbd> протягом секунди, щоб також приховати панель.

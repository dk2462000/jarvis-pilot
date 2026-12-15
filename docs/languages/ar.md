[← اللغات](README.md) · [English](../../README.md)

# Jarvis Pilot · دليل البدء السريع

يُعدّ Jarvis Pilot بديلًا تجريبيًا مفتوح المصدر مستوحى من [OpenAI Skydive](https://openai.com/index/meet-skydive/). يمكنك التحكّم في سطح المكتب بصوتك أو بكتابة الأوامر.

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. على **Mac**، افتح ملف DMG واسحب Jarvis Pilot إلى مجلد **Applications**. على **Windows**، شغّل `Setup.exe`. على **Linux**، ثبّت [الأدوات](../linux.md) وفكّ ضغط الملف ثم شغّل `./jarvis-pilot`.
2. للتجربة دون حساب، اختر **Skip for now** واكتب `label مرحبًا` ثم اضغط <kbd>Enter</kbd>. ستظهر كلمة «مرحبًا» على الشاشة.
3. افتح **Settings → Connection** واختر ChatGPT أو أدخل مفتاح API.
4. في **Permissions**، تحقّق من **Desktop control** (أو **Accessibility** على Mac) و**Screen capture**. اسمح باستخدام **Microphone** للأوامر الصوتية فقط. قد تتلقّى الخدمة السحابية صورًا من شاشتك وصوت الميكروفون.

لا يتضمّن الإصدار 0.6.0 الأوامر متعددة اللغات. [ابنِ التطبيق من الشفرة المصدرية](../../README.md#build-from-source)، واختر العربية من **Settings → Connection → Language**، ثم جرّب `مرر للأسفل`. يختلف دعم الصوت حسب النموذج.

> اختر **Stop** لإنهاء الجلسة. إذا كانت الاختصارات تعمل، اضغط <kbd>Esc</kbd> مرتين خلال ثانية واحدة لإخفاء الشريط أيضًا.

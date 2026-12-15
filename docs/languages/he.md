[← שפות](README.md) · [English](../../README.md)

# Jarvis Pilot · מדריך להתחלה מהירה

אפשר לשלוט בשולחן העבודה בקול או בכתב עם Jarvis Pilot, חלופה ניסיונית בקוד פתוח בהשראת [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. ב־Mac פתחו את קובץ ה־DMG וגררו את Jarvis Pilot לתיקייה **Applications**. ב־Windows הפעילו את `Setup.exe`. בלינוקס התקינו את כלי שולחן העבודה הנדרשים, חלצו את הארכיון והריצו את `./jarvis-pilot`.
2. כדי לנסות בלי חשבון, בחרו **Skip for now**, הקלידו `label שלום` ולחצו על <kbd>Enter</kbd>. המילה ״שלום״ תופיע על המסך.
3. בתפריט **Settings → Connection** בחרו ChatGPT או הזינו מפתח API.
4. במסך **Permissions** בדקו את ההרשאות **Desktop control** (ב־Mac **Accessibility**) ו־**Screen capture**. נדרשת הרשאת **Microphone** רק לפקודות קוליות. שירותי ענן עשויים לקבל צילומי מסך ושמע.

כדי להשתמש בפקודות בשפות שונות כמו `גלול למטה` ובאפשרות **Settings → Connection → Language**, [בנו את היישום מקוד המקור](../../README.md#build-from-source). תכונות אלו עדיין חסרות בקובצי ההתקנה של 0.6.0. התמיכה בזיהוי דיבור בכל שפה תלויה במודל.

> לסיום ההפעלה לחצו על **Stop**. אם קיצורי מקשים כלל־מערכתיים זמינים, לחצו פעמיים על <kbd>Esc</kbd> תוך שנייה.

<div dir="rtl">

# סטודיו מושן · Motion Studio

**בונוס של ספרטה: אנימציה ומושן דיזיין עם קלוד Opus 5.5, מתוך קוד.**
קלוד כותב דף ווב שכל פריים בו מצויר בקוד, מוסיף תמונות וקליפים של AI רק איפה שקוד לא יכול לצייר, מקריין בעברית, בונה מוזיקה וסאונד, ומרנדר MP4 מוכן לרשתות.

הדגל של הסקיל: **סגנון מנגה בדיו** (שחור-לבן על אדום, כותרות ענק בעברית, מעברי חרב) ב-16:9 וב-9:16. בנוסף: ספר תמונות מנייר, ריל נתונים, עריכת טוקינג הד עם כתוביות, ופיקסל/עבודת יד.

## התקנה

הדביקו את זה ל-Claude Code:

</div>

```
Install the motion-studio skill from https://github.com/guyaga/10d10s-bonus-motion-studio into ~/.claude/skills/motion-studio then run `npm install` inside ~/.claude/skills/motion-studio/scripts (cd into that folder first; do not use --prefix) to install the renderer. Once installed, test it by running: use the motion-studio skill to make a 10-second 9:16 manga-ink test with the template's placeholder art and synthesized sound only (no API keys), save to ./motion-test/
```

<div dir="rtl">

## דרישות

- **Node 20+ ו-ffmpeg** (ffmpeg כבר מותקן אם עשיתם את יום 3).
- **מפתחות — אופציונלי:** `GEMINI_API_KEY` מיום 1 (קריינות בעברית ותמונות), `FAL_KEY` מיום 4 (קליפים של Kling), `ELEVEN_API_KEY` מיום 5 (מוזיקה ואפקטים). בלי מפתחות בכלל אפשר לעשות סרטון: ויז'ואל בקוד וסאונד מסונתז.

## איך משתמשים

פשוט מבקשים:

> תעשה לי שורט מנגה של 25 שניות, 9:16, על העסק שלי, עם קריינות בעברית וכותרות מגניבות.

> תעשה ריל שבועי 9:16 מהגיליון הזה של 5 החדשות הכי חשובות.

> תערוך את ההקלטה שלי: תחתוך שתיקות, תוסיף כתוביות וכרטיסים שנכנסים על המילה.

הסקיל שואל פעם אחת מה שהוא לא יכול להחליט לבד, בונה, ו**לפני רינדור ארוך שולח לכם דף פריימים וסמפל לאישור**. בסוף הוא בודק שהמיקס הסופי אומר בדיוק את מה שבתסריט (כולל מספרים ומחירים).

## עלות וזמן (מדוד)

| | עלות | זמן |
|---|---|---|
| סרטון מקוד בלבד | ‎0$ | דקות |
| שורט מנגה 25 שניות עם קריינות, תמונות וקליפים | בערך ‎1.5–2$ | 15–20 דקות |
| סרט מנגה של כדקה וחצי | בערך ‎6.5$ | שעה ומעלה |

## כללים

דמויות מקוריות בלבד. אפשר השראה מסגנון, לא העתקה של דמויות, לוגואים או מוזיקה קיימים. דמות של אדם אמיתי רק בהסכמתו. כל טענה בסרטון צריכה מקור.

</div>

---

## English

**A Sparta bonus skill: motion design and animation made with code by Claude Opus 5.5.** Claude writes a web page whose picture is a pure function of time, adds AI keyframes and clips only where code can't draw, narrates (Hebrew included), scores and mixes sound, and renders a social-ready MP4 with a fast headless-Chrome + ffmpeg renderer (about 0.05 s per frame).

Flagship: the **manga-ink** style in 16:9 and 9:16. Also: paper storybook, data reel, talking-head edit, handmade/pixel. Includes keyframe, clip, TTS (with length fitting) and final-mix check scripts, a mixer that warns when an effect masks a word, −14 LUFS mastering, 22 techniques with starter prompts, directing rules, and the lab record of every test it was built from.

Install with the prompt above. Needs Node 20+ and ffmpeg; API keys are optional.

**Credits:** fast capture and two-pass loudnorm adapted from [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) (MIT, lemomo-ai); directing rules adapted from its DIRECTOR.md (CC BY 4.0). Everything else © Guy Aga, MIT licence.

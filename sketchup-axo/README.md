# סכימות אקסונומטריות לסקצ'אפ (גרסת ניסיון 0.2)

פלאגין שפותח את המבט הנוכחי בסקצ'אפ בגרפיקה עדינה, ומאפשר לצייר עליו שכבות ניתוח ולייצא PNG.
הגיאומטריה של המודל לא משתנה. הסכימות נשמרות בתוך קובץ ה־SKP.

## התקנה
1. ב־SketchUp Desktop (2021 ומעלה): Extensions ← Extension Manager ← Install Extension, ובוחרים את `dist/axo_diagrams.rbz`.
2. אם מופיעה אזהרה על תוסף לא חתום, מאשרים. אם הטעינה חסומה, משנים את ה־Loading Policy ב־Extension Manager.
3. פותחים מתפריט Extensions ← סכימות אקסונומטריות.

## עבודה
- **עדכון מבט** לוקח את זווית המצלמה מסקצ'אפ. **עדכון מודל** קורא מחדש גם את הגיאומטריה.
- **צביעה**: קבוצה שלמה, נפח או פאה, לפי ייעוד. אפשר גם להפוך לשקוף או להסתיר.
- **חץ / שטח**: הנקודה הראשונה קובעת את הגובה, והבאות נשארות באותו מישור, גם מאחורי בניין. Enter מסיים.
- קטע מוסתר של חץ מופיע חיוור, באותו סוג קו.
- סוגי החצים, הייעודים והסגנון נשמרים גם כברירת מחדל למודלים חדשים.
- **ייצוא כל הסכימות** יוצר תיקייה חדשה בכל פעם ולא דורס ייצוא קודם.

## מגבלות ידועות
- אין טקסטורות, חתכי Section Plane או Two-Point Perspective.
- צביעה מחוברת לזהות של הנפח או הפאה. נפח שנמחק ונבנה מחדש מאבד אותה, ומופיעה הודעה.
- אין עדיין ייצוא ל־PPT ואין AI.

## Development
`npm install`, then `npm run build` and `npm test`. The tests need Ruby and Playwright, and run the real
plugin code against a stand-in for the SketchUp API (`test/fake_sketchup.rb`), not against SketchUp itself.

`node test/city.js` renders a dense made-up city, for judging light and shadow by eye.

# ליגת האנגלית: הקמה

אתר סטטי שעולה ב-GitHub Pages בכתובת `https://gadinassi.github.io/english-league/`.
זה ריפו נפרד מ-Walk&Run, ואתר Walk&Run לא משתנה.

| קובץ | מה יש בו |
|---|---|
| `index.html`, `app.css` | הדף והעיצוב |
| `content.js` | אוצר המילים, הדקדוק וקטעי הקריאה. כאן מוסיפים תוכן |
| `app.js` | הלימוד, הקבוצה, החנות, הליגות והמשחק |
| `backend.js` | כניסה עם סיסמה, שמירה וליגות (Firebase, או מצב מקומי) |
| `config.js` | ההגדרות היחידות שצריך לערוך |
| `firestore.rules` | כללי האבטחה של מסד הנתונים |

## 1. GitHub Pages (פעם אחת)

1. ב-GitHub יוצרים ריפו חדש וריק בשם `english-league` (Public, בלי README).
2. דוחפים אליו את התיקייה הזו (`git push -u origin main`).
3. ב-Settings → Pages: Source = Deploy from a branch, Branch = `main`, תיקייה `/ (root)`.
4. אחרי דקה או שתיים האתר זמין בכתובת `https://gadinassi.github.io/english-league/`.

בלי השלב הבא האתר כבר עובד **במצב מקומי**: יש כניסה עם סיסמה, אבל המשתמשים והליגה שמורים רק בדפדפן של אותו מחשב.

## 2. Firebase: כניסה מכל מחשב וליגה עם חברים

1. נכנסים ל-https://console.firebase.google.com ← Add project. את Google Analytics אפשר לכבות.
2. Build → **Authentication** → Get started → Sign-in method → מפעילים **Email/Password**.
   התלמידים לא מקלידים מייל: האתר הופך את שם המשתמש לכתובת פנימית.
3. Authentication → Settings → **Authorized domains** → Add domain → `gadinassi.github.io`.
4. Build → **Firestore Database** → Create database → Production mode → אזור קרוב (למשל `eur3` או `europe-west`).
5. Firestore → **Rules** → מדביקים את כל התוכן של `firestore.rules` ← Publish.
6. Project settings (גלגל השיניים) → Your apps → אייקון Web `</>` → רושמים אפליקציה (בלי Hosting).
   מעתיקים את האובייקט `firebaseConfig` ל-`config.js`:
   ```js
   firebase: { apiKey: "...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", storageBucket: "...", messagingSenderId: "...", appId: "..." },
   ```
   הערכים האלה לא סודיים: הם נועדו להיות בדפדפן, וכללי האבטחה הם מה שמגן על הנתונים.
7. commit ו-push. בתחתית מסך הכניסה כתוב "מחובר לשרת" כשזה עובד.

החבילה החינמית של Firebase (Spark) מספיקה לכמה מאות תלמידים פעילים.

## 3. Google AdSense

- מזהה המפרסם `ca-pub-8028256336722063` כבר מוגדר ב-`config.js`, והוא אותו מזהה שמשמש ב-gadinassi.github.io.
- `ads.txt` צריך להיות בשורש הדומיין, והוא כבר קיים ב-`https://gadinassi.github.io/ads.txt`. האתר החדש נמצא תחת אותו דומיין, ולכן לא צריך עוד אחד.
- **Auto ads** רצות אוטומטית אם הן מופעלות לאתר ב-AdSense (Ads → By site).
- אפשר להוסיף יחידת מודעה קבועה בתחתית העמוד: AdSense → Ads → By ad unit → Display ad. מעתיקים את ה-`data-ad-slot` ל-`adsenseSlot` ב-`config.js`.
  היחידה הזו לא מוצגת בזמן משחק, ולא נמצאת ליד כפתורי התשובות.
- **האתר מיועד לילדים.** הקוד כבר מבקש פרסומות לא מותאמות אישית (`requestNonPersonalizedAds`).
  צריך גם לבדוק בהגדרות AdSense (Privacy & messaging) שהאתר מסומן כמיועד לילדים, לפי מדיניות Google ו-COPPA.

## 4. חשוב לדעת

- **סיסמה שנשכחה:** אין שחזור במייל. ב-Firebase → Authentication → Users אפשר למחוק את המשתמש, ואז התלמיד פותח משתמש חדש.
- **מחיקת חשבון:** כל תלמיד יכול למחוק את החשבון שלו בתחתית העמוד אחרי הכניסה.
- **ליגה:** תלמיד פותח ליגה ומקבל קוד של 6 תווים, ושאר הכיתה מצטרפת עם הקוד. מי שפתח את הליגה יכול להסיר ממנה משתתפים.
  משחק נגד חבר משתמש בדירוגי הקבוצה שלו. הנקודות בטבלה הן ניצחון 3 ותיקו 1.
- **נתונים:** כל תלמיד כותב רק את הנתונים שלו, ולכן תלמיד שיודע לשנות קוד בדפדפן יכול לנפח לעצמו נקודות. זה מקובל במשחק לימודי, אבל זה לא תחרות מאובטחת.
- **בדיקה מקומית:** בתיקייה הזו מריצים `python -m http.server 8000` ונכנסים ל-http://localhost:8000. פתיחת הקובץ ישירות לא עובדת.

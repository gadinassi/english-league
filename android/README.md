# ליגת האנגלית לאנדרואיד

האתר בתוך WebView במסך מלא, עם הקראה דרך מנוע הדיבור של אנדרואיד ושיתוף דרך תפריט השיתוף של הטלפון. באפליקציה אין פרסומות.

**בנייה** (כלי Android SDK בלבד, בלי Gradle):

```
bash android/build.sh <versionCode> <versionName>
cp android/build/english-league.apk app/
```

מפתח החתימה **לא** נמצא ב-Git. הוא שמור ב-`C:\WalkRun\english-league-android\keystore` (אפשר להחליף מיקום עם `KEYSTORE_DIR`).
בלי אותו מפתח בדיוק אי אפשר לפרסם עדכון לאפליקציה שכבר מותקנת אצל משתמשים, אז כדאי לגבות אותו.

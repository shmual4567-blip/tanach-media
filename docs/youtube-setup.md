# חיבור הערוץ להעלאה אוטומטית — הגדרה חד-פעמית (בערך 20 דקות)

את כל השלבים כאן עושה רק בעל הערוץ. Claude לא רואה סיסמאות ולא מפתחות.
הכי נוח לעשות את זה **מהמחשב**.

## 1. ערוץ ואימות טלפון
1. פותחים את הערוץ החדש: youtube.com/account ← "הוספה או ניהול של ערוצים" ← "יצירת ערוץ".
2. נכנסים ל-**youtube.com/verify** כשאתה מחובר לערוץ החדש, ומאמתים עם מספר טלפון. זה מה שמאפשר להעלות תמונה ממוזערת וסרטונים ארוכים.

## 2. פרויקט ב-Google Cloud (חינם)
1. נכנסים ל-**console.cloud.google.com** עם אותו חשבון גוגל.
2. למעלה: "Select a project" ← **New project**. שם: `parasha-channel` ← **Create**.
3. בשורת החיפוש למעלה כותבים **YouTube Data API v3** ← לוחצים עליו ← **Enable**.
4. ⚠️ **אם מבקשים ממך כרטיס אשראי או "billing": עוצרים וכותבים לי.** זה לא אמור לקרות.

## 3. מסך ההסכמה (OAuth)
1. בחיפוש למעלה: **Google Auth Platform** (או "OAuth consent screen") ← **Get started**.
2. App name: `Parasha Uploader`. User support email: המייל שלך. ← Next.
3. Audience: **External** ← Next. Contact email: המייל שלך ← Next ← מסמנים הסכמה ← **Create**.
4. בתפריט משמאל: **Audience** ← **Publish app** ← Confirm. (המצב צריך להיות **In production**. בלי זה ההרשאה פגה אחרי 7 ימים.)

## 4. יצירת "לקוח"
1. בתפריט משמאל: **Clients** ← **Create client**.
2. Application type: **Web application**. Name: `uploader`.
3. תחת **Authorized redirect URIs** ← Add URI ← מדביקים בדיוק:
   `https://developers.google.com/oauthplayground`
4. **Create**. מופיעים **Client ID** ו-**Client secret**. משאירים את החלון פתוח. **לא שולחים לי אותם.**

## 5. קבלת "מפתח רענון" (Refresh token)
1. בלשונית חדשה: **developers.google.com/oauthplayground**
2. למעלה מימין, גלגל השיניים ⚙️ ← מסמנים **Use your own OAuth credentials** ← מדביקים את ה-Client ID וה-Client secret ← Close.
3. משמאל, בתיבה "Input your own scopes", מדביקים את השורה הזו בשלמותה:
   `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.force-ssl https://www.googleapis.com/auth/youtube.readonly`
4. **Authorize APIs**.
5. ⚠️ **בוחרים את הערוץ החדש, "tanach forall"** (לא את הערוץ הקודם שלך). הוא מופיע ברשימה כחשבון נפרד, עם השם של הערוץ.
6. אם מופיע "Google hasn't verified this app": **Advanced** ← **Go to Parasha Uploader** ← מאשרים הכול (Continue / Allow).
7. חוזרים ל-Playground ← **Exchange authorization code for tokens**.
8. מעתיקים את מה שכתוב ב-**Refresh token**.

## 6. שמירת שלושת הסודות ב-GitHub
1. נכנסים ל-**github.com/shmual4567-blip/parasha-chanel/settings/secrets/actions**
2. **New repository secret**, שלוש פעמים:
   - Name: `YT_CLIENT_ID` ← Secret: ה-Client ID
   - Name: `YT_CLIENT_SECRET` ← Secret: ה-Client secret
   - Name: `YT_REFRESH_TOKEN` ← Secret: ה-Refresh token
3. **המתג הראשי:** github.com/shmual4567-blip/parasha-chanel/settings/variables/actions ← **New repository variable**:
   - Name: `PUBLISH_MODE` ← Value: `live`
   (רק אתה משנה את המתג הזה. `off` עוצר הכול מיד.)

## 7. זהו
כותבים לי "סיימתי". אני מריץ בדיקה שלא מעלה כלום, רק בודקת שהחיבור מגיע לערוץ הנכון.
מכאן הכול אוטומטי: כל סרטון שאישרת עולה כ"פרטי" יום-יומיים מראש, ויוטיוב מפרסם אותו בעצמו בשעה שנקבעה.
שום דבר לא עולה ולא מתפרסם בשבת ובחג.

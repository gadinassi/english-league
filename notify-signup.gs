/* Emails the owner whenever someone signs up to "ליגת האנגלית".
   Setup: script.google.com > New project > paste this > Deploy > New deployment > type "Web app"
   > Execute as: Me, Who has access: Anyone > Deploy > copy the URL into config.js as signupNotifyUrl. */
const TO = 'gnassi@gmail.com';
const MAX_PER_DAY = 40; // protects your inbox if someone abuses the public URL

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const props = PropertiesService.getScriptProperties();
    const day = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
    let n = props.getProperty('day') === day ? Number(props.getProperty('n') || 0) : 0;
    if (n >= MAX_PER_DAY) return ContentService.createTextOutput('limit');
    props.setProperty('day', day); props.setProperty('n', String(n + 1));
    const clean = s => String(s || '').replace(/[\r\n]+/g, ' ').slice(0, 40);
    MailApp.sendEmail(TO, 'משתמש חדש בליגת האנגלית: ' + clean(d.name),
      'שם משתמש: ' + clean(d.name) + '\nקבוצה: ' + clean(d.team) + '\nכיתה: ' + clean(d.grade) +
      '\nזמן: ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy HH:mm'));
  } catch (err) {}
  return ContentService.createTextOutput('ok');
}

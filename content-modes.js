"use strict";
/* ============ CONTENT FOR EXTRA PRACTICE MODES ============
   SENTENCES[band]  : "English sentence|Hebrew translation|difficulty"  (sentence builder)
   OPPOSITES[band]  : "word|opposite|difficulty"
   CATEGORIES[band] : {he:'category name', w:[words...]}  (odd one out)
   Bands: 0 = grades 4-5, 1 = grades 6-7, 2 = grades 8-9 */
const parseRows=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));

const SENTENCES=[
`I have a red ball.|יש לי כדור אדום.|1
The cat is small.|החתול קטן.|1
My mother is happy.|אמא שלי שמחה.|1
I like apples.|אני אוהב תפוחים.|1
The dog can run.|הכלב יכול לרוץ.|1
This is my book.|זה הספר שלי.|1
We go to school.|אנחנו הולכים לבית הספר.|2
She has a blue pen.|יש לה עט כחול.|2
The sun is hot today.|השמש חמה היום.|2
My brother plays football.|אחי משחק כדורגל.|2
I drink milk in the morning.|אני שותה חלב בבוקר.|2
The bird is in the tree.|הציפור בעץ.|2
My grandmother lives in a big house.|סבתא שלי גרה בבית גדול.|3
We eat breakfast in the kitchen.|אנחנו אוכלים ארוחת בוקר במטבח.|3
The elephant is bigger than the rabbit.|הפיל גדול יותר מהארנב.|3
In winter it is cold and rainy.|בחורף קר וגשום.|3`,
`I am reading a book now.|אני קורא ספר עכשיו.|1
They swim in the sea.|הם שוחים בים.|1
It is very cold today.|קר מאוד היום.|1
Where is the shop?|איפה החנות?|1
Can you help me, please?|אתה יכול לעזור לי, בבקשה?|1
Yesterday we played in the park.|אתמול שיחקנו בפארק.|2
She doesn't like coffee.|היא לא אוהבת קפה.|2
We are going to visit our friends.|אנחנו הולכים לבקר את החברים שלנו.|2
My father works in the city.|אבא שלי עובד בעיר.|2
How many books do you have?|כמה ספרים יש לך?|2
I have never been to London.|מעולם לא הייתי בלונדון.|3
If it rains, we will stay at home.|אם ירד גשם, נישאר בבית.|3
The movie was more interesting than the book.|הסרט היה מעניין יותר מהספר.|3
He was sleeping when I called him.|הוא ישן כשהתקשרתי אליו.|3
You should wear a coat in winter.|כדאי ללבוש מעיל בחורף.|3`,
`I usually walk to school.|בדרך כלל אני הולך ברגל לבית הספר.|1
We should protect the environment.|אנחנו צריכים להגן על הסביבה.|1
Scientists discovered a new planet.|מדענים גילו כוכב לכת חדש.|1
Do you know where the station is?|אתה יודע איפה התחנה?|1
She has already finished her homework.|היא כבר סיימה את שיעורי הבית שלה.|2
The book was written by a famous author.|הספר נכתב על ידי סופר מפורסם.|2
Although it was raining, we went out.|למרות שירד גשם, יצאנו.|2
The teacher asked us to be quiet.|המורה ביקש מאיתנו לשקוט.|2
She told me that she was tired.|היא אמרה לי שהיא עייפה.|2
Technology changes the way we live.|הטכנולוגיה משנה את הדרך שבה אנחנו חיים.|2
He has been learning English for three years.|הוא לומד אנגלית כבר שלוש שנים.|3
If I had more time, I would travel the world.|אם היה לי יותר זמן, הייתי מטייל בעולם.|3
By the time we arrived, the game had started.|עד שהגענו, המשחק כבר התחיל.|3
I wish I could speak three languages.|הלוואי שיכולתי לדבר שלוש שפות.|3
What would you do if you were me?|מה היית עושה במקומי?|3`
].map(b=>parseRows(b).map(([en,he,d])=>({en,he,d:+d})));

const OPPOSITES=[
`big|small|1
hot|cold|1
happy|sad|1
up|down|1
day|night|1
old|young|1
fast|slow|1
black|white|1
boy|girl|1
yes|no|1
good|bad|1
full|empty|2
open|closed|2
wet|dry|2
first|last|2
clean|dirty|2
early|late|2
right|wrong|2
win|lose|2
come|go|2
push|pull|3
buy|sell|3
remember|forget|3
cheap|expensive|3
always|never|3
question|answer|3`,
`easy|difficult|1
strong|weak|1
rich|poor|1
loud|quiet|1
love|hate|1
inside|outside|1
true|false|1
top|bottom|2
many|few|2
laugh|cry|2
safe|dangerous|2
arrive|leave|2
begin|finish|2
friend|enemy|2
polite|rude|3
borrow|lend|3
accept|refuse|3
sick|healthy|3
noisy|silent|3`,
`increase|decrease|1
ancient|modern|1
success|failure|1
victory|defeat|1
maximum|minimum|1
import|export|2
include|exclude|2
majority|minority|2
visible|invisible|2
honest|dishonest|2
attack|defend|2
rural|urban|2
permanent|temporary|3
generous|selfish|3
optimist|pessimist|3
approve|reject|3
superior|inferior|3
frequent|rare|3
voluntary|compulsory|3`
].map(b=>parseRows(b).map(([a,o,d])=>({a,o,d:+d})));

const CATEGORIES=[
 [{he:'בעלי חיים',w:['cat','dog','horse','fish','bird','rabbit','elephant','cow']},
  {he:'צבעים',w:['red','blue','green','yellow','black','white','purple','pink']},
  {he:'אוכל',w:['apple','bread','egg','milk','cheese','banana','cake','rice']},
  {he:'משפחה',w:['mother','father','sister','brother','grandmother','baby','uncle','aunt']},
  {he:'חלקי גוף',w:['head','leg','hand','eye','nose','ear','arm','foot']},
  {he:'בית ספר',w:['book','pen','pencil','notebook','teacher','bag','ruler','desk']},
  {he:'מספרים',w:['one','two','three','four','five','six','ten','twenty']}],
 [{he:'מזג אוויר',w:['rain','snow','wind','sun','cloud','storm','fog']},
  {he:'מקצועות',w:['doctor','teacher','pilot','farmer','nurse','driver','cook']},
  {he:'ספורט',w:['football','tennis','basketball','swimming','running','volleyball']},
  {he:'מקומות בעיר',w:['shop','bank','hospital','library','park','station','museum']},
  {he:'בגדים',w:['shirt','shoes','coat','hat','dress','skirt','socks']},
  {he:'כלי תחבורה',w:['bus','train','car','plane','bicycle','boat','taxi']},
  {he:'ימי השבוע',w:['Monday','Tuesday','Wednesday','Friday','Saturday','Sunday']}],
 [{he:'רגשות',w:['proud','angry','nervous','jealous','grateful','anxious','excited']},
  {he:'מדע',w:['experiment','laboratory','theory','research','molecule','energy']},
  {he:'שלטון ובחירות',w:['election','vote','parliament','minister','law','citizen']},
  {he:'טכנולוגיה',w:['computer','software','internet','robot','keyboard','website']},
  {he:'מוזיקה',w:['guitar','piano','violin','drums','concert','melody']},
  {he:'מקצועות',w:['engineer','lawyer','architect','journalist','surgeon','accountant']}]
];

[SENTENCES,OPPOSITES,CATEGORIES].forEach(A=>{while(A.length<5)A.push([])});

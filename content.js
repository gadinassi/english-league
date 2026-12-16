"use strict";
/* ============ CONTENT ============ */
const GRADES={1:'א',2:'ב',3:'ג',4:'ד',5:'ה',6:'ו',7:'ז',8:'ח',9:'ט',10:'י',11:'יא',12:'יב'};
const GRADE_LIST=[1,2,3,4,5,6,7,8,9,10,11,12];
// bands 0-2 are the original ones (grades 4-9). Band 3 = grades 1-3 and band 4 = grades 10-12 were added later, so the old numbers stay valid.
const bandOf=g=>g<=3?3:g<=5?0:g<=7?1:g<=9?2:4;
const BAND_ORDER=[3,0,1,2,4];
const BAND_NAMES=['רמת מתחילים','רמת ממשיכים','רמת מתקדמים','רמת ראשונים (א׳–ג׳)','רמת בוגרים (י׳–י״ב)'];
const VOCAB_RAW=[
`cat|חתול|1
dog|כלב|1
red|אדום|1
blue|כחול|1
green|ירוק|1
mother|אמא|1
father|אבא|1
sister|אחות|1
brother|אח|1
book|ספר|1
pen|עט|1
apple|תפוח|1
milk|חלב|1
water|מים|1
sun|שמש|1
house|בית|1
ball|כדור|1
girl|ילדה|1
boy|ילד|1
big|גדול|1
small|קטן|1
happy|שמח|1
sad|עצוב|1
fish|דג|1
bird|ציפור|1
teacher|מורה|2
chair|כיסא|2
table|שולחן|2
window|חלון|2
door|דלת|2
bread|לחם|2
egg|ביצה|2
orange|תפוז|2
yellow|צהוב|2
black|שחור|2
white|לבן|2
horse|סוס|2
head|ראש|2
leg|רגל|2
friend|חבר|2
garden|גינה|2
car|מכונית|2
kitchen|מטבח|3
bedroom|חדר שינה|3
grandmother|סבתא|3
grandfather|סבא|3
elephant|פיל|3
rabbit|ארנב|3
breakfast|ארוחת בוקר|3
dinner|ארוחת ערב|3
birthday|יום הולדת|3
pencil|עיפרון|3
notebook|מחברת|3
morning|בוקר|3
summer|קיץ|3
winter|חורף|3
purple|סגול|3
hungry|רעב|3
tired|עייף|3`,
`run|לרוץ|1
swim|לשחות|1
read|לקרוא|1
write|לכתוב|1
eat|לאכול|1
drink|לשתות|1
sleep|לישון|1
play|לשחק|1
rain|גשם|1
snow|שלג|1
cold|קר|1
hot|חם|1
city|עיר|1
shop|חנות|1
sea|ים|1
beach|חוף ים|1
fast|מהיר|1
slow|איטי|1
music|מוזיקה|1
weather|מזג אוויר|2
hospital|בית חולים|2
library|ספרייה|2
cloudy|מעונן|2
island|אי|2
mountain|הר|2
river|נהר|2
angry|כועס|2
afraid|מפחד|2
bored|משועמם|2
excited|נרגש|2
travel|לטייל|2
buy|לקנות|2
sell|למכור|2
learn|ללמוד|2
forget|לשכוח|2
remember|לזכור|2
question|שאלה|2
always|תמיד|2
never|אף פעם|2
dangerous|מסוכן|3
delicious|טעים מאוד|3
expensive|יקר|3
cheap|זול|3
neighbour|שכן|3
healthy|בריא|3
journey|מסע|3
invite|להזמין|3
borrow|לשאול (חפץ)|3
explain|להסביר|3
believe|להאמין|3
decide|להחליט|3
quiet|שקט|3
noisy|רועש|3
careful|זהיר|3
already|כבר|3
yesterday|אתמול|3
tomorrow|מחר|3
between|בין|3`,
`environment|סביבה|1
pollution|זיהום|1
energy|אנרגיה|1
future|עתיד|1
success|הצלחה|1
experience|ניסיון|1
improve|לשפר|1
protect|להגן|1
develop|לפתח|1
community|קהילה|1
opinion|דעה|1
choice|בחירה|1
research|מחקר|1
solution|פתרון|1
problem|בעיה|1
science|מדע|1
invent|להמציא|1
describe|לתאר|1
compare|להשוות|1
advantage|יתרון|2
disadvantage|חיסרון|2
responsibility|אחריות|2
achieve|להשיג|2
encourage|לעודד|2
prevent|למנוע|2
recognize|לזהות|2
require|לדרוש|2
consider|לשקול|2
behaviour|התנהגות|2
government|ממשלה|2
equipment|ציוד|2
knowledge|ידע|2
influence|השפעה|2
reduce|להפחית|2
available|זמין|2
necessary|הכרחי|2
possible|אפשרי|2
ancient|עתיק|2
significant|משמעותי|3
consequence|השלכה|3
approximately|בערך|3
evidence|ראיה|3
determine|לקבוע|3
contribute|לתרום|3
maintain|לשמור על|3
obvious|ברור מאליו|3
reliable|אמין|3
sufficient|מספיק|3
previous|קודם|3
despite|למרות|3
whereas|בעוד ש...|3
therefore|לכן|3
although|אף על פי ש...|3
give up|לוותר|3
find out|לגלות|3
carry on|להמשיך|3
take care of|לטפל ב...|3`];
const VOCAB=VOCAB_RAW.map(b=>b.trim().split('\n').map(l=>{const[en,he,d]=l.split('|');return{en,he,d:+d}}));

const GRAMMAR=[
[{s:'I ___ a student.',o:['am','is','are'],a:0,d:1,h:'עם I משתמשים ב-am.'},
{s:'She ___ a cat.',o:['have','has','having'],a:1,d:1,h:'עם he / she / it משתמשים ב-has.'},
{s:'They ___ my friends.',o:['is','am','are'],a:2,d:1,h:'עם they / we / you משתמשים ב-are.'},
{s:'I have two ___.',o:['dog','dogs','doges'],a:1,d:1,h:'ברבים מוסיפים s בסוף המילה.'},
{s:'___ is your name?',o:['What','Who','Where'],a:0,d:1,h:'What = מה. שואלים מה השם.'},
{s:'This is ___ apple.',o:['a','an','the'],a:1,d:2,h:'לפני מילה שמתחילה בתנועה (a, e, i, o, u) כותבים an.'},
{s:'He ___ football every day.',o:['play','plays','playing'],a:1,d:2,h:'בהווה פשוט עם he / she / it מוסיפים s לפועל.'},
{s:'The book is ___ the table.',o:['on','at','of'],a:0,d:2,h:'on = על (משטח).'},
{s:'There ___ three boys in the class.',o:['is','are','am'],a:1,d:2,h:'There are לרבים, There is ליחיד.'},
{s:'Look! The baby ___ sleeping.',o:['is','are','am'],a:0,d:2,h:'The baby = it, ולכן is.'},
{s:'We ___ like pizza.',o:["doesn't","don't","isn't"],a:1,d:3,h:"בשלילה עם we / I / you / they משתמשים ב-don't."},
{s:'___ she like music?',o:['Do','Does','Is'],a:1,d:3,h:'שאלה עם he / she / it מתחילה ב-Does.'},
{s:'My birthday is ___ May.',o:['on','in','at'],a:1,d:3,h:'עם חודשים משתמשים ב-in.'},
{s:'I can ___ fast.',o:['run','runs','running'],a:0,d:3,h:'אחרי can בא הפועל בצורת הבסיס.'}],
[{s:'Yesterday I ___ to the park.',o:['go','went','gone'],a:1,d:1,h:'Yesterday = עבר. העבר של go הוא went.'},
{s:'She is ___ than her brother.',o:['tall','taller','tallest'],a:1,d:1,h:'השוואה בין שניים: מוסיפים er + than.'},
{s:'I ___ visit my grandma tomorrow.',o:['will','did','was'],a:0,d:1,h:'Tomorrow = עתיד, ולכן will.'},
{s:'They ___ playing football now.',o:['is','are','was'],a:1,d:1,h:'They + are + פועל עם ing (הווה מתמשך).'},
{s:'Look! It ___ .',o:['rains','is raining','rained'],a:1,d:1,h:'Look! = קורה עכשיו, ולכן הווה מתמשך.'},
{s:'Did you ___ the film?',o:['see','saw','seen'],a:0,d:2,h:'אחרי did הפועל חוזר לצורת הבסיס.'},
{s:'This is the ___ day of my life!',o:['good','better','best'],a:2,d:2,h:'the + best = הכי טוב (דרגה עליונה).'},
{s:"There isn't ___ milk in the fridge.",o:['some','any','many'],a:1,d:2,h:'בשלילה ובשאלה משתמשים ב-any.'},
{s:'How ___ apples do you want?',o:['much','many','more'],a:1,d:2,h:'דברים שאפשר לספור (apples) – many.'},
{s:"You ___ wear a helmet. It's the law.",o:['must','can','may'],a:0,d:2,h:'must = חובה.'},
{s:'We ___ TV when the phone rang.',o:['watched','were watching','watch'],a:1,d:3,h:'פעולה שנמשכה בעבר כשמשהו אחר קרה: was / were + ing.'},
{s:'He ___ his homework yet.',o:["didn't finish","hasn't finished","doesn't finish"],a:1,d:3,h:'yet בא עם Present Perfect.'},
{s:"I'm good ___ drawing.",o:['in','at','on'],a:1,d:3,h:'good at = טוב ב...'},
{s:'She ___ in Haifa since 2020.',o:['lives','has lived','lived'],a:1,d:3,h:'since + נקודת זמן → Present Perfect.'}],
[{s:'If it rains, we ___ at home.',o:['stay','will stay','would stay'],a:1,d:1,h:'תנאי ראשון: If + הווה, will + פועל.'},
{s:'I have lived here ___ ten years.',o:['since','for','ago'],a:1,d:1,h:'for + משך זמן, since + נקודת זמן.'},
{s:'This is the boy ___ won the prize.',o:['which','who','where'],a:1,d:1,h:'who מתייחס לאנשים.'},
{s:'If I ___ rich, I would travel the world.',o:['am','were','will be'],a:1,d:2,h:'תנאי שני (דמיוני): If + were, would + פועל.'},
{s:'The letter ___ yesterday.',o:['was sent','sent','is sending'],a:0,d:2,h:'סביל בעבר: was / were + V3.'},
{s:'You ___ have told me! I would have helped.',o:['should','must','can'],a:0,d:2,h:'should have + V3 = היית צריך (ולא עשית).'},
{s:'English ___ in many countries.',o:['speaks','is spoken','spoke'],a:1,d:2,h:'השפה לא מדברת – מדברים אותה: סביל.'},
{s:'I wish I ___ play the guitar.',o:['can','could','will'],a:1,d:2,h:'אחרי I wish עוברים צעד אחד אחורה: can → could.'},
{s:'He had already left when we ___.',o:['arrived','had arrived','arrive'],a:0,d:2,h:'Past Perfect לפעולה הראשונה, Past Simple לשנייה.'},
{s:'She asked me where I ___.',o:['live','lived','living'],a:1,d:3,h:'בדיבור עקיף הזמן זז אחורה: live → lived.'},
{s:'He is used to ___ early.',o:['wake up','waking up','woke up'],a:1,d:3,h:'be used to + ing = רגיל ל...'},
{s:'By next year, I ___ my studies.',o:['will finish','will have finished','finished'],a:1,d:3,h:'By + זמן בעתיד → Future Perfect.'},
{s:'Neither Tom ___ Dana came to the party.',o:['or','nor','and'],a:1,d:3,h:'neither ... nor = לא ... וגם לא.'},
{s:"I'm looking forward to ___ you.",o:['see','seeing','saw'],a:1,d:3,h:'look forward to + ing.'}]];

const READING=[[],
[{t:"Tom's Dog",p:'Tom has a dog called Max. Max is brown and very friendly. Every morning, Tom walks Max in the park before school. Max loves to run after the ball. On Saturdays, they go to the beach together.',
q:[{q:'When does Tom walk Max?',o:['In the evening','Every morning before school','Only on Saturdays'],a:1,d:1},
{q:'Where do they go on Saturdays?',o:['To the park','To the beach','To school'],a:1,d:1}]},
{t:"Dana's Trip",p:"Last summer, Dana travelled to London with her family. They visited a big museum and saw old dinosaur bones. It rained almost every day, but Dana didn't mind. Her favourite part was a boat trip on the river Thames.",
q:[{q:'What was the weather like?',o:['Sunny and hot','It rained a lot','It snowed'],a:1,d:2},
{q:'What did Dana like most?',o:['The museum','The boat trip','The rain'],a:1,d:2}]},
{t:'The School Team',p:'Noa is the captain of the school football team. The team practises twice a week, on Mondays and Thursdays. Last week they won their first game 3-1. Noa scored two goals, and her friend Yael scored the third.',
q:[{q:'How many goals did Noa score?',o:['One','Two','Three'],a:1,d:2},
{q:'How often does the team practise?',o:['Every day','Twice a week','Once a month'],a:1,d:3},
{q:'Who scored the third goal?',o:['Noa','Yael','The other team'],a:1,d:3}]}],
[{t:'Plastic in the Ocean',p:'Every year, millions of tonnes of plastic end up in the ocean. Sea animals often mistake plastic bags for food, which can make them sick. Some countries have banned single-use plastic bags, and many people now carry reusable bags instead. Scientists say that reducing plastic use is one of the simplest ways to protect marine life.',
q:[{q:'Why is plastic dangerous for sea animals?',o:['They think it is food','It makes the water cold','It is too heavy'],a:0,d:1},
{q:'According to scientists, what is a simple way to protect marine life?',o:['Building more ships','Using less plastic','Catching more fish'],a:1,d:2}]},
{t:'The First Smartphones',p:'Although mobile phones existed earlier, the first smartphones appeared in the 1990s. They were heavy, expensive and had small screens. Today, smartphones are used for almost everything, from paying in shops to learning languages. However, some experts warn that spending too much time on screens can affect sleep and concentration.',
q:[{q:'What were the first smartphones like?',o:['Light and cheap','Heavy and expensive','Free and fast'],a:1,d:2},
{q:'What do some experts warn about?',o:['Phones are too cheap','Too much screen time can affect sleep','Shops do not accept phones'],a:1,d:3}]},
{t:'A Young Inventor',p:'When Maya was fourteen, she noticed that her grandfather often forgot to take his medicine. She decided to build a small device that beeps and lights up when it is time for the next pill. Her invention won first prize at a national science fair, and a company is now considering producing it.',
q:[{q:'What problem did Maya want to solve?',o:['Her grandfather forgot his medicine','Her phone was broken','The school had no lights'],a:0,d:2},
{q:'What is the company doing now?',o:['Selling it in shops','Considering producing it','Closing down'],a:1,d:3},
{q:"The word 'device' means:",o:['מכשיר','מחלה','פרס'],a:0,d:3}]}]];


// bands 3 (grades 1-3) and 4 (grades 10-12) start empty and are filled by content-grades.js
[VOCAB,GRAMMAR,READING].forEach(A=>{while(A.length<5)A.push([])});

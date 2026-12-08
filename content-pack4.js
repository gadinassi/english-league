"use strict";
/* Fourth content pack (Dec 2026). Loaded after content-more.js and merged the same way:
   anything that would make a question ambiguous is skipped (a word already in the band,
   a Hebrew meaning already used, an opposite pair sharing a word, category words that
   already belong to another category). Also adds six topic lessons (two per level). */
(function(){
const P4_VOCAB=[
`tiger|נמר|1
bear|דוב|1
wolf|זאב|1
fox|שועל|1
owl|ינשוף|1
shark|כריש|1
whale|לווייתן|1
snake|נחש|1
spider|עכביש|1
bee|דבורה|1
ant|נמלה|1
finger|אצבע|1
tooth|שן|1
knee|ברך|1
carrot|גזר|1
cookie|עוגייה|1
chocolate|שוקולד|1
spoon|כפית|1
fork|מזלג|1
plate|צלחת|1
sofa|ספה|1
lamp|מנורה|1
ship|ספינה|1
truck|משאית|1
kite|עפיפון|1
doll|בובה|1
drum|תוף|1
robot|רובוט|1
pillow|כרית|2
towel|מגבת|2
soap|סבון|2
mirror|מראה|2
stairs|מדרגות|2
bottle|בקבוק|2
basket|סל|2
button|כפתור|2
wheel|גלגל|2
wing|כנף|2
tail|זנב|2
nest|קן|2
shell|צדף|2
leaf|עלה|2
grass|דשא|2
rainbow|קשת בענן|2
kick|לבעוט|2
clap|למחוא כפיים|2
smile|לחייך|2
pull|למשוך|2
hide|להתחבא|2
round|עגול|2
sour|חמוץ|2
salty|מלוח|2
bright|בהיר|2
dark|חשוך|2
crocodile|תנין|3
kangaroo|קנגורו|3
octopus|תמנון|3
dolphin|דולפין|3
parrot|תוכי|3
firefighter|כבאי|3
astronaut|אסטרונאוט|3
magician|קוסם|3
dragon|דרקון|3
skateboard|סקייטבורד|3
scissors|מספריים|3
backpack|תרמיל|3
puzzle|פאזל|3
envelope|מעטפה|3
whistle|לשרוק|3
sneeze|להתעטש|3
yawn|לפהק|3
decorate|לקשט|3
sleepy|ישנוני|3
tiny|זעיר|3
huge|ענק|3
wonderful|נפלא|3
terrible|נורא|3`,
`concert|הופעה|1
festival|פסטיבל|1
orchestra|תזמורת|1
instrument|כלי נגינה|1
violin|כינור|1
piano|פסנתר|1
stage|במה|1
uniform|מדים|1
menu|תפריט|1
waiter|מלצר|1
ingredient|מרכיב|1
oven|תנור|1
fridge|מקרר|1
vegetable|ירק|1
dessert|קינוח|1
bake|לאפות|1
boil|להרתיח|1
fry|לטגן|1
temperature|טמפרטורה|1
scientist|מדען|2
inventor|ממציא|2
explorer|חוקר ארצות|2
journalist|עיתונאי|2
architect|אדריכל|2
mechanic|מכונאי|2
lawyer|עורך דין|2
disappointed|מאוכזב|2
embarrassed|נבוך|2
jealous|מקנא|2
grateful|אסיר תודה|2
confused|מבולבל|2
surprised|מופתע|2
worried|מודאג|2
helpful|עוזר, מועיל|2
patient|סבלני|2
ordinary|רגיל|2
silent|שותק|2
whisper|ללחוש|2
screen|מסך|3
keyboard|מקלדת|3
password|סיסמה|3
website|אתר אינטרנט|3
download|להוריד (קובץ)|3
charger|מטען|3
device|מכשיר|3
audience|קהל|3
character|דמות|3
license|רישיון|3
disappear|להיעלם|3
recommend|להמליץ|3
realise|להבין, להיווכח|3
upset|נסער|3`,
`democracy|דמוקרטיה|1
parliament|פרלמנט|1
constitution|חוקה|1
poverty|עוני|1
inequality|אי שוויון|1
immigration|הגירה|1
unemployment|אבטלה|1
inflation|אינפלציה|1
investment|השקעה|1
agriculture|חקלאות|1
infrastructure|תשתית|1
legislation|חקיקה|1
phenomenon|תופעה|2
hypothesis|השערה|2
analysis|ניתוח|2
conclusion|מסקנה|2
perspective|נקודת מבט|2
strategy|אסטרטגיה|2
priority|עדיפות|2
objective|יעד|2
criticism|ביקורת|2
consensus|הסכמה כללית|2
dilemma|דילמה|2
compromise|פשרה|2
prejudice|דעה קדומה|2
stereotype|סטריאוטיפ|2
appreciate|להעריך, להוקיר|2
interpret|לפרש|2
abundant|שופע|3
fragile|שביר|3
vulnerable|פגיע|3
transparent|שקוף|3
deliberate|מכוון, מתוכנן|3
spontaneous|ספונטני|3
profound|עמוק (רעיון)|3
subtle|עדין, דק|3
ambitious|שאפתן|3
resilient|חסין, מתאושש|3
obsolete|מיושן|3
unprecedented|חסר תקדים|3
undermine|לערער|3
enhance|לשפר, להגביר|3
implement|ליישם|3
eliminate|לחסל, להסיר|3
justify|להצדיק|3
anticipate|לצפות מראש|3
comprehend|להבין לעומק|3
compensate|לפצות|3`];

const P4_GRAMMAR=[
 [{s:'I ___ a brother and a sister.',o:['have','has','am'],a:0,d:1,h:'עם I אומרים have.'},
  {s:'The cat ___ on the sofa.',o:['is','are','am'],a:0,d:1,h:'cat = אחד, לכן is.'},
  {s:'We ___ happy today.',o:['are','is','am'],a:0,d:1,h:'עם we אומרים are.'},
  {s:'Look! ___ is my new bike.',o:['This','These','Those'],a:0,d:1,h:'דבר אחד קרוב: This.'},
  {s:'I can see two ___ in the tree.',o:['birds','bird','birdes'],a:0,d:1,h:'רבים: מוסיפים s.'},
  {s:'She ___ swim very well.',o:['can','cans','can to'],a:0,d:1,h:'אחרי she: can, בלי s ובלי to.'},
  {s:'He ___ football every day.',o:['plays','play','playing'],a:0,d:2,h:'הווה פשוט עם he: מוסיפים s.'},
  {s:'There ___ three apples on the table.',o:['are','is','am'],a:0,d:2,h:'רבים: There are.'},
  {s:'My birthday is ___ May.',o:['in','on','at'],a:0,d:2,h:'חודשים: in.'},
  {s:'The lesson starts ___ eight o\'clock.',o:['at','in','on'],a:0,d:2,h:'שעה מדויקת: at.'},
  {s:'___ is your name?',o:['What','Who','Where'],a:0,d:2,h:'שואלים על שם: What.'},
  {s:'They ___ like spinach.',o:['don\'t','doesn\'t','isn\'t'],a:0,d:2,h:'שלילה עם they: don\'t.'},
  {s:'___ she live in Haifa?',o:['Does','Do','Is'],a:0,d:3,h:'שאלה בהווה פשוט עם she: Does.'},
  {s:'I have got ___ umbrella.',o:['an','a','the'],a:0,d:3,h:'לפני תנועה (u): an.'},
  {s:'These shoes are ___. They are my sister\'s.',o:['hers','her','she'],a:0,d:3,h:'שלה, בלי שם עצם אחריו: hers.'},
  {s:'Please give the book to ___.',o:['me','I','my'],a:0,d:3,h:'אחרי to באה מילת מושא: me.'}],
 [{s:'Yesterday I ___ to the cinema.',o:['went','go','goed'],a:0,d:1,h:'go בעבר: went.'},
  {s:'She is ___ than her brother.',o:['taller','more tall','tallest'],a:0,d:1,h:'מילה קצרה: er.'},
  {s:'Right now they ___ dinner.',o:['are eating','eat','eats'],a:0,d:1,h:'עכשיו: הווה מתמשך.'},
  {s:'There isn\'t ___ milk in the fridge.',o:['any','some','many'],a:0,d:1,h:'בשלילה: any.'},
  {s:'How ___ apples do you want?',o:['many','much','more'],a:0,d:2,h:'דבר שאפשר לספור: many.'},
  {s:'I was ___ when the phone rang.',o:['sleeping','sleep','slept'],a:0,d:2,h:'עבר מתמשך: was + ing.'},
  {s:'This is the ___ day of my life!',o:['best','better','goodest'],a:0,d:2,h:'good -> better -> best.'},
  {s:'He ___ his homework last night.',o:['didn\'t do','didn\'t did','doesn\'t did'],a:0,d:2,h:'שלילה בעבר: didn\'t + פועל רגיל.'},
  {s:'We ___ visit Grandma next week.',o:['are going to','going to','are go to'],a:0,d:2,h:'תוכנית: are going to + פועל.'},
  {s:'She speaks English very ___.',o:['well','good','goodly'],a:0,d:2,h:'תואר הפועל של good הוא well.'},
  {s:'___ you finish the test yesterday?',o:['Did','Do','Were'],a:0,d:2,h:'שאלה בעבר פשוט: Did.'},
  {s:'You ___ run in the corridor. It\'s dangerous.',o:['mustn\'t','don\'t must','not must'],a:0,d:3,h:'איסור: mustn\'t.'},
  {s:'When I was five, I ___ ride a bike.',o:['could','can','could to'],a:0,d:3,h:'יכולת בעבר: could.'},
  {s:'Is this ___ pencil? No, it\'s Dan\'s.',o:['your','yours','you'],a:0,d:3,h:'לפני שם עצם: your.'},
  {s:'They were playing while I ___.',o:['was reading','read','am reading'],a:0,d:3,h:'שתי פעולות מתמשכות בעבר.'}],
 [{s:'I ___ never been to London.',o:['have','has','had'],a:0,d:1,h:'הווה מושלם עם I: have.'},
  {s:'If it rains, we ___ stay at home.',o:['will','would','are'],a:0,d:1,h:'תנאי 1: if + הווה, will.'},
  {s:'The letter ___ yesterday.',o:['was sent','sent','is sent'],a:0,d:1,h:'סביל בעבר: was + V3.'},
  {s:'She has lived here ___ 2019.',o:['since','for','from'],a:0,d:2,h:'נקודת זמן: since.'},
  {s:'By the time we arrived, the bus ___.',o:['had left','left','has left'],a:0,d:2,h:'פעולה שהסתיימה לפני פעולה אחרת בעבר: past perfect.'},
  {s:'He asked me where I ___.',o:['lived','live','do live'],a:0,d:2,h:'דיבור עקיף: הזמן זז אחורה.'},
  {s:'I wish I ___ play the piano.',o:['could','can','will'],a:0,d:2,h:'I wish + עבר: could.'},
  {s:'She is used to ___ early.',o:['getting up','get up','got up'],a:0,d:2,h:'be used to + ing.'},
  {s:'You ___ have told me! I would have helped.',o:['should','must','will'],a:0,d:3,h:'ביקורת על העבר: should have + V3.'},
  {s:'Not until the end ___ the truth.',o:['did I realise','I realised','I did realise'],a:0,d:3,h:'אחרי Not until בהתחלה יש היפוך: did I.'},
  {s:'If she had studied, she ___ the exam.',o:['would have passed','would pass','will pass'],a:0,d:3,h:'תנאי 3: would have + V3.'},
  {s:'He denied ___ the window.',o:['breaking','to break','break'],a:0,d:3,h:'אחרי deny בא ing.'},
  {s:'The project ___ by next Friday.',o:['will have been finished','will finish','has finished'],a:0,d:3,h:'סביל בעתיד המושלם.'},
  {s:'It\'s time we ___ home.',o:['went','go','will go'],a:0,d:3,h:'It\'s time + עבר.'}]];

const P4_READING=[
 [{t:'The Big Sandcastle',p:'Noa and her brother Ari went to the beach on Friday. They built a big sandcastle with four towers. Ari found shells and put them on the walls. Then a big wave came and broke one tower. Noa laughed and said, "Let\'s build it again!"',
   q:[{q:'When did they go to the beach?',o:['On Friday','On Monday','On Sunday'],a:0,d:1},
      {q:'How many towers did the castle have?',o:['Four','Two','Six'],a:0,d:1},
      {q:'What broke one tower?',o:['A wave','A dog','The wind'],a:0,d:2}]},
  {t:'My Pet Hamster',p:'I have a small hamster. His name is Pip. He is brown and white. Pip sleeps in the day and plays at night. He likes carrots and seeds. Every morning I clean his cage and give him fresh water.',
   q:[{q:'What colour is Pip?',o:['Brown and white','Black','Grey and pink'],a:0,d:1},
      {q:'When does Pip play?',o:['At night','In the morning','At lunch'],a:0,d:2},
      {q:'What does the writer do every morning?',o:['Cleans the cage','Takes Pip to school','Buys carrots'],a:0,d:2}]},
  {t:'Rainy Day',p:'It was raining, so Tom could not play outside. He was bored. His mum gave him paper and colours. Tom drew a big green dragon. When his dad came home, he put the picture on the fridge. Tom was very proud.',
   q:[{q:'Why couldn\'t Tom play outside?',o:['It was raining','He was sick','It was dark'],a:0,d:1},
      {q:'What did Tom draw?',o:['A dragon','A house','A car'],a:0,d:1},
      {q:'How did Tom feel at the end?',o:['Proud','Sad','Angry'],a:0,d:2}]}],
 [{t:'Floating in the Dead Sea',p:'Last week our class went on a trip to the Dead Sea. We left school at seven in the morning, and the bus ride took two hours. When we arrived, we floated in the salty water. It was impossible to sink! In the afternoon we visited a factory that makes skin cream from minerals. Everyone was tired but happy on the way home.',
   q:[{q:'How long was the bus ride?',o:['Two hours','Seven hours','One hour'],a:0,d:1},
      {q:'What was surprising about the water?',o:['You could not sink','It was very cold','It was sweet'],a:0,d:2},
      {q:'What does the factory make?',o:['Skin cream','Salt for cooking','Bottles'],a:0,d:2}]},
  {t:'A New Neighbour',p:'A new family moved into the flat next to ours. They came from France, and their son, Luc, is my age. At first Luc did not speak much Hebrew, so we talked in English. I showed him the park and the best place to buy falafel. Now we walk to school together every day, and he is teaching me some French words.',
   q:[{q:'Where did the family come from?',o:['France','England','Spain'],a:0,d:1},
      {q:'Why did they speak English at first?',o:['Luc did not speak much Hebrew','The teacher asked them','They were in England'],a:0,d:2},
      {q:'What is Luc teaching the writer?',o:['French words','How to cook','Football tricks'],a:0,d:2}]},
  {t:'The Phone on the Bench',p:'Maya left her phone on the bench in the park. When she got home, she noticed it was missing. She ran back, but the phone was gone. She felt terrible. The next day, a man called her mother. He had found the phone and seen "Mum" in the contacts. Maya thanked him and decided to put a cover with her name on it.',
   q:[{q:'Where did Maya leave her phone?',o:['On a bench in the park','On the bus','At school'],a:0,d:1},
      {q:'How did the man find Maya\'s family?',o:['He called "Mum" in the contacts','He went to the police','He asked in the park'],a:0,d:2},
      {q:'What did Maya decide to do?',o:['Put a cover with her name','Buy a new phone','Never go to the park'],a:0,d:3}]}],
 [{t:'Screen Time',p:'A recent survey found that teenagers spend an average of seven hours a day looking at screens. While technology helps students learn and stay in touch with friends, experts warn that too much screen time can harm sleep and concentration. Some schools have responded by asking students to leave their phones in lockers during lessons. Interestingly, many students reported that they felt less stressed after a few weeks without constant notifications.',
   q:[{q:'How much time do teenagers spend on screens, according to the survey?',o:['About seven hours a day','About two hours a day','About seven hours a week'],a:0,d:1},
      {q:'What did some schools do?',o:['Asked students to keep phones in lockers','Banned computers completely','Gave students new phones'],a:0,d:2},
      {q:'What surprising result is mentioned?',o:['Students felt less stressed','Grades went down','Students slept less'],a:0,d:3}]},
  {t:'The Invention of the Bicycle',p:'The first bicycle, built in Germany in 1817, had no pedals. Riders pushed it along with their feet. Later designs added pedals to the front wheel, which was made enormous to increase speed. These "penny-farthings" were dangerous, and falls were common. The modern "safety bicycle", with two equal wheels and a chain, appeared in the 1880s and quickly became popular, giving ordinary people a cheap way to travel.',
   q:[{q:'What was missing from the first bicycle?',o:['Pedals','Wheels','A seat'],a:0,d:1},
      {q:'Why was the front wheel of the penny-farthing so big?',o:['To go faster','To look nice','To carry more'],a:0,d:2},
      {q:'Why did the safety bicycle become popular?',o:['It was safe and cheap','It had no chain','It was only for rich people'],a:0,d:3}]},
  {t:'Volunteering',p:'Every Friday, Daniel volunteers at an animal shelter near his town. He feeds the dogs, cleans their cages and takes them for walks. At first he joined only because his school required community service, but he soon discovered that he genuinely enjoyed it. Last month he convinced two friends to join him, and together they organised a fundraising event that collected enough money to repair the shelter\'s roof.',
   q:[{q:'Why did Daniel start volunteering?',o:['His school required it','His parents asked him','He wanted a dog'],a:0,d:2},
      {q:'What did the fundraising event pay for?',o:['Repairing the roof','New cages','Food for a year'],a:0,d:2},
      {q:'Which word best describes Daniel?',o:['Responsible','Lazy','Selfish'],a:0,d:3}]}]];

const P4_SENTENCES=[
`I like to play in the park.|אני אוהב לשחק בפארק.|1
My cat is black and white.|החתול שלי שחור ולבן.|1
She can run very fast.|היא יכולה לרוץ מהר מאוד.|1
Open the door, please.|פתח את הדלת, בבקשה.|1
The sun is hot today.|השמש חמה היום.|1
My grandma makes good soup.|סבתא שלי מכינה מרק טוב.|2
There are five ducks on the lake.|יש חמישה ברווזים באגם.|2
I brush my teeth every morning.|אני מצחצח שיניים כל בוקר.|2
He doesn't like rice.|הוא לא אוהב אורז.|2
Where is my key?|איפה המפתח שלי?|2
We go to the beach in summer.|אנחנו הולכים לחוף הים בקיץ.|3
The library is next to the school.|הספרייה נמצאת ליד בית הספר.|3
Be careful, the road is dangerous.|תיזהר, הכביש מסוכן.|3
Can I borrow your pencil?|אפשר לשאול את העיפרון שלך?|3`,
`We visited an old castle last summer.|ביקרנו בטירה עתיקה בקיץ שעבר.|1
The weather was cold and cloudy.|מזג האוויר היה קר ומעונן.|1
I'm going to invite all my friends.|אני הולך להזמין את כל החברים שלי.|1
She is more patient than her sister.|היא יותר סבלנית מאחותה.|1
They were watching TV when I arrived.|הם צפו בטלוויזיה כשהגעתי.|2
How much sugar do you need?|כמה סוכר אתה צריך?|2
You must practise every day to improve.|אתה חייב להתאמן כל יום כדי להשתפר.|2
He didn't remember my name.|הוא לא זכר את השם שלי.|2
The museum is closed on Sundays.|המוזיאון סגור בימי ראשון.|2
Could you explain the question again?|תוכל להסביר שוב את השאלה?|3
It was the most exciting adventure of my life.|זו הייתה ההרפתקה המרגשת ביותר בחיי.|3
My teacher gave me good advice.|המורה שלי נתן לי עצה טובה.|3
We need special equipment for the trip.|אנחנו צריכים ציוד מיוחד לטיול.|3
I'd recommend this book to everyone.|הייתי ממליץ על הספר הזה לכולם.|3`,
`The government announced a new plan yesterday.|הממשלה הודיעה אתמול על תוכנית חדשה.|1
Technology has changed the way we learn.|הטכנולוגיה שינתה את הדרך שבה אנחנו לומדים.|1
There is no evidence that he was there.|אין ראיה שהוא היה שם.|1
Parents should encourage their children to read.|הורים צריכים לעודד את ילדיהם לקרוא.|2
The rules were made to prevent accidents.|הכללים נקבעו כדי למנוע תאונות.|2
Each generation has its own traditions.|לכל דור יש מסורות משלו.|2
If I had known, I would have come earlier.|אילו ידעתי, הייתי מגיע מוקדם יותר.|2
She has been working here since 2020.|היא עובדת כאן מאז 2020.|2
It is essential to check your sources.|חיוני לבדוק את המקורות שלך.|3
The decision was controversial, but necessary.|ההחלטה הייתה שנויה במחלוקת, אבל הכרחית.|3
I really appreciate your help.|אני באמת מעריך את העזרה שלך.|3
Hardly had we left when it started to rain.|בקושי יצאנו וכבר התחיל לרדת גשם.|3
He was reluctant to admit his mistake.|הוא לא רצה להודות בטעותו.|3
The results were more significant than expected.|התוצאות היו משמעותיות יותר מהצפוי.|3`];

const P4_OPPOSITES=[
`same|different|1
friend|enemy|1
begin|end|2
alive|dead|2
kind|unkind|3
first|last|3`,
`asleep|awake|1
tidy|messy|1
entrance|exit|1
honest|dishonest|2
patient|impatient|2
ordinary|special|2
cheerful|gloomy|2
arrival|departure|3
legal|illegal|3`,
`advantage|disadvantage|1
superior|inferior|1
reliable|unreliable|2
simple|complex|2
approve|disapprove|2
cooperate|compete|2
rigid|flexible|3
accurate|inaccurate|3
ascend|descend|3`];

const P4_CATEGORIES=[
 [{he:'חיות ביער',w:['wolf','fox','owl','snake','squirrel','deer','hedgehog']},
  {he:'בחדר האמבטיה',w:['towel','soap','toothbrush','shampoo','bath','sponge']},
  {he:'צעצועים',w:['doll','kite','robot','puzzle','skateboard','balloon','teddy bear']}],
 [{he:'בישול',w:['bake','boil','fry','ingredient','slice','stir']},
  {he:'במסעדה',w:['menu','waiter','bill','tip','chef','dessert']},
  {he:'מחשבים ואינטרנט',w:['password','website','charger','device','download','app']}],
 [{he:'שלטון ובחירות',w:['democracy','constitution','legislation','referendum']},
  {he:'מדע',w:['hypothesis','analysis','conclusion','microscope']},
  {he:'כלכלה',w:['inflation','investment','unemployment','poverty','salary','profit','loan']}]];

/* Topic lessons: same shape as content-lessons.js (slides t/p/r/x, q = [question,[right,w1,w2],hint]) */
const P4_TOPICS=[
{id:"ord0",b:0,icon:"🥇",en:"first, second, third",he:"מספרים סודרים: ראשון, שני, שלישי",slides:[
  {t:"ראשון, שני, שלישי",p:["כשמסדרים לפי <b>מקום</b> בתור או בתחרות, משתמשים במספר סודר."],r:[["first","ראשון (1st)"],["second","שני (2nd)"],["third","שלישי (3rd)"],["fourth","רביעי (4th)"],["fifth","חמישי (5th)"]],
   x:["I am [first] in the line.","She came [second] in the race.","My class is on the [third] floor."]},
  {t:"מהרביעי והלאה: th",p:["מהמספר 4 מוסיפים בדרך כלל <b>th</b>: sixth, seventh, tenth.","בתאריכים: <b>the</b> + מספר סודר."],
   x:["My birthday is on the [tenth] of May.","Today is the [fourth] of June.","He lives on the [seventh] floor."]}],
 q:[["Dan won the race. He was ___.",["first","one","oneth"],"מקום 1: first."],
  ["Tuesday is the ___ day of the week in Israel.",["third","three","threeth"],"ראשון, שני, שלישי: third."],
  ["She lives on the ___ floor (2).",["second","two","twoth"],"2: second."],
  ["My birthday is on the ___ of July (5).",["fifth","five","fiveth"],"5: fifth."],
  ["I came ___ in the game (4).",["fourth","four","forth"],"4: fourth."],
  ["Today is the ___ of March (10).",["tenth","ten","tenst"],"10: tenth."]]},
{id:"objp0",b:0,icon:"🫵",en:"me, you, him, her...",he:"מילות מושא: אותי, אותו, אותה",slides:[
  {t:"את מי?",p:["אחרי פועל או אחרי מילה כמו to, with, for באה <b>מילת מושא</b>."],r:[["I","me"],["you","you"],["he","him"],["she","her"],["it","it"],["we","us"],["they","them"]],
   x:["Mum loves [me].","I can see [him].","Come with [us]!"]},
  {t:"לפני או אחרי הפועל?",p:["<b>לפני</b> הפועל: I, he, she, we, they.","<b>אחרי</b> הפועל: me, him, her, us, them."],
   x:["[She] likes [him].","[They] help [us].","[I] call [her] every day."]}],
 q:[["This present is for ___. (אני)",["me","I","my"],"אחרי for: me."],
  ["I like Dana. I play with ___ every day.",["her","she","hers"],"דנה = her."],
  ["Where is Tom? I can't see ___.",["him","he","his"],"תום = him."],
  ["My friends are here. Let's say hello to ___.",["them","they","their"],"החברים = them."],
  ["Can you help ___? (אנחנו)",["us","we","our"],"אחרי help: us."],
  ["The ball is there. Give ___ to me.",["it","its","them"],"הכדור = it."]]},
{id:"time1",b:1,icon:"⏰",en:"in / on / at (time)",he:"מילות יחס של זמן",slides:[
  {t:"in, on, at",p:["כל מילה מתאימה לסוג אחר של זמן:"],r:[["at","שעה מדויקת: at 7 o'clock, at night"],["on","יום ותאריך: on Monday, on 5 May"],["in","חודש, שנה, עונה: in June, in 2025, in winter"]],
   x:["The film starts [at] six.","We have English [on] Sunday.","It snows [in] winter."]},
  {t:"מה עם חלקי היום?",p:["<b>in</b> the morning / afternoon / evening, אבל <b>at</b> night.","בלי מילת יחס לפני: today, tomorrow, yesterday, every, next, last."],
   x:["I run [in] the morning.","Owls hunt [at] night.","See you tomorrow!"]}],
 q:[["The lesson starts ___ nine o'clock.",["at","on","in"],"שעה: at."],
  ["My birthday is ___ August.",["in","on","at"],"חודש: in."],
  ["We play football ___ Fridays.",["on","in","at"],"יום: on."],
  ["I was born ___ 2014.",["in","on","at"],"שנה: in."],
  ["I read a book ___ night.",["at","in","on"],"at night."],
  ["We go swimming ___ summer.",["in","on","at"],"עונה: in."],
  ["The party is ___ 12 June.",["on","in","at"],"תאריך: on."],
  ["She does her homework ___ the afternoon.",["in","at","on"],"in the afternoon."]]},
{id:"could1",b:1,icon:"🧗",en:"could / couldn't",he:"יכולתי, לא יכולתי (could)",slides:[
  {t:"can בעבר",p:["<b>could</b> הוא העבר של can. אחריו בא פועל רגיל, בלי to.","שלילה: <b>couldn't</b>."],
   x:["When I was four, I [could] swim.","He [couldn't] find his keys.","We [couldn't] see the stage."]},
  {t:"בקשה מנומסת",p:["<b>Could you...?</b> היא דרך מנומסת לבקש משהו."],
   x:["[Could] you open the window, please?","[Could] I have some water?"]}],
 q:[["Last year I ___ ride a bike, but now I can.",["couldn't","can't","don't"],"בעבר לא יכולתי: couldn't."],
  ["When she was three, she ___ read.",["could","can","coulds"],"יכולת בעבר: could."],
  ["___ you help me, please?",["Could","Can to","Did"],"בקשה מנומסת: Could you."],
  ["It was dark, so we couldn't ___ anything.",["see","saw","seeing"],"אחרי could: פועל רגיל."],
  ["He ___ come to the party because he was ill.",["couldn't","can't","doesn't"],"בעבר: couldn't."],
  ["Could I ___ a glass of water?",["have","having","had"],"אחרי could: פועל רגיל."]]},
{id:"pastperf2",b:2,icon:"⏮️",en:"Past Perfect",he:"עבר מושלם: had + V3",slides:[
  {t:"מה קרה קודם?",p:["כשמספרים על העבר ורוצים להראות שפעולה אחת קרתה <b>עוד לפני</b> פעולה אחרת, משתמשים ב-<b>had + V3</b>."],r:[["had + V3","הפעולה המוקדמת יותר"],["Past Simple","הפעולה המאוחרת"]],
   x:["When we arrived, the film [had started].","She [had eaten] before she left.","I knew him because we [had met] before."]},
  {t:"מילים שמופיעות הרבה",p:["<b>before, after, by the time, already, never ... before</b>.","שלילה: <b>hadn't</b> + V3."],
   x:["By the time I woke up, they [had left].","I [hadn't seen] snow before that trip."]}],
 q:[["When I got to the station, the train ___.",["had left","has left","leaves"],"קרה קודם: had left."],
  ["She was tired because she ___ all day.",["had worked","has worked","works"],"סיבה מוקדמת יותר: had worked."],
  ["By the time we arrived, they ___ dinner.",["had finished","finished","have finished"],"By the time: had + V3."],
  ["I ___ never seen the sea before I was ten.",["had","have","was"],"had never seen."],
  ["After he ___ his homework, he went out.",["had done","has done","does"],"קודם שיעורי בית: had done."],
  ["They couldn't get in because they ___ their key.",["had lost","have lost","lose"],"קודם איבדו: had lost."]]},
{id:"wish2",b:2,icon:"🌠",en:"I wish / If only",he:"משאלות: I wish",slides:[
  {t:"משאלה על ההווה",p:["כשרוצים שמשהו <b>עכשיו</b> יהיה אחרת: <b>I wish + עבר פשוט</b>.","עם be אומרים בדרך כלל <b>were</b> לכל הגופים."],
   x:["I wish I [had] a dog.","I wish it [were] summer.","I wish I [could] fly."]},
  {t:"חרטה על העבר",p:["כשמצטערים על משהו שכבר קרה: <b>I wish + had + V3</b>.","<b>If only</b> אומר אותו דבר, בצורה חזקה יותר."],
   x:["I wish I [had studied] harder.","If only we [hadn't missed] the bus!"]}],
 q:[["I wish I ___ taller.",["were","am","will be"],"משאלה על ההווה: were."],
  ["I wish I ___ speak Chinese.",["could","can","will"],"I wish + could."],
  ["I failed the test. I wish I ___ more.",["had studied","studied","study"],"חרטה על העבר: had + V3."],
  ["If only it ___ raining!",["would stop","stops","stopped to"],"משאלה לשינוי: would stop."],
  ["She wishes she ___ a bigger room.",["had","has","have"],"I wish + עבר: had."],
  ["We missed the show. If only we ___ earlier!",["had left","left","leave"],"חרטה על העבר: had left."]]}];

/* ---------- merge (window.P4_ADDED lists what was really added, used to build the Excel) ---------- */
const ADD=window.P4_ADDED={vocab:[],grammar:[],reading:[],sentences:[],opposites:[],categories:[],topics:[]};
P4_VOCAB.forEach((raw,b)=>{
  const en=new Set(VOCAB[b].map(w=>w.en.toLowerCase())),he=new Set(VOCAB[b].map(w=>w.he));
  raw.trim().split('\n').forEach(l=>{const[e,h,d]=l.split('|');if(!e||!h)return;const k=e.toLowerCase();
    if(en.has(k)||he.has(h))return;VOCAB[b].push({en:e,he:h,d:+d});ADD.vocab.push({b,e,h,d:+d});en.add(k);he.add(h)});
});
P4_GRAMMAR.forEach((list,b)=>{const have=new Set(GRAMMAR[b].map(g=>g.s));list.forEach(g=>{if(!have.has(g.s)){GRAMMAR[b].push(g);ADD.grammar.push({b,...g});have.add(g.s)}})});
P4_READING.forEach((list,b)=>{const have=new Set(READING[b].map(r=>r.t));list.forEach(r=>{if(!have.has(r.t)){READING[b].push(r);ADD.reading.push({b,...r})}})});
P4_SENTENCES.forEach((raw,b)=>{const have=new Set(SENTENCES[b].map(s=>s.en));
  parseRows(raw).forEach(([en,he,d])=>{if(!have.has(en)){SENTENCES[b].push({en,he,d:+d});ADD.sentences.push({b,en,he,d:+d});have.add(en)}})});
P4_OPPOSITES.forEach((raw,b)=>{const used=new Set(OPPOSITES[b].flatMap(x=>[x.a.toLowerCase(),x.o.toLowerCase()]));
  parseRows(raw).forEach(([a,o,d])=>{const A=a.toLowerCase(),O=o.toLowerCase();if(used.has(A)||used.has(O))return;OPPOSITES[b].push({a,o,d:+d});ADD.opposites.push({b,a,o,d:+d});used.add(A);used.add(O)})});
P4_CATEGORIES.forEach((list,b)=>{
  list.forEach(c=>{
    const taken=new Set(CATEGORIES[b].flatMap(x=>x.w.map(w=>w.toLowerCase())));
    const same=CATEGORIES[b].find(x=>x.he===c.he);
    const words=c.w.filter(w=>!taken.has(w.toLowerCase()));
    if(same){same.w.push(...words);if(words.length)ADD.categories.push({b,he:c.he,w:words})}else if(words.length>=4){CATEGORIES[b].push({he:c.he,w:words});ADD.categories.push({b,he:c.he,w:words})}
  });
});
if(typeof TOPICS!=='undefined'){
  const ids=new Set(TOPICS.map(t=>t.id));
  P4_TOPICS.forEach(t=>{if(!ids.has(t.id)){TOPICS.push(t);ADD.topics.push(t)}});
}
})();

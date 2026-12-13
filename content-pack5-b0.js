"use strict";
(window.P5=window.P5||{})[0]={
vocab:`goat|עז|1
mouse|עכבר|1
foot|כף רגל|1
arm|זרוע|1
face|פנים|1
pizza|פיצה|1
shoes|נעליים|1
socks|גרביים|1
desk|שולחן כתיבה|1
ruler|סרגל|1
bus|אוטובוס|1
train|רכבת|1
sit|לשבת|1
stand|לעמוד|1
bad|רע|1
night|לילה|1
tongue|לשון|1
neck|צוואר|1
knife|סכין|1
bowl|קערה|1
floor|רצפה|1
wall|קיר|1
key|מפתח|1
paper|נייר|1
candle|נר|1
gift|מתנה|1
tea|תה|1
ice cream|גלידה|1
salad|סלט|1
brown|חום|1
grey|אפור|1
week|שבוע|1
seven|שבע|1
ten|עשר|1
balloon|בלון|1
trousers|מכנסיים|2
skirt|חצאית|2
jacket|ז'קט|2
scarf|צעיף|2
gloves|כפפות|2
boots|מגפיים|2
grapes|ענבים|2
lemon|לימון|2
strawberry|תות|2
butter|חמאה|2
honey|דבש|2
sugar|סוכר|2
salt|מלח|2
market|שוק|2
bakery|מאפייה|2
park|פארק|2
zoo|גן חיות|2
farm|חווה|2
taxi|מונית|2
plane|מטוס|2
boat|סירה|2
thunder|רעם|2
cloud|ענן|2
football|כדורגל|2
basketball|כדורסל|2
tennis|טניס|2
guitar|גיטרה|2
paint|לצבוע|2
month|חודש|2
year|שנה|2
lesson|שיעור|2
cinema|קולנוע|2
doctor|רופא|2
evening|ערב|2
afternoon|אחר הצהריים|2
wallet|ארנק|3
passport|דרכון|3
suitcase|מזוודה|3
pyjamas|פיג'מה|3
sweater|סוודר|3
weak|חלש|3
shy|ביישן|3
soft|רך|3
dry|יבש|3
visit|לבקר|3
wear|ללבוש|3
collect|לאסוף|3
repeat|לחזור על|3
spell|לאיית|3
practise|להתאמן|3
exam|מבחן|3
dentist|רופא שיניים|3
hundred|מאה|3
ladder|סולם|3
bucket|דלי|3
tent|אוהל|3
castle|טירה|3
pirate|פיראט|3
ghost|רוח רפאים|3
clown|ליצן|3
circus|קרקס|3
comb|מסרק|3
eraser|מחק|3
camera|מצלמה|3
lemonade|לימונדה|3`,
grammar:[
{s:'My dad ___ a teacher.',o:['are','is','am'],a:1,d:1,h:'dad = he, ולכן משתמשים ב-is.'},
{s:'You ___ my best friend.',o:['is','am','are'],a:2,d:1,h:'עם you משתמשים ב-are.'},
{s:'I ___ ten years old.',o:['is','are','am'],a:2,d:1,h:'עם I משתמשים ב-am.'},
{s:'Three ___ are on the bed.',o:['cat','cats','a cat'],a:1,d:1,h:'אחרי מספר גדול מאחד משתמשים ברבים: מוסיפים s.'},
{s:'I ___ a new bag.',o:['has','have','am'],a:1,d:1,h:'עם I משתמשים ב-have.'},
{s:'He ___ a red hat.',o:['has','have','are'],a:0,d:1,h:'עם he / she / it משתמשים ב-has.'},
{s:'I eat ___ orange every day.',o:['a','an','two'],a:1,d:1,h:'לפני מילה שמתחילה בתנועה כותבים an.'},
{s:'___ is that boy? He is my brother.',o:['Who','What','Where'],a:0,d:1,h:'שואלים על אדם: Who.'},
{s:'___ old are you?',o:['What','Who','How'],a:2,d:1,h:'How old = בן כמה.'},
{s:'Can you swim? Yes, I ___.',o:['am','can','do'],a:1,d:1,h:'עונים על שאלה עם can: Yes, I can.'},
{s:'The pencils are ___ the box.',o:['at','of','in'],a:2,d:1,h:'in = בתוך.'},
{s:'Look at ___ girl over there. She is my sister.',o:['these','that','those'],a:1,d:1,h:'דבר אחד רחוק: that.'},
{s:'___ your pen on the desk?',o:['Is','Are','Am'],a:0,d:1,h:'pen = אחד, ולכן Is.'},
{s:'Please ___ the door.',o:['closing','closes','close'],a:2,d:1,h:'בציווי משתמשים בפועל הבסיסי, בלי s ובלי ing.'},
{s:'It is cold in winter. It is ___ in summer.',o:['snowy','cold','hot'],a:2,d:1,h:'ההפך מ-cold הוא hot.'},
{s:'She ___ to school by bus.',o:['go','goes','going'],a:1,d:2,h:'עם he / she / it הפועל go מקבל es: goes.'},
{s:'My sister ___ TV every evening.',o:['watchs','watches','watch'],a:1,d:2,h:'פועל שמסתיים ב-ch מקבל es עם he / she / it.'},
{s:'The children ___ playing in the yard.',o:['is','am','are'],a:2,d:2,h:'children = רבים, ולכן are.'},
{s:'I ___ like cold milk.',o:['doesn\'t','don\'t','not'],a:1,d:2,h:'שלילה עם I: don\'t.'},
{s:'I can see three ___ on the sofa.',o:['babys','babyes','babies'],a:2,d:2,h:'y אחרי עיצור הופכת ל-ies ברבים.'},
{s:'The party is ___ Sunday.',o:['in','at','on'],a:2,d:2,h:'לפני יום בשבוע משתמשים ב-on.'},
{s:'We have lunch ___ noon.',o:['at','in','on'],a:0,d:2,h:'שעה מדויקת: at.'},
{s:'___ do you live? In Haifa.',o:['Who','Where','When'],a:1,d:2,h:'שואלים על מקום: Where.'},
{s:'___ is your birthday? In May.',o:['When','Where','Who'],a:0,d:2,h:'שואלים מתי: When.'},
{s:'This is Dan. ___ is my cousin.',o:['She','He','They'],a:1,d:2,h:'Dan = בן, ולכן He.'},
{s:'That is my mother. ___ bag is red.',o:['His','Her','Their'],a:1,d:2,h:'של אישה אחת: her.'},
{s:'I want ___ apples, please.',o:['a','some','an'],a:1,d:2,h:'לפני רבים משתמשים ב-some.'},
{s:'Is there ___ milk in the fridge?',o:['an','any','many'],a:1,d:2,h:'בשאלה עם דבר שלא סופרים: any.'},
{s:'My brother is ___ than me.',o:['tallest','tall','taller'],a:2,d:2,h:'משווים בין שניים: מוסיפים er ואחריו than.'},
{s:'Mum, can you help ___?',o:['I','me','my'],a:1,d:2,h:'אחרי פועל משתמשים ב-me.'},
{s:'Yesterday I ___ to the park.',o:['go','went','goed'],a:1,d:3,h:'העבר של go הוא went.'},
{s:'She ___ a nice cake last night.',o:['made','make','maked'],a:0,d:3,h:'העבר של make הוא made.'},
{s:'We ___ football after school yesterday.',o:['play','plays','played'],a:2,d:3,h:'אתמול = עבר: מוסיפים ed.'},
{s:'Dan ___ his homework yesterday.',o:['do','did','does'],a:1,d:3,h:'העבר של do הוא did.'},
{s:'How ___ water is in the bottle?',o:['many','much','few'],a:1,d:3,h:'מים אי אפשר לספור, ולכן much.'},
{s:'How ___ eggs do you need?',o:['many','much','any'],a:0,d:3,h:'ביצים אפשר לספור, ולכן many.'},
{s:'He ___ his teeth every morning.',o:['brush','brushs','brushes'],a:2,d:3,h:'פועל שמסתיים ב-sh מקבל es עם he.'},
{s:'The ball is ___ the box and the wall.',o:['under','between','at'],a:1,d:3,h:'בין שני דברים: between.'},
{s:'Look! The boys ___ football.',o:['play','are playing','played'],a:1,d:3,h:'Look! = קורה עכשיו: are + ing.'},
{s:'She is ___ than her brother. She is twelve and he is ten.',o:['old','older','oldest'],a:1,d:3,h:'משווים בין שניים: older than.'},
{s:'What time ___ the film start?',o:['do','does','is'],a:1,d:3,h:'עם film (it) משתמשים ב-does.'},
{s:'My bag is ___ than yours.',o:['heavy','more heavy','heavier'],a:2,d:3,h:'y הופכת ל-ier בהשוואה: heavier.'},
{s:'We ___ at the zoo last Sunday.',o:['are','were','was'],a:1,d:3,h:'עבר של are עם we הוא were.'},
{s:'Dan ___ like fish.',o:['don\'t','doesn\'t','isn\'t'],a:1,d:3,h:'שלילה עם he / she / it: doesn\'t.'},
{s:'Please give me ___ glass of water.',o:['an','a','two'],a:1,d:3,h:'glass מתחילה בעיצור, ולכן a.'}
],
reading:[
{t:'Grandpa\'s Farm',p:'Every summer, Maya goes to her grandpa\'s farm. There are two cows, five sheep and many chickens. In the morning, Maya gives the chickens some corn. Then she helps Grandpa get the eggs. At lunch, they eat fresh bread with cheese under a big tree. Maya loves the farm.',
 q:[{q:'When does Maya go to the farm?',o:['Every winter','Every summer','Every Friday'],a:1,d:1},
    {q:'How many cows are there?',o:['Two','Five','Many'],a:0,d:1},
    {q:'What does Maya give the chickens?',o:['Bread','Cheese','Corn'],a:2,d:2}]},
{t:'The New Backpack',p:'Tom has a new backpack. It is green and blue. It has three pockets. In the big pocket, he puts his books. In the small pocket, he puts his pencils. In the last pocket, he puts his lunch. The backpack is heavy, but Tom likes it very much.',
 q:[{q:'What colour is the backpack?',o:['Red and white','Green and blue','Black'],a:1,d:1},
    {q:'How many pockets does it have?',o:['Two','Four','Three'],a:2,d:1},
    {q:'What is in the small pocket?',o:['Pencils','Books','Lunch'],a:0,d:2}]},
{t:'A Cold Day',p:'It is a cold day in January. Dana wears a warm coat, a hat and gloves. She walks to school with her friend Lior. The wind is strong and it is raining. At school, the teacher says, "Come in and sit near the heater!" Dana is happy to be inside.',
 q:[{q:'What month is it?',o:['July','May','January'],a:2,d:1},
    {q:'Who walks to school with Dana?',o:['Lior','Her teacher','Her mother'],a:0,d:1},
    {q:'What is the weather like?',o:['Sunny and hot','Windy and rainy','Foggy and warm'],a:1,d:2}]},
{t:'Football After School',p:'Every Wednesday, Omer plays football after school. His team is called the Lions. They wear red shirts and white shorts. Last week, they played against the Eagles. The Lions won three to one. Omer scored two goals, and he was very happy.',
 q:[{q:'What day does Omer play football?',o:['Monday','Friday','Wednesday'],a:2,d:1},
    {q:'What colour are the shirts?',o:['Red','Blue','Yellow'],a:0,d:1},
    {q:'How many goals did Omer score?',o:['One','Three','Two'],a:2,d:2}]},
{t:'Pizza Night',p:'On Friday night, our family makes pizza. Dad makes the dough and Mum cuts the vegetables. My little brother puts cheese on top. After twenty minutes in the oven, the pizza is ready. We all sit and eat together. It is the best night of the week.',
 q:[{q:'When does the family make pizza?',o:['On Friday night','On Monday morning','On Sunday'],a:0,d:1},
    {q:'Who makes the dough?',o:['Mum','The brother','Dad'],a:2,d:1},
    {q:'How long is the pizza in the oven?',o:['Ten minutes','Twenty minutes','Thirty minutes'],a:1,d:2}]}
],
sentences:`I have a new bag.|יש לי תיק חדש.|1
The goat is very small.|העז קטנה מאוד.|1
Please sit down, Dan.|שב בבקשה, דן.|1
Where is my red shoe?|איפה הנעל האדומה שלי?|1
We eat pizza on Friday.|אנחנו אוכלים פיצה ביום שישי.|1
My mom is in the kitchen.|אמא שלי במטבח.|1
I like my new socks.|אני אוהב את הגרביים החדשות שלי.|1
He has a big brown dog.|יש לו כלב חום גדול.|1
It is a sunny day.|זה יום שמשי.|1
Open your books, please.|פתחו את הספרים שלכם, בבקשה.|1
The bus is here.|האוטובוס כאן.|1
She drinks tea at night.|היא שותה תה בלילה.|1
What is your name?|מה שמך?|1
Can I have some water?|אפשר לקבל קצת מים?|1
My sister goes to bed at nine.|אחותי הולכת לישון בתשע.|2
Some children are playing in the park.|ילדים משחקים בפארק.|2
There is a cat under the table.|יש חתול מתחת לשולחן.|2
I do not like cold soup.|אני לא אוהב מרק קר.|2
We have English lessons on Monday.|יש לנו שיעורי אנגלית ביום שני.|2
Dad is cooking dinner now.|אבא מכין ארוחת ערב עכשיו.|2
The train leaves at six o'clock.|הרכבת יוצאת בשעה שש.|2
How much is this sandwich?|כמה עולה הכריך הזה?|2
My uncle lives on a farm.|הדוד שלי גר בחווה.|2
She wears a yellow scarf in winter.|היא לובשת צעיף צהוב בחורף.|2
Do you want some honey?|רוצה קצת דבש?|2
They are waiting for the bus.|הם מחכים לאוטובוס.|2
I always wash my hands before lunch.|אני תמיד שוטף ידיים לפני ארוחת צהריים.|2
The shop opens at nine.|החנות נפתחת בתשע.|2
Yesterday I visited my grandfather.|אתמול ביקרתי את סבא שלי.|3
We walked to school because it was sunny.|הלכנו לבית הספר כי היה שמשי.|3
My favourite subject is science.|המקצוע האהוב עליי הוא מדעים.|3
There are twelve months in a year.|יש שנים עשר חודשים בשנה.|3
Dan was tired, so he went to bed early.|דן היה עייף, אז הוא הלך לישון מוקדם.|3
Our teacher asked us to repeat the word.|המורה ביקשה מאיתנו לחזור על המילה.|3
Can you spell your name for me?|אפשר שתאיית לי את שמך?|3
I lost my wallet on the bus.|איבדתי את הארנק שלי באוטובוס.|3
My grandmother made a big chocolate cake.|סבתא שלי הכינה עוגת שוקולד גדולה.|3
It is rainy today, so take your umbrella.|היום גשום, אז קח מטרייה.|3
We are going to the cinema tonight.|אנחנו הולכים לקולנוע הערב.|3
Dan practises the guitar every afternoon.|דן מתאמן בגיטרה בכל אחר צהריים.|3`,
opposites:`tall|short|1
sit|stand|1
front|back|1
summer|winter|1
brother|sister|1
man|woman|1
near|far|1
high|low|1
thick|thin|2
sweet|sour|2
before|after|2
arrive|leave|2
asleep|awake|2
north|south|2
east|west|2
wide|narrow|2
king|queen|2
float|sink|3
deep|shallow|3
lock|unlock|3
above|below|3
lost|found|3
smooth|rough|3
forward|backward|3
enter|exit|3`,
categories:[
{he:'ירקות',w:['carrot','tomato','potato','onion','cucumber','lettuce','cabbage']},
{he:'חרקים',w:['ant','bee','butterfly','mosquito','beetle','ladybird','grasshopper']},
{he:'כלי נגינה',w:['guitar','piano','violin','drum','trumpet','flute']},
{he:'כלי אוכל',w:['spoon','fork','knife','plate','bowl','napkin']},
{he:'חודשים',w:['January','March','June','July','September','October','December']},
{he:'פעולות תנועה',w:['run','jump','walk','climb','dance','crawl','hop']},
{he:'צורות',w:['circle','square','triangle','rectangle','oval','cube']},
{he:'מילות שאלה',w:['what','where','when','who','why','how']}
]
};

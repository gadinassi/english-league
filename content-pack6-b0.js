"use strict";
(window.P6=window.P6||{})[0]={
vocab:`drive|לנהוג|1
build|לבנות|1
hug|לחבק|1
kiss|לנשק|1
teach|ללמד|1
jam|ריבה|1
mud|בוץ|1
hill|גבעה|1
shower|מקלחת|1
math|חשבון|1
baker|אופה|1
singer|זמר|1
corner|פינה|1
alarm clock|שעון מעורר|1
toothpaste|משחת שיניים|1
blanket|שמיכה|1
scooter|קורקינט|1
swing|נדנדה|1
queen|מלכה|1
find|למצוא|1
cut|לחתוך|1
count|לספור|1
try|לנסות|1
sunny|שמשי|1
sand|חול|1
stone|אבן|1
clock|שעון קיר|1
hour|שעה|1
today|היום|1
candy|ממתק|1
far|רחוק|1
road|כביש|1
video|סרטון|1
photo|תמונה|1
game|משחק|1
flag|דגל|1
ring|טבעת|1
heart|לב|1
hear|לשמוע|1
touch|לגעת|1
supermarket|סופרמרקט|2
coin|מטבע|2
traffic light|רמזור|2
crossing|מעבר חציה|2
straight|ישר|2
post office|דואר|2
pharmacy|בית מרקחת|2
waterfall|מפל|2
sunrise|זריחה|2
sunset|שקיעה|2
kettle|קומקום|2
toaster|מצנם|2
microwave|מיקרוגל|2
frying pan|מחבת|2
jar|צנצנת|2
tray|מגש|2
hammer|פטיש|2
screwdriver|מברג|2
rope|חבל|2
thumb|אגודל|2
lip|שפה|2
skin|עור|2
bone|עצם|2
pour|לשפוך|2
mix|לערבב|2
tie|לקשור|2
dig|לחפור|2
fill|למלא|2
bite|לנשוך|2
bark|לנבוח|2
smell|להריח|2
taste|לטעום|2
curtain|וילון|2
roof|גג|2
fence|גדר|2
mailbox|תיבת דואר|2
stamp|בול|2
postman|דוור|2
parcel|חבילה|2
raincoat|מעיל גשם|2
pharmacist|רוקח|3
plumber|שרברב|3
vet|וטרינר|3
carpenter|נגר|3
hairdresser|ספר|3
crowded|צפוף|3
stomachache|כאב בטן|3
plaster|פלסטר|3
sweep|לטאטא|3
fold|לקפל|3
peel|לקלף|3
chop|לקצוץ|3
compass|מצפן|3
torch|פנס|3
campfire|מדורה|3
sleeping bag|שק שינה|3
wizard|קוסם|3
parade|תהלוכה|3
invitation|הזמנה|3
windy|סוער ברוח|3
foggy|ערפילי|3
bush|שיח|3
feather|נוצר|3
lighthouse|מגדלור|3
anchor|עוגן|3
butcher|קצב|3
florist|מוכר פרחים|3
barber|ספר גברים|3
tailor|חייט|3
judge|שופט|3
photographer|צלם|3
sailor|מלח|3
canteen|קפיטריה|3
history|היסטוריה|3
geography|גאוגרפיה|3
dictionary|מילון|3
noon|צהריים|3
midnight|חצות|3
thermometer|מד חום|3
sore throat|כאב גרון|3`,
grammar:[
{s:'My sister ___ to the park on Fridays.',o:['go','goes','going'],a:1,d:1,h:'עם my sister (she) מוסיפים s לפועל: goes.'},
{s:'They ___ in the garden now.',o:['play','plays','are playing'],a:2,d:2,h:'המילה now מראה שזה קורה עכשיו: are playing.'},
{s:'We ___ football yesterday.',o:['play','played','plays'],a:1,d:1,h:'yesterday = אתמול, לכן עבר: played.'},
{s:'There ___ a cat on the sofa.',o:['is','are','am'],a:0,d:1,h:'עם a cat (יחיד) משתמשים ב-is.'},
{s:'There ___ two birds in the tree.',o:['is','am','are'],a:2,d:1,h:'two birds הם רבים, לכן are.'},
{s:'I get up ___ seven o\'clock.',o:['in','at','on'],a:1,d:1,h:'לפני שעה מדויקת משתמשים ב-at.'},
{s:'We have no school ___ Saturday.',o:['on','at','in'],a:0,d:1,h:'לפני יום בשבוע משתמשים ב-on.'},
{s:'It is cold ___ winter.',o:['at','on','in'],a:2,d:1,h:'לפני עונה משתמשים ב-in.'},
{s:'The shop is ___ the school and the park.',o:['on','under','between'],a:2,d:2,h:'between = בין שני דברים.'},
{s:'The dog is sleeping ___ the table.',o:['under','between','for'],a:0,d:1,h:'under = מתחת ל...'},
{s:'Please sit ___ me.',o:['of','in','next to'],a:2,d:2,h:'next to = ליד.'},
{s:'My bag is ___ the door.',o:['behind','between','from'],a:0,d:2,h:'behind = מאחורי.'},
{s:'How ___ eggs are in the box?',o:['much','many','is'],a:1,d:2,h:'eggs ניתן לספירה, לכן How many.'},
{s:'How ___ milk is there?',o:['many','are','much'],a:2,d:2,h:'milk אינו ניתן לספירה, לכן How much.'},
{s:'I have ___ water in my bottle.',o:['a','some','an'],a:1,d:2,h:'לפני מים (לא ניתן לספירה) משתמשים ב-some.'},
{s:'We don\'t have ___ milk at home.',o:['any','some','a'],a:0,d:2,h:'במשפט שלילי משתמשים ב-any.'},
{s:'My father is ___ than my mother.',o:['old','oldest','older'],a:2,d:2,h:'משווים בין שניים: older than.'},
{s:'She is the ___ girl in the class.',o:['tall','taller','tallest'],a:2,d:2,h:'הכי גבוהה בכיתה: the tallest.'},
{s:'Look at ___ birds!',o:['that','these','this'],a:1,d:2,h:'birds ברבים, לכן these.'},
{s:'___ is your best friend? Dana.',o:['Who','When','Where'],a:0,d:1,h:'שואלים על אדם: Who.'},
{s:'___ is the cat? It is under the bed.',o:['Who','Where','When'],a:1,d:1,h:'שואלים על מקום: Where.'},
{s:'___ is your teacher? Mrs Levi.',o:['When','What','Who'],a:2,d:1,h:'שואלים על אדם: Who.'},
{s:'___ do you like this song? Because it is nice.',o:['Where','Who','Why'],a:2,d:1,h:'התשובה Because היא תשובה ל-Why.'},
{s:'What time ___ it?',o:['is','do','are'],a:0,d:1,h:'שואלים: What time is it?'},
{s:'I ___ my homework every day.',o:['play','make','do'],a:2,d:1,h:'אומרים do homework.'},
{s:'My mum ___ a cake today.',o:['does','makes','plays'],a:1,d:2,h:'אומרים make a cake (מכינים עוגה).'},
{s:'We ___ tennis on Mondays.',o:['do','play','make'],a:1,d:1,h:'עם משחקי ספורט אומרים play.'},
{s:'Please ___ your name here.',o:['writes','writing','write'],a:2,d:1,h:'בהוראה משתמשים בצורה הבסיסית של הפועל.'},
{s:'___ run in the classroom!',o:['Don\'t','Not','No'],a:0,d:1,h:'הוראת איסור: Don\'t + פועל.'},
{s:'I\'d like ___ egg, please.',o:['a','two','an'],a:2,d:1,h:'לפני מילה שמתחילה בתנועה (egg) כותבים an.'},
{s:'We want ___ to the zoo.',o:['go','to go','going'],a:1,d:2,h:'אחרי want משתמשים ב-to + פועל.'},
{s:'She likes ___.',o:['swimming','swim','swims'],a:0,d:2,h:'אחרי like אפשר להשתמש בפועל עם ing.'},
{s:'He can ___ the guitar.',o:['plays','play','playing'],a:1,d:1,h:'אחרי can משתמשים בפועל בצורה הבסיסית.'},
{s:'These are my ___.',o:['foot','foots','feet'],a:2,d:2,h:'הרבים של foot הוא feet.'},
{s:'Two ___ are in the garden.',o:['child','childs','children'],a:2,d:2,h:'הרבים של child הוא children.'},
{s:'The kids ___ in the park right now.',o:['run','are running','runs'],a:1,d:2,h:'right now = עכשיו: are running.'},
{s:'He ___ breakfast at seven every day.',o:['have','haves','has'],a:2,d:2,h:'עם he הצורה של have היא has.'},
{s:'Dan ___ not at home.',o:['do','is','are'],a:1,d:1,h:'עם Dan (he) משתמשים ב-is.'},
{s:'They ___ at the zoo yesterday.',o:['were','was','are'],a:0,d:2,h:'עבר של are הוא were.'},
{s:'I ___ happy last week.',o:['am','were','was'],a:2,d:2,h:'עבר של am הוא was.'},
{s:'Mum ___ a new bag last Friday.',o:['buys','bought','buyed'],a:1,d:2,h:'הפועל buy חריג: עבר = bought.'},
{s:'I ___ eat fish. I don\'t like it.',o:['don\'t','am not','doesn\'t'],a:0,d:2,h:'עם I והפועל eat משתמשים ב-don\'t.'},
{s:'___ she like cats?',o:['Do','Is','Does'],a:2,d:2,h:'שאלה עם she: Does + פועל בסיסי.'},
{s:'My sister ___ like milk.',o:['don\'t','doesn\'t','isn\'t'],a:1,d:2,h:'עם she / my sister שלילה היא doesn\'t.'},
{s:'This is a hat. ___ is red.',o:['They','He','It'],a:2,d:1,h:'על חפץ אחד אומרים it.'},
{s:'Tom and I are friends. ___ are in the same class.',o:['We','They','You'],a:0,d:2,h:'Tom and I = אני ועוד מישהו: we.'},
{s:'After school I go ___.',o:['at home','to home','home'],a:2,d:2,h:'אומרים go home בלי to.'},
{s:'She is good ___ English.',o:['at','on','in'],a:0,d:2,h:'אומרים good at (טוב ב...).'},
{s:'I go to school ___ foot.',o:['by','on','in'],a:1,d:2,h:'הולכים ברגל: on foot.'},
{s:'We go to the beach ___ bus.',o:['for','on foot','by'],a:2,d:2,h:'אומרים by bus (באוטובוס).'}
],
reading:[
{t:'Shopping with Dad',p:'On Sunday, I go shopping with my dad. First, we go to the supermarket. Dad buys milk, bread and eggs. I carry the basket. Then we go to the bakery and buy a big cake for Grandma. At the cashier, Dad pays with money and gets a receipt. We carry the bags home together.',
q:[{q:'Who does the writer go shopping with?',o:['Mum','Dad','Grandma'],a:1,d:1},{q:'What does the writer carry in the supermarket?',o:['the basket','the cake','the milk'],a:0,d:1},{q:'Who is the cake for?',o:['Dad','The writer','Grandma'],a:2,d:2}]},
{t:'At the Doctor',p:'Noa has a headache and a fever. Her mum takes her to the doctor. The doctor looks at her throat and her ears. She says, "You have a cold. Stay home and drink warm tea." Noa also takes some medicine. After three days, she feels better and goes back to school.',
q:[{q:'What does Noa have?',o:['a toothache','a headache and a fever','a broken arm'],a:1,d:1},{q:'Who takes Noa to the doctor?',o:['Her dad','Her teacher','Her mum'],a:2,d:1},{q:'What does the doctor say Noa must drink?',o:['warm tea','cold water','orange juice'],a:0,d:2}]},
{t:'Camping by the Lake',p:'Last weekend, Ben and his family went camping. They put up a tent near a lake. In the evening, Dad made a campfire and they cooked sausages. After dinner, Ben looked at the stars. It was a quiet night. Ben said, "I love camping!"',
q:[{q:'Where did they put up the tent?',o:['near a lake','on a mountain','in a forest'],a:0,d:1},{q:'What did the family cook?',o:['fish','sausages','soup'],a:1,d:1},{q:'What did Ben look at after dinner?',o:['a map','a movie','the stars'],a:2,d:2}]},
{t:'My Aunt the Nurse',p:'My aunt Rina is a nurse. She works in a hospital near our house. She starts work at six in the morning. She helps sick people and gives them medicine. She is kind and she always smiles. After work, she is tired, but she still plays with me.',
q:[{q:'Where does Rina work?',o:['In a school','In a hospital','In a shop'],a:1,d:1},{q:'When does she start work?',o:['At six in the morning','At noon','At eight in the evening'],a:0,d:1},{q:'How is Rina after work?',o:['angry','hungry','tired'],a:2,d:2}]},
{t:'A Day in My Life',p:'I wake up at seven. I brush my teeth and take a shower. For breakfast, I eat bread and cheese. Then I walk to school with my friend Yael. School ends at two. At home, I eat lunch and do my homework. In the evening, I read a book and go to bed at nine.',
q:[{q:'What time does the writer wake up?',o:['At six','At seven','At nine'],a:1,d:1},{q:'Who walks to school with the writer?',o:['Yael','Mum','A teacher'],a:0,d:1},{q:'When does the writer read a book?',o:['In the morning','After school','In the evening'],a:2,d:2}]},
{t:'The Library',p:'Our town has a small library. It is next to the park. Every Thursday, Eli goes there after school. He likes books about animals. Today he takes two books home. The librarian says, "Please bring them back in two weeks." Eli puts the books in his bag and says thank you.',
q:[{q:'Where is the library?',o:['Next to the park','Next to the school','Next to the zoo'],a:0,d:1},{q:'When does Eli go to the library?',o:['Every Monday','Every Thursday','Every Sunday'],a:1,d:1},{q:'How many books does Eli take home?',o:['one','three','two'],a:2,d:2}]}
],
sentences:`I wake up at seven o'clock.|אני מתעורר בשעה שבע.|1
I brush my teeth after breakfast.|אני מצחצח שיניים אחרי ארוחת הבוקר.|1
We have lunch at school.|אנחנו אוכלים ארוחת צהריים בבית הספר.|1
Mum cooks dinner every evening.|אמא מבשלת ארוחת ערב כל ערב.|1
I go to bed at nine.|אני הולך לישון בתשע.|1
How much is this apple?|כמה עולה התפוח הזה?|1
It is two shekels.|זה עולה שני שקלים.|1
I want to buy some bread.|אני רוצה לקנות קצת לחם.|1
The shop is next to the bank.|החנות נמצאת ליד הבנק.|2
Turn left at the corner.|פנה שמאלה בפינה.|2
Go straight and then turn right.|לך ישר ואז פנה ימינה.|2
The library is across the street.|הספרייה נמצאת מעבר לרחוב.|3
My head hurts a lot today.|כואב לי הראש מאוד היום.|1
I have a cold.|אני מצונן.|2
You should drink more water.|כדאי לך לשתות יותר מים.|2
Please wash your hands before eating.|בבקשה שטוף ידיים לפני האוכל.|2
The doctor says I must rest.|הרופא אומר שאני חייב לנוח.|3
My uncle is a firefighter.|הדוד שלי הוא כבאי.|2
She wants to be a pilot.|היא רוצה להיות טייסת.|2
My hobby is drawing animals.|התחביב שלי הוא לצייר חיות.|2
We like to ride our bikes.|אנחנו אוהבים לרכוב על האופניים.|2
He plays the guitar very well.|הוא מנגן בגיטרה טוב מאוד.|2
Do you want to play chess?|רוצה לשחק שחמט?|2
We sleep in a tent.|אנחנו ישנים באוהל.|1
The sun rises in the morning.|השמש זורחת בבוקר.|2
There is a big lake near my house.|יש אגם גדול ליד הבית שלי.|2
We saw a rainbow after the rain.|ראינו קשת אחרי הגשם.|2
The river is long and wide.|הנהר ארוך ורחב.|2
Dad is making a sandwich.|אבא מכין כריך.|1
Please put the milk in the fridge.|בבקשה שים את החלב במקרר.|2
The soup is too hot.|המרק חם מדי.|2
I am tired, so I go to sleep.|אני עייף, אז אני הולך לישון.|3
My train leaves at ten o'clock.|הרכבת שלי יוצאת בשעה עשר.|3
Do you have a ticket?|יש לך כרטיס?|2
It is my birthday today!|היום יום ההולדת שלי!|1
We wear costumes on Purim.|אנחנו לובשים תחפושות בפורים.|2
I am proud of my brother.|אני גאה באח שלי.|3
Math is easy, but science is hard.|חשבון קל, אבל מדעים קשה.|3
Please close the window.|בבקשה סגור את החלון.|1
Can I have some water, please?|אפשר לקבל קצת מים, בבקשה?|1
What time does the lesson start?|באיזו שעה השיעור מתחיל?|3
My grandmother makes the best cake.|סבתא שלי מכינה את העוגה הכי טובה.|3
The baby is sleeping, so be quiet.|התינוק ישן, אז תהיו בשקט.|3
We eat pizza on Friday night.|אנחנו אוכלים פיצה בליל שישי.|1
Wash the fruit before you eat it.|שטוף את הפרי לפני שאתה אוכל אותו.|3`,
opposites:`give|take|1
morning|evening|1
right|left|1
father|mother|1
son|daughter|1
soft|hard|1
bright|dark|1
cool|warm|2
add|subtract|2
teacher|student|2
sunrise|sunset|2
tiny|huge|2
sunny|cloudy|2
husband|wife|2
more|less|2
over|under|2
wake|sleep|2
grandfather|grandmother|2
careful|careless|3
male|female|3
curly|straight|3
stop|go|1
ugly|beautiful|2
hungry|full|2
smile|frown|3`,
categories:[
{he:'ציפורים',w:['eagle','owl','parrot','duck','pigeon','swan','stork']},
{he:'כלי עבודה',w:['hammer','saw','screwdriver','drill','wrench','pliers']},
{he:'ציוד לקמפינג',w:['tent','sleeping bag','torch','campfire','compass','map']},
{he:'חדרים בבית',w:['kitchen','bedroom','bathroom','living room','garage','balcony','attic']},
{he:'מכשירי חשמל במטבח',w:['fridge','oven','microwave','toaster','kettle','dishwasher']},
{he:'תכשיטים',w:['ring','necklace','bracelet','earrings','brooch','pendant']},
{he:'מתוקים',w:['candy','chocolate','cookie','donut','pudding','jelly','lollipop']},
{he:'ציוד ניקיון',w:['broom','mop','sponge','dustpan','duster','vacuum cleaner']}
]
};

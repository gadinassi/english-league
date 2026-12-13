"use strict";
(window.P5=window.P5||{})[1]={
vocab:`rabbit|ארנב|1
horse|סוס|1
monkey|קוף|1
giraffe|ג'ירפה|1
elephant|פיל|1
lion|אריה|1
banana|בננה|1
grapes|ענבים|1
lemon|לימון|1
cheese|גבינה|1
rice|אורז|1
soup|מרק|1
sandwich|סנדוויץ'|1
pizza|פיצה|1
shoulder|כתף|1
neck|צוואר|1
stomach|בטן|1
ruler|סרגל|1
notebook|מחברת|1
pencil|עיפרון|1
bed|מיטה|1
kitchen|מטבח|1
bathroom|חדר אמבטיה|1
garden|גינה|1
bicycle|אופניים|1
bus|אוטובוס|1
train|רכבת|1
hotel|מלון|1
beautiful|יפה|1
funny|מצחיק|1
clean|נקי|1
dirty|מלוכלך|1
tired|עייף|1
hungry|רעב|1
thirsty|צמא|1
receipt|קבלה|2
discount|הנחה|2
customer|לקוח|2
wallet|ארנק|2
price|מחיר|2
passport|דרכון|2
suitcase|מזוודה|2
medicine|תרופה|2
headache|כאב ראש|2
fever|חום (מחלה)|2
cough|שיעול|2
dentist|רופא שיניים|2
recycle|למחזר|2
pollution|זיהום|2
rubbish|אשפה|2
energy|אנרגיה|2
plastic|פלסטיק|2
laptop|מחשב נייד|2
camera|מצלמה|2
headphones|אוזניות|2
battery|סוללה|2
engineer|מהנדס|2
electrician|חשמלאי|2
shy|ביישן|2
brave|אמיץ|2
creative|יצירתי|2
friendly|ידידותי|2
generous|נדיב|2
hobby|תחביב|2
collect|לאסוף|2
chess|שחמט|2
planet|כוכב לכת|2
tour|סיור|2
injury|פציעה|2
cashier|קופאי|2
ancient|עתיק|3
enormous|עצום|3
delighted|מרוצה מאוד|3
exhausted|תשוש|3
curious|סקרן|3
determined|נחוש|3
independent|עצמאי|3
reliable|אמין|3
serious|רציני|3
careless|רשלן|3
fortunately|למרבה המזל|3
unfortunately|למרבה הצער|3
especially|במיוחד|3
actually|למעשה|3
immediately|מיד|3
recently|לאחרונה|3
nearly|כמעט|3
avoid|להימנע|3
waste|לבזבז|3
suggest|להציע|3
reduce|להפחית|3
achieve|להשיג|3
manage|להצליח (לעשות)|3
pollute|לזהם|3
environment|סביבה|3
experience|ניסיון|3
advantage|יתרון|3
habit|הרגל|3
solution|פתרון|3
opinion|דעה|3`,
grammar:[
{s:"My brother ___ football on Fridays.",o:["plays","play","playing"],a:0,d:1,h:"עם he/she/it (אח שלי) מוסיפים s לפועל."},
{s:"We ___ breakfast at seven every day.",o:["has","have","having"],a:1,d:1,h:"עם we משתמשים ב-have, לא ב-has."},
{s:"There ___ two cats in the garden.",o:["is","be","are"],a:2,d:1,h:"שני חתולים זה רבים, לכן are."},
{s:"I ___ a sandwich for lunch yesterday.",o:["ate","eated","eat"],a:0,d:1,h:"העבר של eat הוא ate (פועל לא סדיר)."},
{s:"She ___ TV at the moment.",o:["watches","is watching","watch"],a:1,d:1,h:"at the moment מציין פעולה שקורית עכשיו: is + ing."},
{s:"He is ___ than me.",o:["more fast","fastest","faster"],a:2,d:1,h:"מילה קצרה + er + than."},
{s:"There aren't ___ chairs in the room.",o:["any","some","a"],a:0,d:1,h:"במשפט שלילי משתמשים ב-any."},
{s:"I ___ my teeth every morning.",o:["brushes","brush","brushing"],a:1,d:1,h:"עם I הפועל נשאר בצורתו הבסיסית."},
{s:"Don't ___ late for school!",o:["is","are","be"],a:2,d:1,h:"אחרי don't בא פועל בצורה בסיסית: be."},
{s:"We usually go to school ___ bus.",o:["by","in","with"],a:0,d:1,h:"אמצעי תחבורה: by bus (בלי a או the)."},
{s:"My birthday is ___ May.",o:["at","in","on"],a:1,d:1,h:"לפני חודשים משתמשים ב-in."},
{s:"Look at ___ moon! It is so big.",o:["a","an","the"],a:2,d:1,h:"יש רק ירח אחד, לכן the."},
{s:"Where ___ you from?",o:["are","is","do"],a:0,d:1,h:"עם you משתמשים ב-are."},
{s:"What time ___ the film start?",o:["do","does","is"],a:1,d:1,h:"עם the film (it) בשאלה משתמשים ב-does."},
{s:"Tom can ___ very fast.",o:["runs","running","run"],a:2,d:1,h:"אחרי can בא פועל בצורה בסיסית, בלי s."},
{s:"When I was young, I ___ in a small village.",o:["lived","live","was live"],a:0,d:2,h:"סיפור על העבר: past simple, lived."},
{s:"We ___ dinner when the lights went out.",o:["eat","were eating","eats"],a:1,d:2,h:"פעולה ארוכה שהופרעה בעבר: was/were + ing."},
{s:"I think it ___ rain tomorrow.",o:["does","is","will"],a:2,d:1,h:"ניבוי לעתיד: will + פועל בסיסי."},
{s:"Look at those black clouds! It ___ rain.",o:["is going to","rains","did"],a:0,d:2,h:"כשרואים סימן ברור עכשיו משתמשים ב-going to."},
{s:"I haven't seen him ___ Monday.",o:["for","since","ago"],a:1,d:2,h:"since + נקודת זמן מסוימת (Monday)."},
{s:"She has lived here ___ ten years.",o:["since","from","for"],a:2,d:2,h:"for + משך זמן (ten years)."},
{s:"They haven't arrived ___.",o:["yet","already","ever"],a:0,d:2,h:"במשפט שלילי ב-present perfect משתמשים ב-yet."},
{s:"Mount Everest is the ___ mountain in the world.",o:["higher","highest","most high"],a:1,d:2,h:"הכי: the + est (high, highest)."},
{s:"Our new flat is ___ expensive than the old one.",o:["much","most","more"],a:2,d:2,h:"מילה ארוכה: more + תואר + than."},
{s:"We don't have ___ time. Hurry up!",o:["much","many","a few"],a:0,d:2,h:"time לא ספיר, לכן much במשפט שלילי."},
{s:"There are only ___ cookies left.",o:["a little","a few","much"],a:1,d:2,h:"cookies ספירים (רבים): a few."},
{s:"You ___ park here. It's forbidden.",o:["may","don't have to","mustn't"],a:2,d:2,h:"mustn't = אסור."},
{s:"It's Saturday. We ___ wake up early.",o:["don't have to","mustn't","can't"],a:0,d:3,h:"don't have to = אין חובה (אפשר, אבל לא חייבים)."},
{s:"If you mix red and blue, you ___ purple.",o:["got","get","getting"],a:1,d:3,h:"עובדה כללית (conditional 0): if + הווה, הווה."},
{s:"If it is sunny tomorrow, we ___ to the beach.",o:["go","went","will go"],a:2,d:2,h:"תנאי אפשרי בעתיד: if + הווה, will + פועל."},
{s:"I enjoy ___ to music.",o:["listening","listen","to listen"],a:0,d:2,h:"אחרי enjoy בא פועל עם ing."},
{s:"I want ___ a doctor.",o:["be","to be","being"],a:1,d:2,h:"אחרי want בא to + פועל."},
{s:"The girl ___ lives next door is my friend.",o:["what","which","who"],a:2,d:2,h:"who משמש לאנשים."},
{s:"This is the bag ___ I bought yesterday.",o:["which","who","where"],a:0,d:2,h:"which משמש לחפצים."},
{s:"I cut ___ with a knife.",o:["me","myself","mine"],a:1,d:3,h:"הפועל חוזר לעושה עצמו: myself."},
{s:"Is this book yours or ___?",o:["her","she","hers"],a:2,d:3,h:"hers = שלה, ללא שם עצם אחריו."},
{s:"The letter ___ by Dan yesterday.",o:["was written","wrote","is written"],a:0,d:3,h:"סביל בעבר: was + צורה שלישית (written)."},
{s:"English ___ in many countries.",o:["speaks","is spoken","spoke"],a:1,d:3,h:"סביל בהווה: is/are + צורה שלישית (spoken)."},
{s:"It's too cold ___ swim today.",o:["enough","for","to"],a:2,d:3,h:"too + תואר + to + פועל."},
{s:"He isn't old ___ to drive.",o:["enough","too","very"],a:0,d:3,h:"enough בא אחרי התואר."},
{s:"I ___ eat meat. I'm a vegetarian.",o:["always","never","usually"],a:1,d:2,h:"צמחוני לא אוכל בשר: never (אף פעם)."},
{s:"I'm looking forward ___ you.",o:["to see","seeing","to seeing"],a:2,d:3,h:"אחרי look forward to בא פועל עם ing."},
{s:"He is afraid ___ dogs.",o:["of","from","with"],a:0,d:2,h:"afraid of = מפחד מ-."},
{s:"How ___ does it take to get to Haifa?",o:["much","long","many"],a:1,d:3,h:"how long = כמה זמן (משך)."},
{s:"I was ill, so I ___ stay in bed all day.",o:["must","have to","had to"],a:2,d:3,h:"חובה בעבר: had to."}
],
reading:[
{t:'A Day at the Zoo',p:"Last Saturday, Maya and her little brother Ben went to the zoo with their uncle. They saw tall giraffes, funny monkeys and a very big elephant. Ben loved the monkeys because they jumped from tree to tree. Maya's favourite animal was the lion, but it was sleeping in the shade. At noon they ate sandwiches near the lake. Then it began to rain, so they ran to the gift shop. Ben bought a small toy monkey and Maya bought a postcard. On the bus home, Ben fell asleep with his new toy in his arms.",q:[
{q:'Why did Ben love the monkeys?',o:['They jumped from tree to tree.','They were sleeping.','They ate sandwiches.'],a:0,d:1},
{q:'What did the children do when the rain started?',o:['They went home.','They fed the lion.','They ran to the gift shop.'],a:2,d:1},
{q:'How did Ben probably feel at the end of the day?',o:['Angry','Tired','Afraid'],a:1,d:2}]},
{t:'The Science Fair',p:"Every year our school has a science fair. This year Noam made a small volcano from paper and clay. He worked on it for two weeks with his friend Lior. On the day of the fair, they put some baking soda and vinegar inside it, and red foam came out. The children were amazed and the judges asked many questions. Noam was nervous, but Lior helped him explain everything. In the end, they did not win first prize, but the teacher gave them a special certificate. They were very proud.",q:[
{q:'What did Noam make?',o:['A robot','A paper and clay volcano','A boat'],a:1,d:1},
{q:'How long did the boys work on the project?',o:['Two days','Two months','Two weeks'],a:2,d:1},
{q:'What can we understand about the project?',o:['It worked well and people liked it.','The judges did not like it at all.','It broke before the fair.'],a:0,d:2}]},
{t:"Grandpa's Garden",p:"My grandpa has a beautiful garden behind his house. He grows tomatoes, cucumbers and many colourful flowers. Every morning he gets up at six and waters the plants before it gets hot. On Fridays I help him pick vegetables, and we bring them to my mother for dinner. Last week we found a small bird's nest in the old apple tree. Grandpa told me not to touch it because the mother bird might leave. So now we only watch from far away. I hope to see the baby birds soon.",q:[
{q:'When does Grandpa water the plants?',o:['At night','After lunch','Before it gets hot'],a:2,d:1},
{q:"Why shouldn't they touch the nest?",o:['The mother bird might leave.','It is dirty.','The tree is old.'],a:0,d:1},
{q:'What does the writer think about the nest?',o:['He wants to take it home.','He is interested and wants to be careful.','He is afraid of the birds.'],a:1,d:2}]},
{t:'A Rainy Weekend',p:"It rained all weekend, so Dana could not go to the park. At first she was bored. Then her father had an idea: they made a tent from blankets in the living room. Dana brought her books, a flashlight and some cookies. They read stories and played a card game inside the tent. Her little sister joined them in the afternoon. In the evening, Mum made hot chocolate for everyone. Dana said it was the best rainy day ever.",q:[
{q:'Why was Dana bored at first?',o:['She was ill.','She could not go to the park.','She had no books.'],a:1,d:1},
{q:'What did they make in the living room?',o:['A tent','A cake','A boat'],a:0,d:1},
{q:'What do we learn about Dana at the end?',o:['She wanted to go out in the rain.',"She did not like her sister.",'She enjoyed staying at home.'],a:2,d:2}]},
{t:'The Bike Race',p:"Yoav wanted to win the school bike race. He practised every afternoon for a month. On the day of the race, the weather was hot and the road was long. In the middle of the race, Yoav saw that Tamar's bike had a flat tyre. He stopped and helped her fix it, so he lost a lot of time. Yoav finished the race in fifth place. Everybody clapped for him, and the teacher said, \"Yoav is a real winner today.\" He smiled and did not feel sad at all.",q:[
{q:'How long did Yoav practise?',o:['A week','A month','A year'],a:1,d:1},
{q:"What was wrong with Tamar's bike?",o:['It had a flat tyre.','The seat was broken.','It had no lights.'],a:0,d:1},
{q:'Why did the teacher say Yoav was a real winner?',o:['He came first.','He was the fastest.','He was kind and helped a friend.'],a:2,d:2}]}
],
sentences:`My sister has a small red bag.|לאחותי יש תיק אדום קטן.|1
We eat dinner at seven o'clock.|אנחנו אוכלים ארוחת ערב בשעה שבע.|1
The children are playing in the garden.|הילדים משחקים בגינה.|1
Please open the window. It is hot.|בבקשה תפתח את החלון. חם.|1
My favourite subject at school is science.|המקצוע האהוב עליי בבית הספר הוא מדעים.|1
Do you want some water or juice?|רוצה קצת מים או מיץ?|1
He goes to bed at ten every night.|הוא הולך לישון בעשר בכל לילה.|1
There is a big tree next to our house.|יש עץ גדול ליד הבית שלנו.|1
Can I borrow your pencil, please?|אפשר לשאול את העיפרון שלך, בבקשה?|1
We went to the beach and swam all day.|הלכנו לחוף ושחינו כל היום.|1
What time does the lesson start today?|באיזו שעה השיעור מתחיל היום?|1
The bus was late, so I walked to school.|האוטובוס איחר, אז הלכתי לבית הספר ברגל.|2
My grandmother makes the best cake in the world.|סבתא שלי מכינה את העוגה הכי טובה בעולם.|2
Tomorrow we are going to visit the zoo.|מחר אנחנו הולכים לבקר בגן החיות.|2
I did not do my homework because I was ill.|לא עשיתי שיעורי בית כי הייתי חולה.|2
She wears glasses when she reads.|היא חובשת משקפיים כשהיא קוראת.|2
How long have you lived in this city?|כמה זמן אתה גר בעיר הזאת?|2
It is too noisy to study in here.|רועש מדי ללמוד כאן.|2
Our team won the game by two goals.|הקבוצה שלנו ניצחה במשחק בשני שערים.|2
If you are tired, you should go to sleep.|אם אתה עייף, כדאי שתלך לישון.|2
I have never eaten sushi before.|מעולם לא אכלתי סושי.|2
He looks happy because he passed the test.|הוא נראה שמח כי הוא עבר את המבחן.|2
We cannot go outside because it is raining.|אנחנו לא יכולים לצאת כי יורד גשם.|2
My brother is learning to play the guitar.|אחי לומד לנגן בגיטרה.|2
Would you like to come to my party?|תרצה לבוא למסיבה שלי?|2
I forgot to bring my lunch to school today.|שכחתי להביא את האוכל לבית הספר היום.|2
Let's meet outside the cinema at six.|בואו ניפגש מחוץ לקולנוע בשש.|2
The film started before we got to the cinema.|הסרט התחיל לפני שהגענו לקולנוע.|3
If I find your keys, I will call you.|אם אמצא את המפתחות שלך, אתקשר אליך.|3
Recycling helps to keep our planet clean.|מיחזור עוזר לשמור על כדור הארץ נקי.|3
The doctor told him to drink more water.|הרופא אמר לו לשתות יותר מים.|3
She was so tired that she fell asleep on the sofa.|היא הייתה כל כך עייפה שהיא נרדמה על הספה.|3
I have not seen my cousins since last summer.|לא ראיתי את בני הדודים שלי מאז הקיץ שעבר.|3
The weather is getting warmer every year.|מזג האוויר נעשה חם יותר משנה לשנה.|3
Unfortunately, the museum was closed when we arrived.|למרבה הצער, המוזיאון היה סגור כשהגענו.|3
He was the youngest player in the team.|הוא היה השחקן הצעיר ביותר בקבוצה.|3
You do not have to pay, because the ticket is free.|אתה לא חייב לשלם, כי הכרטיס חינם.|3
My phone battery died, so I could not call you.|הסוללה של הטלפון שלי נגמרה, אז לא יכולתי להתקשר אליך.|3
Everyone was surprised when the teacher started to sing.|כולם הופתעו כשהמורה התחילה לשיר.|3
The girl who lives next door is my best friend.|הילדה שגרה ליד היא החברה הכי טובה שלי.|3`,
opposites:`wide|narrow|2
deep|shallow|2
thick|thin|2
wet|dry|1
clean|dirty|1
near|far|1
push|pull|1
send|receive|2
increase|decrease|3
succeed|fail|2
forward|backward|2
public|private|3
tight|loose|3
sweet|sour|2
generous|selfish|2
ask|answer|1
rise|fall|2
freeze|melt|2
float|sink|2
victory|defeat|3
ancient|modern|3
shout|whisper|2
long|short|1
above|below|2
smooth|rough|3`,
categories:[
{he:'פירות',w:['banana','grapes','lemon','peach','melon','cherry','pear','plum']},
{he:'חיות',w:['rabbit','horse','monkey','giraffe','zebra','elephant','lion','sheep']},
{he:'חלקי גוף',w:['elbow','shoulder','finger','neck','stomach','ankle','knee','wrist']},
{he:'כלי נגינה',w:['guitar','drum','flute','trumpet','cello','harp','piano','violin']},
{he:'צורות',w:['circle','square','triangle','rectangle','oval','pentagon']},
{he:'ציוד לימודי',w:['ruler','eraser','notebook','pencil','glue','marker','sharpener']},
{he:'רהיטים',w:['sofa','armchair','wardrobe','shelf','desk','bookcase','bed']},
{he:'חודשי השנה',w:['January','March','April','June','July','September','October','December']}
]
};

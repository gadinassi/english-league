"use strict";
/* ============ GRADES 1-3 AND 10-12 ============
   Two new level bands next to the three existing ones:  band 3 = grades 1-3 (first steps),  band 4 = grades 10-12 (advanced).
   Same shapes as the packs (content-pack5.js): vocab "en|he|d", sentences "en|he|d", opposites "a|b|d", grammar, reading, categories,
   merged into VOCAB/GRAMMAR/READING/SENTENCES/OPPOSITES/CATEGORIES[3] and [4]; topics are pushed into TOPICS.
   Loaded after content-topics6.js and before content-custom.js. */
(function(){
const G={};
/* ======================= band 3: grades 1-3 ======================= */
G[3]={
vocab:`one|אחד|1
two|שניים|1
three|שלושה|1
four|ארבעה|1
five|חמישה|1
six|שישה|1
seven|שבעה|1
eight|שמונה|1
nine|תשעה|1
ten|עשרה|1
hello|שלום|1
goodbye|להתראות|1
yes|כן|1
no|לא|1
please|בבקשה|1
thank you|תודה|1
cat|חתול|1
dog|כלב|1
baby|תינוק|1
boy|ילד|1
girl|ילדה|1
red|אדום|1
blue|כחול|1
green|ירוק|1
yellow|צהוב|1
black|שחור|1
white|לבן|1
pink|ורוד|1
brown|חום|1
apple|תפוח|1
banana|בננה|1
milk|חלב|1
water|מים|1
bread|לחם|1
cake|עוגה|1
egg|ביצה|1
cheese|גבינה|1
eye|עין|1
nose|אף|1
mouth|פה|1
ear|אוזן|1
hand|יד|1
foot|כף רגל|1
head|ראש|1
hair|שיער|1
bag|תיק|1
book|ספר|1
pen|עט|1
pencil|עיפרון|1
ruler|סרגל|1
ball|כדור|1
doll|בובה|1
toy|צעצוע|1
kite|עפיפון|1
sun|שמש|1
moon|ירח|1
star|כוכב|1
tree|עץ|1
flower|פרח|1
bird|ציפור|1
fish|דג|1
cow|פרה|1
duck|ברווז|1
frog|צפרדע|1
lion|אריה|1
monkey|קוף|1
bear|דוב|1
car|מכונית|1
bus|אוטובוס|1
bike|אופניים|1
train|רכבת|1
house|בית|1
door|דלת|1
bed|מיטה|1
chair|כיסא|1
school|בית ספר|2
teacher|מורה|2
friend|חבר|2
family|משפחה|2
grandma|סבתא|2
grandpa|סבא|2
hot|חם|2
cold|קר|2
big|גדול|2
small|קטן|2
happy|שמח|2
sad|עצוב|2
tall|גבוה|2
short|נמוך|2
fast|מהיר|2
slow|איטי|2
run|לרוץ|2
jump|לקפוץ|2
walk|ללכת|2
eat|לאכול|2
drink|לשתות|2
sleep|לישון|2
play|לשחק|2
read|לקרוא|2
write|לכתוב|2
sing|לשיר|2
draw|לצייר|2
dance|לרקוד|2
swim|לשחות|2
open|לפתוח|2
close|לסגור|2
sit|לשבת|2
stand|לעמוד|2
pizza|פיצה|2
juice|מיץ|2
soup|מרק|2
rice|אורז|2
chicken|עוף|2
tomato|עגבנייה|2
carrot|גזר|2
potato|תפוח אדמה|2
shirt|חולצה|2
pants|מכנסיים|2
shoes|נעליים|2
hat|כובע|2
dress|שמלה|2
socks|גרביים|2
sea|ים|2
beach|חוף|2
mountain|הר|2
river|נהר|2
snow|שלג|2
wind|רוח|2
cloud|ענן|2
breakfast|ארוחת בוקר|3
lunch|ארוחת צהריים|3
dinner|ארוחת ערב|3
vegetable|ירק|3
fruit|פרי|3
window|חלון|3
kitchen|מטבח|3
bathroom|חדר אמבטיה|3
playground|מגרש משחקים|3
library|ספרייה|3
park|פארק|3
zoo|גן חיות|3
market|שוק|3
shop|חנות|3
doctor|רופא|3
birthday|יום הולדת|3
present|מתנה|3
holiday|חג|3
yesterday|אתמול|3
today|היום|3
tomorrow|מחר|3
always|תמיד|3
never|אף פעם|3
beautiful|יפה|3
delicious|טעים|3
hungry|רעב|3
thirsty|צמא|3
tired|עייף|3
angry|כועס|3
funny|מצחיק|3
clean|נקי|3
dirty|מלוכלך|3`,
grammar:[
{s:'This is ___ apple.',o:['a','an','two'],a:1,d:1,h:'לפני מילה שמתחילה בתנועה (a, e, i, o, u) אומרים an: an apple.'},
{s:'I have ___ cat.',o:['an','a','are'],a:1,d:1,h:'cat מתחילה בעיצור, לכן a cat.'},
{s:'I ___ a boy.',o:['am','is','are'],a:0,d:1,h:'עם I תמיד אומרים am.'},
{s:'She ___ my sister.',o:['am','is','are'],a:1,d:1,h:'עם she (היא) אומרים is.'},
{s:'We ___ friends.',o:['is','am','are'],a:2,d:1,h:'עם we (אנחנו) אומרים are.'},
{s:'The dogs ___ big.',o:['is','are','am'],a:1,d:1,h:'dogs זה רבים, לכן are.'},
{s:'One cat, two ___.',o:['cat','cats','cates'],a:1,d:1,h:'ברבים מוסיפים s: cats.'},
{s:'One box, two ___.',o:['boxs','boxes','box'],a:1,d:2,h:'מילים שנגמרות ב-x מוסיפות es: boxes.'},
{s:'I can ___ fast.',o:['runs','run','running'],a:1,d:1,h:'אחרי can הפועל נשאר רגיל: run.'},
{s:'He ___ swim.',o:['can','cans','is can'],a:0,d:1,h:'can אף פעם לא מקבלת s: he can swim.'},
{s:'The ball is ___ the table.',o:['on','at','to'],a:0,d:1,h:'on = על: על השולחן.'},
{s:'The cat is ___ the bed.',o:['under','up','of'],a:0,d:1,h:'under = מתחת ל: מתחת למיטה.'},
{s:'The fish is ___ the water.',o:['in','on','at'],a:0,d:1,h:'in = בתוך: בתוך המים.'},
{s:'___ is your name?',o:['What','Where','Who is'],a:0,d:1,h:'שואלים על שם עם What: What is your name?'},
{s:'___ is the bag? It is on the chair.',o:['Where','What','How old'],a:0,d:2,h:'שואלים על מקום עם Where.'},
{s:'I ___ pizza.',o:['like','likes','liking'],a:0,d:1,h:'עם I אומרים like בלי s.'},
{s:'My mom ___ cake.',o:['like','likes','liking'],a:1,d:2,h:'עם he / she / mom מוסיפים s: likes.'},
{s:'I ___ like fish.',o:['don\'t','doesn\'t','isn\'t'],a:0,d:2,h:'עם I אומרים don\'t.'},
{s:'There ___ a bird in the tree.',o:['is','are','am'],a:0,d:2,h:'bird זה אחד, לכן There is.'},
{s:'There ___ three dogs.',o:['is','are','am'],a:1,d:2,h:'three dogs זה רבים, לכן There are.'},
{s:'___ is my book.',o:['This','These','Those'],a:0,d:2,h:'this = זה, לדבר אחד וקרוב.'},
{s:'___ are my shoes.',o:['This','These','That'],a:1,d:2,h:'these = אלה, לכמה דברים קרובים.'},
{s:'I ___ five years old.',o:['am','have','has'],a:0,d:2,h:'בגיל אומרים am: I am five.'},
{s:'He ___ a red hat.',o:['have','has','is have'],a:1,d:2,h:'עם he אומרים has.'}
],
reading:[
{t:'My Cat',p:'I have a cat. Her name is Lulu. Lulu is small and white. She likes milk and fish. Lulu sleeps on my bed. I love my cat.',
 q:[{q:'What is the cat\'s name?',o:['Lulu','Lily','Luna'],a:0,d:1},{q:'What colour is the cat?',o:['black','white','brown'],a:1,d:1},{q:'Where does Lulu sleep?',o:['on the chair','under the table','on the bed'],a:2,d:2}]},
{t:'At School',p:'Dani is in grade two. He goes to school by bus. In class he reads and writes. He has a red bag and a blue pencil. At ten o\'clock he eats an apple.',
 q:[{q:'How does Dani go to school?',o:['by bus','by car','on foot'],a:0,d:1},{q:'What colour is his bag?',o:['blue','red','green'],a:1,d:1},{q:'What does he eat at ten o\'clock?',o:['a banana','a sandwich','an apple'],a:2,d:2}]},
{t:'My Family',p:'This is my family. My mom is a teacher. My dad is a doctor. I have one sister and one brother. My sister is six. We play in the park on Saturday.',
 q:[{q:'What is the mom?',o:['a doctor','a teacher','a farmer'],a:1,d:1},{q:'How many brothers does the child have?',o:['one','two','three'],a:0,d:2},{q:'When do they play in the park?',o:['on Monday','on Friday','on Saturday'],a:2,d:2}]},
{t:'The Zoo',p:'Today we go to the zoo. I see a big lion and a tall giraffe. The monkeys jump from tree to tree. A little bird sings. I give the ducks some bread. It is a fun day.',
 q:[{q:'Where do they go today?',o:['to the zoo','to the beach','to school'],a:0,d:1},{q:'What do the monkeys do?',o:['sleep','jump','swim'],a:1,d:2},{q:'What does the child give the ducks?',o:['bread','milk','fish'],a:0,d:2}]}
],
sentences:`I have a red ball.|יש לי כדור אדום.|1
This is my school bag.|זה תיק בית הספר שלי.|1
The cat is on the chair.|החתול על הכיסא.|1
I like apples and bananas.|אני אוהב תפוחים ובננות.|1
She is my best friend.|היא החברה הכי טובה שלי.|1
My dog can run fast.|הכלב שלי יכול לרוץ מהר.|1
Good morning, teacher!|בוקר טוב, המורה!|1
What is your name?|מה שמך?|1
My name is Dana.|קוראים לי דנה.|1
I am seven years old.|אני בן שבע.|1
Can I have some water, please?|אפשר קצת מים, בבקשה?|1
The sun is hot today.|השמש חמה היום.|1
Look at the big tree!|תראו את העץ הגדול!|1
We play in the park.|אנחנו משחקים בפארק.|1
The bird is in the tree.|הציפור על העץ.|1
I eat breakfast at home.|אני אוכל ארוחת בוקר בבית.|2
My mom makes delicious soup.|אמא שלי מכינה מרק טעים.|2
Where is my pencil?|איפה העיפרון שלי?|2
There are three birds on the roof.|יש שלוש ציפורים על הגג.|2
He wears a hat and a blue shirt.|הוא לובש כובע וחולצה כחולה.|2
It is cold. Put on your jacket.|קר. תלבשו מעיל.|2
I do not like spiders.|אני לא אוהב עכבישים.|2
Today is my birthday!|היום יום ההולדת שלי!|2
We go to the beach in summer.|אנחנו הולכים לחוף בקיץ.|2
She can sing and dance.|היא יודעת לשיר ולרקוד.|2
The monkey is eating a banana.|הקוף אוכל בננה.|2
Please open the window.|בבקשה תפתחו את החלון.|2
Tomorrow we go to the zoo.|מחר אנחנו הולכים לגן החיות.|3
My grandma lives in a small house.|סבתא שלי גרה בבית קטן.|3
I never eat my dinner without water.|אני אף פעם לא אוכל ארוחת ערב בלי מים.|3`,
opposites:`big|small|1
hot|cold|1
happy|sad|1
up|down|1
in|out|1
yes|no|1
day|night|1
old|new|1
fast|slow|1
tall|short|1
open|close|1
clean|dirty|2
boy|girl|1
good|bad|1
easy|difficult|2
left|right|2
come|go|1
sit|stand|1
laugh|cry|2
wet|dry|2
full|empty|2
heavy|light|2
start|stop|2
near|far|2
love|hate|2
morning|evening|2`,
categories:[
{he:'צבעים',w:['red','blue','green','yellow','pink','brown','black','white']},
{he:'חיות',w:['cat','dog','lion','monkey','bear','duck','frog','cow']},
{he:'פירות וירקות',w:['apple','banana','carrot','tomato','potato','orange']},
{he:'בגדים',w:['shirt','pants','shoes','hat','dress','socks']},
{he:'חלקי גוף',w:['eye','nose','mouth','ear','hand','foot','head']},
{he:'ציוד לבית ספר',w:['pen','pencil','ruler','book','bag','notebook']},
{he:'כלי תחבורה',w:['car','bus','bike','train','plane','boat']}
]};

/* ======================= band 4: grades 10-12 ======================= */
G[4]={
vocab:`achieve|להשיג|1
benefit|תועלת|1
challenge|אתגר|1
community|קהילה|1
culture|תרבות|1
development|התפתחות|1
environment|סביבה|1
experience|ניסיון|1
opportunity|הזדמנות|1
society|חברה|1
technology|טכנולוגיה|1
education|חינוך|1
government|ממשלה|1
health|בריאות|1
influence|השפעה|1
knowledge|ידע|1
future|עתיד|1
history|היסטוריה|1
journey|מסע|1
improve|לשפר|1
increase|לעלות|1
decrease|לרדת|1
support|לתמוך|1
suggest|להציע|1
prefer|להעדיף|1
protect|להגן|1
popular|פופולרי|1
modern|מודרני|1
important|חשוב|1
necessary|הכרחי|1
dangerous|מסוכן|1
successful|מצליח|1
advantage|יתרון|2
disadvantage|חיסרון|2
attitude|עמדה|2
behaviour|התנהגות|2
belief|אמונה|2
concern|דאגה|2
consequence|תוצאה|2
contribute|לתרום|2
effort|מאמץ|2
evidence|עדות|2
generation|דור|2
independent|עצמאי|2
issue|סוגיה|2
major|עיקרי|2
involve|לערב|2
require|לדרוש|2
reduce|להפחית|2
reveal|לחשוף|2
recommend|להמליץ|2
responsible|אחראי|2
relationship|קשר|2
research|מחקר|2
resource|משאב|2
solution|פתרון|2
struggle|להיאבק|2
survive|לשרוד|2
tend|נוטה|2
volunteer|מתנדב|2
willing|מוכן|2
wealth|עושר|2
access|זכות כניסה|2
reliable|אמין|2
rapid|מהיר מאוד|2
accomplish|להגשים|3
ambitious|שאפתן|3
assume|להניח|3
controversial|שנוי במחלוקת|3
crucial|מכריע|3
demonstrate|להפגין|3
diverse|מגוון|3
eliminate|לבער|3
enhance|לחזק|3
fundamental|יסודי|3
inevitable|בלתי נמנע|3
interpret|לפרש|3
justify|להצדיק|3
mature|בוגר|3
obvious|ברור מאליו|3
overcome|להתגבר|3
perspective|נקודת מבט|3
reluctant|מהסס|3
significant|משמעותי|3
sustainable|בר קיימא|3
tolerate|לסבול|3
vulnerable|פגיע|3
withdraw|לסגת|3
undertake|לקחת על עצמו|3
prejudice|דעה קדומה|3
ethical|מוסרי|3
anxiety|חרדה|3
curiosity|סקרנות|3
determination|נחישות|3
equality|שוויון|3
freedom|חופש|3
privacy|פרטיות|3
awareness|מודעות|3
distinguish|להבחין|3
attempt|ניסיון להשיג|3
maintain|לשמור על|3
potential|פוטנציאל|3
overall|בסך הכול|3
approach|גישה|3
adapt|להסתגל|3
abandon|לנטוש|3
exaggerate|להגזים|3`,
grammar:[
{s:'If I ___ more time, I would travel the world.',o:['had','have','would have'],a:0,d:2,h:'משפט תנאי סוג 2 (דמיוני): if + עבר פשוט, would + פועל.'},
{s:'If she studied harder, she ___ the exam.',o:['would pass','will pass','passed'],a:0,d:2,h:'if + עבר פשוט, בחלק השני would + פועל.'},
{s:'If it rains tomorrow, we ___ at home.',o:['will stay','would stay','stayed'],a:0,d:1,h:'תנאי סוג 1 (אפשרי): if + הווה, will + פועל.'},
{s:'If he had left earlier, he ___ the train.',o:['would have caught','would catch','had caught'],a:0,d:3,h:'תנאי סוג 3 (על העבר): if + past perfect, would have + p.p.'},
{s:'If we ___ the map, we would not have got lost.',o:['had taken','took','would take'],a:0,d:3,h:'תנאי סוג 3: if + had + p.p.'},
{s:'The bridge ___ in 1998.',o:['was built','built','is building'],a:0,d:2,h:'סביל בעבר: was / were + צורה שלישית של הפועל.'},
{s:'English ___ all over the world.',o:['is spoken','speaks','is speaking'],a:0,d:1,h:'סביל בהווה: is / are + צורה שלישית.'},
{s:'The letters ___ by the secretary tomorrow.',o:['will be sent','will send','are sent'],a:0,d:2,h:'סביל בעתיד: will be + צורה שלישית.'},
{s:'The new law has already ___ approved by parliament.',o:['been','being','be'],a:0,d:3,h:'סביל ב-present perfect: has / have + been + צורה שלישית.'},
{s:'She said that she ___ tired.',o:['was','is','be'],a:0,d:2,h:'בדיבור עקיף אחרי said בעבר, הזמן "זז אחורה": is הופך ל-was.'},
{s:'He asked me where I ___.',o:['lived','do live','live'],a:0,d:2,h:'בדיבור עקיף של שאלה משתמשים בסדר של משפט רגיל ובעבר: where I lived.'},
{s:'"I will help you," he said. He said he ___ help me.',o:['would','will','is going'],a:0,d:2,h:'will הופך ל-would בדיבור עקיף.'},
{s:'The woman ___ lives next door is a doctor.',o:['who','which','whose'],a:0,d:1,h:'who מתייחס לבני אדם: the woman who.'},
{s:'The book ___ I bought yesterday is great.',o:['which','who','whose'],a:0,d:1,h:'which מתייחס לחפצים: the book which.'},
{s:'He is the man ___ car was stolen.',o:['whose','who','which'],a:0,d:2,h:'whose = ששייך ל: the man whose car.'},
{s:'This is the town ___ I was born.',o:['where','which','whose'],a:0,d:2,h:'where מתייחס למקום.'},
{s:'I wish I ___ more free time.',o:['had','have','would have'],a:0,d:2,h:'wish על ההווה: עבר פשוט, כי המצב לא אמיתי.'},
{s:'If only I ___ studied last night!',o:['had','have','would'],a:0,d:3,h:'משאלה על העבר: if only + had + p.p.'},
{s:'___ it was raining, we went out.',o:['Although','Despite','Because'],a:0,d:2,h:'although פותח משפט שלם (נושא + פועל) ומביע ניגוד.'},
{s:'___ the rain, we went out.',o:['Despite','Although','Because'],a:0,d:2,h:'despite בא לפני שם עצם (the rain), ומביע ניגוד.'},
{s:'He was ill. ___, he went to work.',o:['However','Therefore','Moreover'],a:0,d:3,h:'however = אולם, מציג ניגוד בין שני משפטים.'},
{s:'She studied a lot. ___, she passed with a high mark.',o:['Therefore','However','Although'],a:0,d:3,h:'therefore = לכן, מציג תוצאה.'},
{s:'He must ___ the answer, because he looks so happy.',o:['know','knows','knowing'],a:0,d:2,h:'must + פועל רגיל, וכאן מביע ודאות כמעט מלאה.'},
{s:'She is looking forward to ___ you.',o:['seeing','see','saw'],a:0,d:3,h:'to כאן היא מילת יחס (look forward to), ולכן אחריה צורת -ing.'},
{s:'I suggest that he ___ a doctor.',o:['see','sees','saw'],a:0,d:3,h:'אחרי suggest that משתמשים בפועל הבסיסי: he see.'},
{s:'The more you practise, ___ you become.',o:['the better','better','the best'],a:0,d:3,h:'מבנה the more... the better: השוואה כפולה.'}
],
reading:[
{t:'Social Media and Teenagers',p:'Many teenagers spend more than three hours a day on social media. On the one hand, it helps them stay in touch with friends and learn about the world. On the other hand, some studies show that too much screen time can harm sleep and concentration. Experts therefore recommend setting clear limits and switching off phones an hour before bed.',
 q:[{q:'How much time do many teenagers spend on social media?',o:['more than three hours a day','one hour a week','about ten minutes a day'],a:0,d:1},{q:'What can too much screen time harm, according to some studies?',o:['sleep and concentration','eyesight only','friendships only'],a:0,d:2},{q:'What do experts recommend?',o:['Setting limits and turning off phones before bed','Stopping all technology forever','Using phones more at night'],a:0,d:2}]},
{t:'Plastic in the Sea',p:'Every year, millions of tonnes of plastic end up in the oceans. Sea animals often mistake it for food, and many of them become ill or die. Scientists warn that plastic breaks into tiny pieces that never fully disappear. Although cleaning the sea is difficult, reducing the amount of plastic we use is something everyone can do.',
 q:[{q:'Why do sea animals suffer from plastic?',o:['They mistake it for food','They cannot swim around it','It makes the water too warm'],a:0,d:2},{q:'What happens to plastic in the sea?',o:['It breaks into tiny pieces that stay','It disappears quickly','It turns into sand'],a:0,d:2},{q:'What can everyone do?',o:['Use less plastic','Clean the whole ocean','Stop eating fish'],a:0,d:1}]},
{t:'The Value of Volunteering',p:'Last summer, Maya volunteered at an animal shelter for six weeks. At first she was nervous, but she soon learned how to feed and wash the dogs. She says the experience made her more responsible and more confident. "I thought I would be the one helping," she explains, "but in fact the dogs helped me just as much."',
 q:[{q:'How long did Maya volunteer?',o:['six weeks','six months','one week'],a:0,d:1},{q:'How did Maya feel at first?',o:['nervous','bored','angry'],a:0,d:1},{q:'What does Maya mean by "the dogs helped me just as much"?',o:['She also gained a lot from the experience','The dogs did her homework','The dogs paid her'],a:0,d:3}]},
{t:'Sleep and Success',p:'Research shows that teenagers need between eight and ten hours of sleep each night. However, many get far less because of homework, hobbies and late-night screens. Students who sleep well tend to remember information better and make fewer mistakes. It is clear that sacrificing sleep for extra study hours is rarely a good strategy.',
 q:[{q:'How many hours of sleep do teenagers need?',o:['eight to ten','four to six','twelve to fourteen'],a:0,d:1},{q:'Why do many teenagers sleep less than they need?',o:['Homework, hobbies and late-night screens','Their schools start too late','They are not tired'],a:0,d:2},{q:'What is the writer\'s conclusion?',o:['Giving up sleep to study more is usually a bad idea','Students should study all night','Sleep is not important'],a:0,d:3}]}
],
sentences:`Technology has changed the way we communicate.|הטכנולוגיה שינתה את הדרך שבה אנחנו מתקשרים.|2
Many young people are concerned about the environment.|הרבה צעירים מודאגים מהסביבה.|2
Education gives us the opportunity to improve our lives.|חינוך נותן לנו הזדמנות לשפר את חיינו.|2
She is determined to achieve her goals.|היא נחושה להשיג את מטרותיה.|2
The government plans to reduce air pollution.|הממשלה מתכננת להפחית את זיהום האוויר.|2
It is important to protect our privacy online.|חשוב להגן על הפרטיות שלנו ברשת.|2
He apologised for his behaviour at the party.|הוא התנצל על התנהגותו במסיבה.|2
Despite the difficulties, they never gave up.|למרות הקשיים, הם אף פעם לא ויתרו.|3
Although the exam was hard, most students passed.|למרות שהבחינה הייתה קשה, רוב התלמידים עברו.|3
If I were you, I would accept the offer.|אם הייתי במקומך, הייתי מקבל את ההצעה.|3
The more we learn, the more we realise how little we know.|ככל שאנחנו לומדים יותר, אנחנו מבינים כמה מעט אנחנו יודעים.|3
The film, which was directed by a young woman, won an award.|הסרט, שביימה אישה צעירה, זכה בפרס.|3
Volunteering helps young people develop a sense of responsibility.|התנדבות עוזרת לצעירים לפתח תחושת אחריות.|3
Scientists have discovered a possible solution to the problem.|מדענים גילו פתרון אפשרי לבעיה.|3
Social media can have both positive and negative effects.|לרשתות החברתיות יכולות להיות השפעות חיוביות ושליליות.|3
She had never felt so nervous before her interview.|היא מעולם לא הרגישה כל כך לחוצה לפני הראיון שלה.|3
I wish I had more time to read for pleasure.|הלוואי שהיה לי יותר זמן לקרוא להנאתי.|3
The results of the research were surprising.|תוצאות המחקר היו מפתיעות.|2
Young people tend to adapt quickly to new technology.|צעירים נוטים להסתגל במהירות לטכנולוגיה חדשה.|3
A healthy lifestyle requires effort and discipline.|אורח חיים בריא דורש מאמץ ומשמעת.|3
Equality and freedom are basic values in a democracy.|שוויון וחופש הם ערכי יסוד בדמוקרטיה.|3
The company has been working on a sustainable product.|החברה עובדת על מוצר בר קיימא.|3
You should not exaggerate your problems.|לא כדאי להגזים בבעיות שלך.|2
After a long journey, they finally reached the village.|אחרי מסע ארוך הם הגיעו סוף סוף לכפר.|2
It is obvious that he is telling the truth.|ברור מאליו שהוא דובר אמת.|3
Reading widens our knowledge and our perspective.|קריאה מרחיבה את הידע ואת נקודת המבט שלנו.|3
He was unwilling to take the risk.|הוא לא היה מוכן לקחת את הסיכון.|3
The teacher recommended that she read the book twice.|המורה המליצה לה לקרוא את הספר פעמיים.|3
Many species are in danger of disappearing.|מינים רבים בסכנת היעלמות.|2
They decided to undertake a new project.|הם החליטו לקחת על עצמם פרויקט חדש.|3
We must overcome our fears in order to grow.|עלינו להתגבר על הפחדים שלנו כדי לצמוח.|3`,
opposites:`advantage|disadvantage|2
increase|decrease|1
success|failure|1
accept|reject|2
ancient|modern|2
generous|selfish|2
optimistic|pessimistic|3
major|minor|2
rapid|gradual|3
vague|precise|3
include|exclude|2
expand|shrink|3
create|destroy|2
encourage|discourage|2
permanent|temporary|2
victory|defeat|2
guilty|innocent|3
strengthen|weaken|2
arrive|depart|2
voluntary|compulsory|3
abundant|scarce|3
cautious|reckless|3
ignore|notice|2
praise|criticise|2`,
categories:[
{he:'סביבה ואקולוגיה',w:['pollution','recycling','climate','energy','wildlife','landfill','emissions']},
{he:'טכנולוגיה ותקשורת',w:['software','internet','device','network','download','password','algorithm']},
{he:'חינוך ולימודים',w:['curriculum','lecture','degree','scholarship','graduate','tutor','campus']},
{he:'בריאות',w:['nutrition','exercise','symptom','diagnosis','recovery','stress','therapy']},
{he:'חברה וקהילה',w:['volunteer','charity','neighbour','citizen','tradition','minority','festival']},
{he:'תחושות ותכונות',w:['anxiety','curiosity','ambition','patience','loyalty','jealousy','confidence']},
{he:'עבודה וקריירה',w:['salary','interview','employer','profession','career','colleague','promotion']}
]};

/* ---------- merge (same rules as content-pack5.js) ---------- */
[3,4].forEach(b=>{
  const x=G[b];
  const en=new Set(VOCAB[b].map(w=>w.en.toLowerCase())),he=new Set(VOCAB[b].map(w=>w.he));
  x.vocab.trim().split('\n').forEach(l=>{const[e,h,d]=l.split('|').map(s=>s.trim());if(!e||!h||!(+d>=1&&+d<=3))return;if(en.has(e.toLowerCase())||he.has(h))return;VOCAB[b].push({en:e,he:h,d:+d});en.add(e.toLowerCase());he.add(h)});
  x.grammar.forEach(g=>{if(g&&g.s&&Array.isArray(g.o)&&g.o.length>=2&&g.a>=0&&g.a<g.o.length&&!GRAMMAR[b].some(y=>y.s===g.s))GRAMMAR[b].push(g)});
  x.reading.forEach(r=>{if(r&&r.t&&r.p&&Array.isArray(r.q)&&r.q.length&&!READING[b].some(y=>y.t===r.t))READING[b].push(r)});
  const have=new Set(SENTENCES[b].map(s=>s.en));
  x.sentences.trim().split('\n').forEach(l=>{const[e,h,d]=l.split('|').map(s=>s.trim());if(!e||!h||have.has(e))return;SENTENCES[b].push({en:e,he:h,d:+d||2});have.add(e)});
  const used=new Set(OPPOSITES[b].flatMap(y=>[y.a.toLowerCase(),y.o.toLowerCase()]));
  x.opposites.trim().split('\n').forEach(l=>{const[a,o,d]=l.split('|').map(s=>s.trim());if(!a||!o)return;if(used.has(a.toLowerCase())||used.has(o.toLowerCase()))return;OPPOSITES[b].push({a,o,d:+d||2});used.add(a.toLowerCase());used.add(o.toLowerCase())});
  x.categories.forEach(c=>{if(c.w.length>=5&&!CATEGORIES[b].some(y=>y.he===c.he))CATEGORIES[b].push({he:c.he,w:c.w})});
});
})();

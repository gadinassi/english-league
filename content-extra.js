"use strict";
/* More learning material. Loaded after content.js and merged into VOCAB, GRAMMAR and READING.
   Add new words here as: english|hebrew|difficulty (1 easy, 2 medium, 3 hard). */
(function(){
const EXTRA_VOCAB=[
`pig|חזיר|1
sheep|כבשה|1
duck|ברווז|1
lion|אריה|1
monkey|קוף|1
nose|אף|1
mouth|פה|1
ear|אוזן|1
hair|שיער|1
tree|עץ|1
flower|פרח|1
cake|עוגה|1
juice|מיץ|1
hat|כובע|1
shoe|נעל|1
shirt|חולצה|1
bag|תיק|1
box|קופסה|1
toy|צעצוע|1
baby|תינוק|1
sing|לשיר|2
dance|לרקוד|2
jump|לקפוץ|2
walk|ללכת|2
cook|לבשל|2
draw|לצייר|2
cheese|גבינה|2
rice|אורז|2
soup|מרק|2
sandwich|כריך|2
clean|נקי|2
dirty|מלוכלך|2
new|חדש|2
tall|גבוה|2
short|נמוך|2
Sunday|יום ראשון|3
Tuesday|יום שלישי|3
Wednesday|יום רביעי|3
Thursday|יום חמישי|3
Saturday|שבת|3
spring|אביב|3
autumn|סתיו|3
uncle|דוד|3
aunt|דודה|3
cousin|בן דוד|3
classroom|כיתה|3
homework|שיעורי בית|3
umbrella|מטרייה|3
butterfly|פרפר|3
giraffe|ג׳ירפה|3
beautiful|יפה|3
strong|חזק|3
thirsty|צמא|3
favourite|אהוב|3`,
`ride|לרכוב|1
catch|לתפוס|1
throw|לזרוק|1
wash|לרחוץ|1
help|לעזור|1
start|להתחיל|1
finish|לסיים|1
early|מוקדם|1
late|מאוחר|1
easy|קל|1
difficult|קשה|1
sometimes|לפעמים|1
usually|בדרך כלל|1
office|משרד|1
airport|שדה תעופה|1
station|תחנה|1
ticket|כרטיס|1
famous|מפורסם|2
strange|מוזר|2
lucky|בר מזל|2
empty|ריק|2
full|מלא|2
weekend|סוף שבוע|2
desert|מדבר|2
forest|יער|2
village|כפר|2
guest|אורח|2
tourist|תייר|2
mistake|טעות|2
message|הודעה|2
arrive|להגיע|2
choose|לבחור|2
laugh|לצחוק|2
cry|לבכות|2
polite|מנומס|3
rude|גס רוח|3
proud|גאה|3
accident|תאונה|3
adventure|הרפתקה|3
competition|תחרות|3
prize|פרס|3
receive|לקבל|3
return|להחזיר|3
prepare|להכין|3
complain|להתלונן|3
apologize|להתנצל|3
suddenly|פתאום|3
probably|כנראה|3
finally|לבסוף|3
during|במהלך|3
without|בלי|3
across|מעבר ל...|3`,
`technology|טכנולוגיה|1
health|בריאות|1
education|חינוך|1
culture|תרבות|1
nature|טבע|1
climate|אקלים|1
population|אוכלוסייה|1
resource|משאב|1
waste|פסולת|1
recycle|למחזר|1
explore|לחקור|1
discover|לגלות|1
create|ליצור|1
communicate|לתקשר|1
purpose|מטרה|1
result|תוצאה|1
method|שיטה|1
skill|מיומנות|1
attitude|גישה|2
confidence|ביטחון עצמי|2
independent|עצמאי|2
generous|נדיב|2
efficient|יעיל|2
temporary|זמני|2
permanent|קבוע|2
global|עולמי|2
local|מקומי|2
gradually|בהדרגה|2
benefit|תועלת|2
damage|נזק|2
threat|איום|2
survive|לשרוד|2
estimate|להעריך|2
predict|לחזות|2
argue|להתווכח|2
persuade|לשכנע|2
admit|להודות|2
controversial|שנוי במחלוקת|3
inevitable|בלתי נמנע|3
sustainable|בר קיימא|3
ambiguous|דו-משמעי|3
emphasize|להדגיש|3
acknowledge|להכיר ב...|3
nevertheless|אף על פי כן|3
furthermore|יתר על כן|3
as a result|כתוצאה מכך|3
come up with|להעלות (רעיון)|3
run out of|להיגמר ל...|3
put off|לדחות|3
look up|לחפש (במילון)|3
get along with|להסתדר עם|3
turn down|לסרב|3
break down|להתקלקל|3`];

const EXTRA_GRAMMAR=[
[{s:'Where ___ you from?',o:['is','are','am'],a:1,d:1,h:'עם you משתמשים ב-are.'},
{s:'Can you ___ me?',o:['help','helps','helping'],a:0,d:1,h:'אחרי can בא הפועל בצורת הבסיס.'},
{s:"I ___ breakfast at seven o'clock.",o:['eat','eats','eating'],a:0,d:1,h:'עם I הפועל בלי s.'},
{s:'___ are you? I am ten.',o:['How old','How many','What'],a:0,d:2,h:'How old = בן כמה.'},
{s:'Dan and I ___ friends.',o:['is','are','am'],a:1,d:2,h:'Dan and I = we, ולכן are.'},
{s:'Those ___ my books.',o:['is','are','am'],a:1,d:2,h:'those = אלה (רבים), ולכן are.'},
{s:"This is my ___ bag.",o:["sisters","sister's","sister"],a:1,d:3,h:"'s מסמן שייכות: התיק של אחותי."},
{s:"She ___ like milk.",o:["don't","doesn't","isn't"],a:1,d:3,h:"בשלילה עם he / she / it משתמשים ב-doesn't."}],
[{s:'We went to the beach ___ Saturday.',o:['in','on','at'],a:1,d:1,h:'עם ימים בשבוע משתמשים ב-on.'},
{s:'My brother is ___ than me.',o:['old','older','oldest'],a:1,d:1,h:'השוואה בין שניים: er + than.'},
{s:'Who ___ the window yesterday?',o:['break','broke','broken'],a:1,d:1,h:'yesterday = עבר. העבר של break הוא broke.'},
{s:'I was tired, ___ I went to bed early.',o:['because','so','but'],a:1,d:2,h:'so = ולכן (תוצאה).'},
{s:"She can't come ___ she is sick.",o:['so','because','but'],a:1,d:2,h:'because = כי (סיבה).'},
{s:'There are ___ people in the park.',o:['much','a lot of','any'],a:1,d:2,h:'a lot of = הרבה, מתאים גם לדברים שסופרים.'},
{s:'Have you ever ___ to Eilat?',o:['be','was','been'],a:2,d:3,h:'Present Perfect: have + V3. הצורה השלישית של be היא been.'},
{s:"I'm going ___ visit my aunt.",o:['to','for','at'],a:0,d:3,h:'be going to + פועל = מתכוון ל...'}],
[{s:'It is ___ cold to swim today.',o:['enough','too','very'],a:1,d:1,h:'too + תואר + to = יותר מדי בשביל.'},
{s:'The bridge ___ built in 1990.',o:['is','was','were'],a:1,d:1,h:'סביל בעבר ביחיד: was + V3.'},
{s:'This is the house ___ I grew up.',o:['which','who','where'],a:2,d:1,h:'where מתייחס למקום.'},
{s:'She told me that she ___ tired.',o:['is','was','be'],a:1,d:2,h:'דיבור עקיף: is זז אחורה ל-was.'},
{s:'Unless you hurry, you ___ miss the bus.',o:['will','would',"won't"],a:0,d:2,h:'unless = אם לא. תנאי ראשון עם will.'},
{s:'The film was ___ boring that I fell asleep.',o:['such','so','too'],a:1,d:2,h:'so + תואר + that = כל כך ... ש...'},
{s:'If I had studied, I ___ passed the test.',o:['would have','will have','would'],a:0,d:3,h:'תנאי שלישי: If + had + V3, would have + V3.'},
{s:'He suggested ___ a taxi.',o:['take','taking','to taking'],a:1,d:3,h:'אחרי suggest בא פועל עם ing.'},
{s:"I'd rather ___ at home tonight.",o:['stay','staying','to stay'],a:0,d:3,h:"אחרי would rather בא הפועל בצורת הבסיס."}]];

const EXTRA_READING=[
[{t:'My Cat',p:'I have a cat. Her name is Mimi. She is white and small. Mimi likes milk and fish. She sleeps on my bed.',
q:[{q:'What colour is Mimi?',o:['Black','White','Brown'],a:1,d:1},
{q:'What does Mimi like?',o:['Milk and fish','Bread and eggs','Apples'],a:0,d:1},
{q:'Where does Mimi sleep?',o:['On my bed','In the garden','On the chair'],a:0,d:2}]},
{t:'At School',p:'Ben is in the fourth grade. He goes to school by bus. His teacher is Mrs. Cohen. Ben likes English and sport. After school, he plays football with his friends.',
q:[{q:'How does Ben go to school?',o:['By car','By bus','On foot'],a:1,d:2},
{q:'What does Ben do after school?',o:['He reads books','He plays football','He sleeps'],a:1,d:2},
{q:'What grade is Ben in?',o:['The third grade','The fourth grade','The fifth grade'],a:1,d:3}]},
{t:'A Day at the Zoo',p:'On Friday, Lia and her father went to the zoo. They saw elephants, monkeys and a big lion. The monkeys were very funny. Lia ate an ice cream. She was happy but tired at the end of the day.',
q:[{q:'When did they go to the zoo?',o:['On Friday','On Monday','On Sunday'],a:0,d:2},
{q:'Which animals were funny?',o:['The lions','The monkeys','The elephants'],a:1,d:3},
{q:'How did Lia feel at the end of the day?',o:['Sad and hungry','Happy but tired','Angry'],a:1,d:3}]}],
[{t:'The Lost Phone',p:"Yesterday, Omer lost his phone on the way home from school. He looked everywhere but couldn't find it. In the evening, a neighbour knocked on the door. She had found the phone in the park and saw Omer's photo on the screen. Omer was very grateful and gave her a box of chocolates.",
q:[{q:'Where did the neighbour find the phone?',o:['At school','In the park','On the bus'],a:1,d:2},
{q:'How did Omer thank her?',o:['He gave her chocolates','He gave her money','He sent her a message'],a:0,d:2},
{q:"The word 'grateful' means:",o:['אסיר תודה','כועס','עייף'],a:0,d:3}]},
{t:'A Healthy Breakfast',p:'Doctors say that breakfast is the most important meal of the day. Children who eat breakfast usually have more energy and find it easier to concentrate in class. A healthy breakfast can include eggs, bread, cheese, fruit or yogurt. Sweet cereals and fizzy drinks are not a good choice.',
q:[{q:'Why is breakfast important?',o:['It gives energy for the day','It is cheap','It is sweet'],a:0,d:1},
{q:'Which one is NOT a good choice for breakfast?',o:['Fruit','Yogurt','Fizzy drinks'],a:2,d:2}]}],
[{t:'Bees in Danger',p:'Bees are small, but they play a huge role in our lives. About a third of the food we eat depends on pollination, mostly by bees. In recent years, bee populations have been falling because of pesticides, disease and the loss of wild flowers. Some cities now encourage residents to plant flowers on balconies and rooftops to help bees survive.',
q:[{q:'Why are bees important?',o:['They make the air cleaner','They pollinate much of our food','They eat pests'],a:1,d:1},
{q:'What is one reason bees are disappearing?',o:['Too many flowers','Pesticides','Cold winters only'],a:1,d:2},
{q:'What are some cities doing?',o:['Encouraging people to plant flowers','Banning honey','Building bee factories'],a:0,d:3}]},
{t:'Learning a Language',p:'Research shows that learning a second language does more than help you travel. It can improve memory, problem-solving skills and even creativity. Although children often pick up languages more easily, adults can also become fluent if they practise regularly. Experts recommend short daily practice rather than long sessions once a week.',
q:[{q:'What can learning a language improve?',o:['Only travel plans','Memory and problem-solving','Eyesight'],a:1,d:2},
{q:'What do experts recommend?',o:['Long weekly sessions','Short daily practice','Learning only as a child'],a:1,d:2},
{q:"The word 'fluent' means:",o:['שוטף (בשפה)','מבולבל','איטי'],a:0,d:3}]}]];

EXTRA_VOCAB.forEach((raw,b)=>{
  const have=new Set(VOCAB[b].map(w=>w.en.toLowerCase()));
  raw.trim().split('\n').forEach(l=>{const[en,he,d]=l.split('|');if(en&&!have.has(en.toLowerCase())){VOCAB[b].push({en,he,d:+d});have.add(en.toLowerCase())}});
});
EXTRA_GRAMMAR.forEach((list,b)=>GRAMMAR[b].push(...list));
EXTRA_READING.forEach((list,b)=>READING[b].push(...list));
})();

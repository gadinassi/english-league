"use strict";
/* Third content pack (Dec 2026). Loaded after content-modes.js and merged into
   VOCAB, GRAMMAR, READING, SENTENCES, OPPOSITES and CATEGORIES.
   The merge skips anything that would make a question ambiguous:
   a word already in the band, a Hebrew meaning already used by another word,
   an opposite pair that shares a word with an existing pair, and category words
   that already belong to another category. */
(function(){
const MORE_VOCAB=[
`cow|פרה|1
frog|צפרדע|1
hand|יד|1
eye|עין|1
ear|אוזן|1
hat|כובע|1
shoe|נעל|1
bag|תיק|1
cake|עוגה|1
banana|בננה|1
cheese|גבינה|1
tree|עץ|1
flower|פרח|1
moon|ירח|1
star|כוכב|1
toy|צעצוע|1
bed|מיטה|1
cup|כוס|1
pink|ורוד|1
baby|תינוק|1
uncle|דוד|2
aunt|דודה|2
lunch|ארוחת צהריים|2
picture|תמונה|2
computer|מחשב|2
bicycle|אופניים|2
shirt|חולצה|2
dress|שמלה|2
clean|נקי|2
dirty|מלוכלך|2
open|פתוח|2
heavy|כבד|2
strong|חזק|2
funny|מצחיק|2
sing|לשיר|2
dance|לרקוד|2
jump|לקפוץ|2
climb|לטפס|2
cook|לבשל|2
butterfly|פרפר|3
tomato|עגבנייה|3
potato|תפוח אדמה|3
sandwich|כריך|3
umbrella|מטרייה|3
classroom|כיתה|3
playground|מגרש משחקים|3
holiday|חג|3
present|מתנה|3
beautiful|יפה|3
favourite|אהוב ביותר|3
thirsty|צמא|3
clever|חכם|3
brave|אמיץ|3
wash|לשטוף|3
listen|להקשיב|3
answer|לענות|3`,
`village|כפר|1
forest|יער|1
desert|מדבר|1
lake|אגם|1
bridge|גשר|1
street|רחוב|1
ticket|כרטיס|1
money|כסף|1
coat|מעיל|1
pilot|טייס|1
nurse|אחות (בבית חולים)|1
farmer|חקלאי|1
storm|סערה|1
wind|רוח|1
map|מפה|1
win|לנצח|1
lose|להפסיד|1
arrive|להגיע|1
leave|לעזוב|1
museum|מוזיאון|2
station|תחנה|2
airport|שדה תעופה|2
newspaper|עיתון|2
message|הודעה|2
summer camp|קייטנה|2
lucky|בר מזל|2
lazy|עצלן|2
polite|מנומס|2
proud|גאה|2
popular|פופולרי|2
modern|מודרני|2
choose|לבחור|2
carry|לסחוב|2
hurry|למהר|2
laugh|לצחוק|2
cry|לבכות|2
wait|לחכות|2
usually|בדרך כלל|2
sometimes|לפעמים|2
adventure|הרפתקה|3
competition|תחרות|3
celebrate|לחגוג|3
improve|לשפר|3
prepare|להכין|3
protect|להגן|3
discover|לגלות|3
continue|להמשיך|3
nervous|לחוץ|3
honest|כן, ישר|3
famous|מפורסם|3
strange|מוזר|3
comfortable|נוח|3
probably|כנראה|3
suddenly|פתאום|3
through|דרך (מעבר)|3
against|נגד|3
during|במשך|3`,
`opportunity|הזדמנות|1
advantage|יתרון|1
disadvantage|חיסרון|1
solution|פתרון|1
decision|החלטה|1
community|קהילה|1
government|ממשלה|1
technology|טכנולוגיה|1
education|חינוך|1
research|מחקר|1
increase|לעלות, להגדיל|1
reduce|להפחית|1
achieve|להשיג|2
require|לדרוש|2
avoid|להימנע|2
consider|לשקול|2
suggest|להציע|2
encourage|לעודד|2
compare|להשוות|2
support|לתמוך|2
influence|השפעה|2
behaviour|התנהגות|2
attitude|גישה, יחס|2
evidence|ראיה, הוכחה|2
purpose|מטרה|2
reliable|אמין|2
obvious|ברור, מובן מאליו|2
essential|הכרחי|2
significant|משמעותי|2
temporary|זמני|2
permanent|קבוע|2
independent|עצמאי|3
responsible|אחראי|3
efficient|יעיל|3
sufficient|מספיק|3
consequence|תוצאה, השלכה|3
investigate|לחקור|3
emphasize|להדגיש|3
predict|לחזות|3
participate|להשתתף|3
contribute|לתרום|3
challenge|אתגר|3
resource|משאב|3
generation|דור|3
nevertheless|למרות זאת|3
therefore|לכן|3
whereas|בעוד ש...|3
despite|למרות|3
gradually|בהדרגה|3`];

const MORE_GRAMMAR=[
[{s:'It ___ a big house.',o:['is','are','am'],a:0,d:1,h:'עם it משתמשים ב-is.'},
{s:'We ___ happy today.',o:['is','are','am'],a:1,d:1,h:'עם we משתמשים ב-are.'},
{s:'I see ___ elephant.',o:['a','an','two'],a:1,d:1,h:'elephant מתחילה בתנועה, ולכן an.'},
{s:'The cat is ___ the box.',o:['in','on','at'],a:0,d:1,h:'in = בתוך.'},
{s:'He ___ two brothers.',o:['have','has','is'],a:1,d:1,h:'עם he משתמשים ב-has.'},
{s:'___ is my dog? It is in the garden.',o:['What','Where','Who'],a:1,d:2,h:'Where = איפה.'},
{s:'I have three ___.',o:['box','boxs','boxes'],a:2,d:2,h:'מילה שנגמרת ב-x מקבלת es ברבים.'},
{s:'They ___ in the pool now.',o:['swim','are swimming','swims'],a:1,d:2,h:'now = עכשיו, ולכן are + ing.'},
{s:'Is this ___ pen? Yes, it is mine.',o:['you','your','yours'],a:1,d:2,h:'your = שלך, לפני שם עצם.'},
{s:'My sister ___ to school by bike.',o:['go','goes','going'],a:1,d:2,h:'my sister = she, ולכן goes.'},
{s:'There ___ a cat on the bed.',o:['is','are','be'],a:0,d:3,h:'There is ליחיד.'},
{s:'I ___ swim. I am afraid of the water.',o:["can't","don't","isn't"],a:0,d:3,h:"can't = לא יכול."},
{s:'Two ___ are playing in the park.',o:['child','childs','children'],a:2,d:3,h:'הרבים של child הוא children (חריג).'},
{s:'___ you like ice cream?',o:['Are','Do','Does'],a:1,d:3,h:'שאלה עם you בהווה פשוט מתחילה ב-Do.'},
{s:'This book is ___. It belongs to me.',o:['my','mine','me'],a:1,d:3,h:'mine = שלי, כשאין אחריו שם עצם.'}],
[{s:'She ___ a letter last night.',o:['writes','wrote','written'],a:1,d:1,h:'last night = עבר. העבר של write הוא wrote.'},
{s:'Elephants are ___ than dogs.',o:['big','bigger','biggest'],a:1,d:1,h:'השוואה: big → bigger (מכפילים את g).'},
{s:'We ___ go to the cinema tonight.',o:['are going to','went','goes'],a:0,d:1,h:'תוכנית לעתיד: be going to.'},
{s:'I ___ my keys. I can’t find them!',o:['lose','have lost','losing'],a:1,d:1,h:'תוצאה שמורגשת עכשיו: Present Perfect.'},
{s:'Did she ___ to the party?',o:['come','came','comes'],a:0,d:1,h:'אחרי did הפועל בצורת הבסיס.'},
{s:'This is the ___ film I have ever seen.',o:['funny','funnier','funniest'],a:2,d:2,h:'the + est = הכי. funny → funniest.'},
{s:'How ___ water do you drink every day?',o:['many','much','lot'],a:1,d:2,h:'water אי אפשר לספור, ולכן much.'},
{s:'You ___ talk in the library.',o:["mustn't","don't have","needn't to"],a:0,d:2,h:"mustn't = אסור."},
{s:'I was walking home when it ___ to rain.',o:['started','was starting','starts'],a:0,d:2,h:'הפעולה הקצרה שקטעה את הארוכה: Past Simple.'},
{s:'Would you like ___ tea?',o:['any','some','many'],a:1,d:2,h:'בהצעה מנומסת משתמשים ב-some.'},
{s:'I have ___ finished my homework.',o:['yet','just','ago'],a:1,d:3,h:'just = הרגע, בא בין have לפועל.'},
{s:'He is not ___ tall as his father.',o:['so','as','than'],a:1,d:3,h:'as ... as = באותה מידה.'},
{s:'She has worked here ___ five years.',o:['since','for','from'],a:1,d:3,h:'for + משך זמן.'},
{s:'If you heat ice, it ___.',o:['melts','melted','will melted'],a:0,d:3,h:'עובדה מדעית (תנאי אפס): If + הווה, הווה.'},
{s:'Everybody ___ the new teacher.',o:['like','likes','are liking'],a:1,d:3,h:'everybody נחשב יחיד, ולכן likes.'}],
[{s:'The new school ___ next year.',o:['will build','will be built','builds'],a:1,d:1,h:'סביל בעתיד: will be + V3.'},
{s:'She is the girl ___ bike was stolen.',o:['who','whose','which'],a:1,d:1,h:'whose = ש... שלו/שלה (שייכות).'},
{s:'I would have come if you ___ me.',o:['asked','had asked','would ask'],a:1,d:1,h:'תנאי שלישי: If + had + V3.'},
{s:'He denied ___ the money.',o:['to take','taking','take'],a:1,d:2,h:'אחרי deny בא פועל עם ing.'},
{s:'She managed ___ the exam.',o:['passing','to pass','pass'],a:1,d:2,h:'אחרי manage בא to + פועל.'},
{s:'Hardly ___ arrived when it started to rain.',o:['we had','had we','we have'],a:1,d:3,h:'אחרי Hardly בתחילת משפט הופכים את הסדר: had we.'},
{s:'The book, ___ was written in 1950, is still popular.',o:['that','which','who'],a:1,d:2,h:'בפסוקית עם פסיקים משתמשים ב-which, לא that.'},
{s:'You had better ___ now, or you will be late.',o:['leave','to leave','leaving'],a:0,d:2,h:'had better + צורת הבסיס.'},
{s:'He asked me ___ I liked the film.',o:['that','if','what'],a:1,d:2,h:'שאלת כן/לא בדיבור עקיף: if / whether.'},
{s:'The film was ___ that we left early.',o:['so boring','such boring','too boring'],a:0,d:2,h:'so + תואר + that.'},
{s:'I am not used ___ in the cold.',o:['to work','to working','work'],a:1,d:3,h:'be used to + ing.'},
{s:'Not only ___ late, but he also forgot his books.',o:['he was','was he','he is'],a:1,d:3,h:'אחרי Not only בתחילת משפט הופכים את הסדר.'},
{s:'She must ___ the bus. She is not here yet.',o:['miss','have missed','missed'],a:1,d:3,h:'must have + V3 = כנראה ש... (בעבר).'},
{s:'It is time we ___ home.',o:['go','went','will go'],a:1,d:3,h:'It is time + עבר = הגיע הזמן ש...'},
{s:'The more you practise, ___ you become.',o:['the better','better','the best'],a:0,d:3,h:'The more ..., the better ... = ככל ש..., כך...'}]];

const MORE_READING=[
[{t:'My Family',p:'My name is Ron. I live with my mother, my father and my little sister, Shira. Shira is five years old. We have a big brown dog. His name is Bobo. On Friday we eat dinner with my grandmother.',
q:[{q:'How old is Shira?',o:['Four','Five','Ten'],a:1,d:1},
{q:'What colour is Bobo?',o:['Brown','Black','White'],a:0,d:1},
{q:'When do they eat with grandmother?',o:['On Monday','On Friday','Every day'],a:1,d:2}]},
{t:'The Rainy Day',p:'Today it is raining. Noam cannot play outside. He is sad. His mother says, "Let\'s bake a cake!" Noam and his mother make a chocolate cake. Now Noam is happy. The cake is very good.',
q:[{q:'Why is Noam sad at first?',o:['He is sick','He cannot play outside','He has no friends'],a:1,d:1},
{q:'What do they make?',o:['A pizza','A chocolate cake','Sandwiches'],a:1,d:2},
{q:'How does Noam feel at the end?',o:['Happy','Angry','Tired'],a:0,d:2}]},
{t:'The Birthday Party',p:'It is Maya\'s birthday. She is nine years old. Her friends come to her house at four o\'clock. They play games and sing songs. Maya gets a red bicycle from her parents. It is the best day!',
q:[{q:'How old is Maya now?',o:['Eight','Nine','Ten'],a:1,d:2},
{q:'What time do her friends come?',o:['At two','At four','At six'],a:1,d:3},
{q:'What does Maya get from her parents?',o:['A red bicycle','A doll','A cake'],a:0,d:3}]}],
[{t:'The School Trip',p:'Last week, the sixth grade went on a trip to the Galilee. They walked along a river and had a picnic under the trees. In the afternoon, they visited an old village. Some students were tired, but everyone agreed it was a great day. Next year they want to go to the desert.',
q:[{q:'Where did they have a picnic?',o:['On the beach','Under the trees','In a museum'],a:1,d:1},
{q:'What did they visit in the afternoon?',o:['A zoo','An old village','A school'],a:1,d:2},
{q:'Where do they want to go next year?',o:['To the desert','To the sea','To the city'],a:0,d:3}]},
{t:'A New Hobby',p:'Itay always thought that cooking was boring. Then, during the summer holiday, his grandfather taught him how to make pasta. Itay was surprised that it was so much fun. Now he cooks dinner for his family every Thursday. His favourite dish is pasta with tomato sauce.',
q:[{q:'What did Itay think about cooking before?',o:['That it was boring','That it was easy','That it was dangerous'],a:0,d:1},
{q:'Who taught Itay to cook?',o:['His mother','His grandfather','His teacher'],a:1,d:2},
{q:'When does Itay cook for his family?',o:['Every Thursday','Every day','Only on holidays'],a:0,d:3}]}],
[{t:'Sleep and Teenagers',p:'Scientists have found that teenagers need between eight and ten hours of sleep every night. However, many teenagers sleep much less, often because they use their phones late at night. The light from screens tells the brain that it is still daytime, which makes it harder to fall asleep. Experts recommend turning off screens at least an hour before bed.',
q:[{q:'How much sleep do teenagers need?',o:['Five to six hours','Eight to ten hours','Twelve hours'],a:1,d:1},
{q:'Why does screen light make it hard to sleep?',o:['It is too loud','It makes the brain think it is day','It makes the room cold'],a:1,d:2},
{q:"The word 'recommend' means:",o:['להמליץ','לאסור','לשכוח'],a:0,d:3}]},
{t:'Electric Cars',p:'Electric cars are becoming more popular around the world. They do not burn petrol, so they produce less air pollution in cities. On the other hand, their batteries are expensive, and charging them can take a long time. Many governments now offer money to people who buy electric cars, hoping to reduce pollution in the future.',
q:[{q:'What is one advantage of electric cars?',o:['They are very cheap','They produce less pollution','They never need charging'],a:1,d:1},
{q:'What is one disadvantage?',o:['Their batteries are expensive','They are too fast','They use too much petrol'],a:0,d:2},
{q:'Why do governments offer money?',o:['To sell more petrol','To reduce pollution','To build more roads'],a:1,d:3}]}]];

const MORE_SENTENCES=[
`I can see a bird.|אני יכול לראות ציפור.|1
The ball is big.|הכדור גדול.|1
My dog is brown.|הכלב שלי חום.|1
I love my family.|אני אוהב את המשפחה שלי.|1
She is my friend.|היא החברה שלי.|1
We play in the garden.|אנחנו משחקים בגינה.|2
The book is on the table.|הספר על השולחן.|2
I eat an apple every day.|אני אוכל תפוח כל יום.|2
Where is my red pen?|איפה העט האדום שלי?|2
They are happy today.|הם שמחים היום.|2
My father can cook very well.|אבא שלי יודע לבשל טוב מאוד.|3
Do you like to swim in the sea?|אתה אוהב לשחות בים?|3`,
`We visited the museum last week.|ביקרנו במוזיאון בשבוע שעבר.|1
She is taller than her sister.|היא גבוהה יותר מאחותה.|1
I am going to buy a new bike.|אני הולך לקנות אופניים חדשים.|1
It was raining all day.|ירד גשם כל היום.|2
Have you ever been to London?|היית פעם בלונדון?|2
He forgot his homework at home.|הוא שכח את שיעורי הבית בבית.|2
We must wear a helmet.|אנחנו חייבים לחבוש קסדה.|2
How much does this shirt cost?|כמה עולה החולצה הזאת?|2
I have known him since first grade.|אני מכיר אותו מכיתה א׳.|3
She was reading when the phone rang.|היא קראה כשהטלפון צלצל.|3`,
`If I were you, I would apologize.|במקומך, הייתי מתנצל.|1
The bridge was built two hundred years ago.|הגשר נבנה לפני מאתיים שנה.|1
She has been studying for three hours.|היא לומדת כבר שלוש שעות.|2
I wish I had more free time.|הלוואי שהיה לי יותר זמן פנוי.|2
He is the man who helped us.|הוא האיש שעזר לנו.|2
They asked us where we lived.|הם שאלו אותנו איפה אנחנו גרים.|2
Despite the rain, the match continued.|למרות הגשם, המשחק נמשך.|3
By the time we arrived, the film had started.|עד שהגענו, הסרט כבר התחיל.|3
Not only is he smart, but he is also kind.|הוא לא רק חכם, אלא גם אדיב.|3
You should have told me earlier.|היית צריך לספר לי קודם.|3`];

const MORE_OPPOSITES=[
`old|new|1
fast|slow|1
day|night|1
in|out|1
open|closed|2
clean|dirty|2
long|short|2
heavy|light|2
full|empty|3
early|late|3`,
`win|lose|1
arrive|leave|1
buy|sell|1
remember|forget|2
lucky|unlucky|2
polite|rude|2
strong|weak|2
cheap|expensive|3
safe|dangerous|3
lazy|hard-working|3`,
`increase|decrease|1
temporary|permanent|1
ancient|modern|2
accept|refuse|2
success|failure|2
generous|selfish|2
victory|defeat|3
reveal|conceal|3
optimistic|pessimistic|3
expand|shrink|3`];

const MORE_CATEGORIES=[
 [{he:'טבע',w:['tree','flower','moon','star','river','sea','sky']},
  {he:'בגדים',w:['hat','shoe','shirt','dress','coat','sock','skirt']},
  {he:'בבית',w:['bed','chair','table','door','window','kitchen','lamp']}],
 [{he:'בטבע',w:['forest','desert','lake','mountain','island','valley','beach']},
  {he:'רגשות',w:['angry','afraid','bored','excited','proud','nervous','lonely']},
  {he:'בשדה התעופה',w:['ticket','passport','suitcase','gate','flight','pilot']}],
 [{he:'סביבה',w:['pollution','recycling','climate','ocean','plastic','forest']},
  {he:'בריאות',w:['exercise','diet','vitamin','sleep','medicine']},
  {he:'ספורט',w:['tournament','referee','championship','stadium','coach','athlete']},
  {he:'מילות קישור',w:['however','therefore','although','despite','whereas','moreover']}]];

/* ---------- merge ---------- */
MORE_VOCAB.forEach((raw,b)=>{
  const en=new Set(VOCAB[b].map(w=>w.en.toLowerCase())),he=new Set(VOCAB[b].map(w=>w.he));
  raw.trim().split('\n').forEach(l=>{const[e,h,d]=l.split('|');if(!e||!h)return;const k=e.toLowerCase();
    if(en.has(k)||he.has(h))return;VOCAB[b].push({en:e,he:h,d:+d});en.add(k);he.add(h)});
});
MORE_GRAMMAR.forEach((list,b)=>{const have=new Set(GRAMMAR[b].map(g=>g.s));list.forEach(g=>{if(!have.has(g.s)){GRAMMAR[b].push(g);have.add(g.s)}})});
MORE_READING.forEach((list,b)=>{const have=new Set(READING[b].map(r=>r.t));list.forEach(r=>{if(!have.has(r.t))READING[b].push(r)})});
MORE_SENTENCES.forEach((raw,b)=>{const have=new Set(SENTENCES[b].map(s=>s.en));
  parseRows(raw).forEach(([en,he,d])=>{if(!have.has(en)){SENTENCES[b].push({en,he,d:+d});have.add(en)}})});
MORE_OPPOSITES.forEach((raw,b)=>{const used=new Set(OPPOSITES[b].flatMap(x=>[x.a.toLowerCase(),x.o.toLowerCase()]));
  parseRows(raw).forEach(([a,o,d])=>{const A=a.toLowerCase(),O=o.toLowerCase();if(used.has(A)||used.has(O))return;OPPOSITES[b].push({a,o,d:+d});used.add(A);used.add(O)})});
MORE_CATEGORIES.forEach((list,b)=>{
  list.forEach(c=>{
    const taken=new Set(CATEGORIES[b].flatMap(x=>x.w.map(w=>w.toLowerCase())));
    const same=CATEGORIES[b].find(x=>x.he===c.he);
    const words=c.w.filter(w=>!taken.has(w.toLowerCase()));
    if(same){same.w.push(...words)}else if(words.length>=4){CATEGORIES[b].push({he:c.he,w:words})}
  });
});
})();

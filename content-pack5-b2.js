"use strict";
(window.P5=window.P5||{})[2]={
vocab:`weather|מזג אוויר|1
holiday|חופשה|1
journey|מסע|1
neighbour|שכן|1
dangerous|מסוכן|1
healthy|בריא|1
useful|שימושי|1
expensive|יקר|1
popular|פופולרי|1
famous|מפורסם|1
important|חשוב|1
different|שונה|1
difficult|קשה|1
interesting|מעניין|1
mistake|טעות|1
message|הודעה|1
information|מידע|1
social media|רשתות חברתיות|1
forest|יער|1
island|אי|1
coast|חוף|1
bridge|גשר|1
reply|להשיב|1
repair|לתקן|1
borrow|ללוות|1
lend|להשאיל|1
invite|להזמין|1
ticket|כרטיס|1
passport|דרכון|1
luggage|מזוודות|1
curious|סקרן|2
shy|ביישן|2
brave|אמיץ|2
lazy|עצלן|2
honest|ישר|2
polite|מנומס|2
rude|גס רוח|2
stubborn|עקשן|2
cheerful|עליז|2
lonely|בודד|2
exhausted|תשוש|2
furious|זועם|2
stressed|לחוץ|2
volunteer|להתנדב|2
earn|להרוויח|2
afford|להרשות לעצמו|2
deadline|מועד אחרון|2
salary|משכורת|2
career|קריירה|2
colleague|עמית לעבודה|2
employer|מעסיק|2
interview|ראיון עבודה|2
scholarship|מלגה|2
headline|כותרת|2
advertisement|פרסומת|2
rumour|שמועה|2
symptom|תסמין|2
injury|פציעה|2
recover|להחלים|2
allergy|אלרגיה|2
vaccine|חיסון|2
nutrition|תזונה|2
degree|תואר אקדמי|2
application|בקשה|2
broadcast|שידור|2
shortage|מחסור|3
wildlife|חיות בר|3
endangered|בסכנת הכחדה|3
extinct|נכחד|3
renewable|מתחדש|3
fossil fuel|דלק מאובנים|3
landfill|מזבלה|3
habitat|בית גידול|3
drought|בצורת|3
flood|שיטפון|3
surveillance|מעקב|3
privacy|פרטיות|3
artificial|מלאכותי|3
digital|דיגיטלי|3
addicted|מכור|3
data|נתונים|3
breakthrough|פריצת דרך|3
mental|נפשי|3
obesity|השמנה|3
discrimination|אפליה|3
tolerance|סובלנות|3
reputation|מוניטין|3
negotiate|לנהל משא ומתן|3
cope with|להתמודד עם|3
carry out|לבצע|3
set up|להקים|3
fill in|למלא (טופס)|3
bring up|לגדל (ילדים)|3
point out|להצביע על|3
look forward to|לצפות בכליון עיניים|3
turn out|להתברר|3
get over|להתגבר על|3
gather|לאסוף|3
reluctant|מהסס|3
mood|מצב רוח|3`,
grammar:[
{s:'We ___ to the beach yesterday.',o:['go','went','have gone'],a:1,d:1,h:'yesterday מסמן עבר פשוט: went.'},
{s:'There isn\'t ___ milk in the fridge.',o:['some','many','any'],a:2,d:1,h:'במשפט שלילי עם שם עצם בלתי ספיר: any.'},
{s:'He is afraid ___ spiders.',o:['of','from','at'],a:0,d:1,h:'afraid of = מפחד מ...'},
{s:'You like pizza, ___ you?',o:['don\'t','do','aren\'t'],a:0,d:1,h:'משפט חיובי מקבל שאלת זנב שלילית: don\'t you?'},
{s:'She has lived here ___ five years.',o:['since','ago','for'],a:2,d:1,h:'for + פרק זמן; since + נקודת זמן.'},
{s:'Look! It ___ right now.',o:['rains','is raining','rained'],a:1,d:1,h:'right now וגם Look! = הווה ממושך.'},
{s:'My father works as ___ engineer.',o:['a','an','the'],a:1,d:1,h:'לפני תנועה (e): an.'},
{s:'There are ___ people at the bus stop.',o:['much','a lot of','a little'],a:1,d:1,h:'a lot of מתאים לשם עצם ברבים; much ו-a little לבלתי ספיר.'},
{s:'He is a very ___ driver; he never has accidents.',o:['careful','carefully','care'],a:0,d:1,h:'לפני שם עצם צריך שם תואר: careful.'},
{s:'He was late ___ the traffic was terrible.',o:['so','but','because'],a:2,d:1,h:'because מציג סיבה.'},
{s:'I\'m quite good ___ maths.',o:['in','at','on'],a:1,d:1,h:'good at = טוב ב... (תחום).'},
{s:'If you heat ice, it ___.',o:['melting','melts','melted'],a:1,d:2,h:'תנאי סוג 0 (עובדה כללית): הווה + הווה.'},
{s:'The window ___ by the boy yesterday.',o:['broke','has broken','was broken'],a:2,d:2,h:'סביל בעבר פשוט: was/were + צורה שלישית.'},
{s:'I ___ my homework when the phone rang.',o:['was doing','did','have done'],a:0,d:2,h:'פעולה ממושכת ברקע שנקטעה: עבר ממושך.'},
{s:'He asked me ___ I wanted some tea.',o:['what','that','if'],a:2,d:2,h:'שאלת כן/לא בדיבור עקיף: if.'},
{s:'You ___ smoke here. It is forbidden.',o:['mustn\'t','don\'t have to','needn\'t'],a:0,d:2,h:'mustn\'t = אסור. don\'t have to = לא חייב.'},
{s:'You ___ wear a uniform. We can wear what we like.',o:['mustn\'t','can\'t','don\'t have to'],a:2,d:2,h:'don\'t have to = אין חובה, אבל מותר.'},
{s:'She enjoys ___ novels in her free time.',o:['read','to read','reading'],a:2,d:2,h:'אחרי enjoy בא gerund (V-ing).'},
{s:'When I was a child, I ___ play in the street every day.',o:['am used to','would','was used'],a:1,d:2,h:'would מתאר הרגל בעבר.'},
{s:'We ___ our house painted last month.',o:['had','made','did'],a:0,d:2,h:'have something done: had + עצם + צורה שלישית.'},
{s:'The man ___ lives next door is a doctor.',o:['who','whose','which'],a:0,d:2,h:'who מתייחס לאדם כנושא המשפט.'},
{s:'___ the rain, we went for a walk.',o:['Although','Because','In spite of'],a:2,d:2,h:'In spite of + שם עצם. Although + משפט.'},
{s:'She is interested ___ learning Chinese.',o:['in','on','about'],a:0,d:2,h:'interested in = מתעניין ב...'},
{s:'We ran out ___ milk, so I went to the shop.',o:['of','from','with'],a:0,d:2,h:'run out of = להיגמר ל...'},
{s:'I haven\'t seen him ___ last summer.',o:['for','since','ago'],a:1,d:2,h:'since + נקודת זמן בעבר.'},
{s:'There are ___ students in the class than last year.',o:['less','littler','fewer'],a:2,d:2,h:'fewer לשם עצם ספיר ברבים.'},
{s:'If I ___ the answer, I would tell you.',o:['know','knew','had known'],a:1,d:2,h:'תנאי סוג 2: If + עבר פשוט, would + פועל.'},
{s:'The lights are on, so they ___ be at home.',o:['must','can\'t','needn\'t'],a:0,d:2,h:'must = הסקה בטוחה שזה נכון.'},
{s:'Could you ___ the music? I can\'t hear it.',o:['turn down','turn up','turn into'],a:1,d:2,h:'turn up = להגביר.'},
{s:'The new library ___ at the moment.',o:['is being built','is building','is built'],a:0,d:2,h:'סביל בהווה ממושך: is being + צורה שלישית.'},
{s:'I\'ll call you as soon as I ___ home.',o:['will get','get','am getting'],a:1,d:2,h:'אחרי as soon as מתייחסים לעתיד בהווה פשוט.'},
{s:'Mum let me ___ the film.',o:['to watch','watching','watch'],a:2,d:2,h:'let + אדם + פועל בלי to.'},
{s:'The news about the storm ___ very worrying.',o:['were','are','is'],a:2,d:2,h:'news היא בלתי ספירה ולכן יחיד: is.'},
{s:'Please ___ your shoes before you enter.',o:['take off','take after','take over'],a:0,d:2,h:'take off = להסיר (בגד/נעל).'},
{s:'He told me that he ___ to Spain the year before.',o:['has been','is','had been'],a:2,d:3,h:'בדיבור עקיף עבר שהיה קודם הופך לעבר מושלם.'},
{s:'I wish I ___ to the party last night.',o:['went','would go','had gone'],a:2,d:3,h:'משאלה על העבר: wish + had + צורה שלישית.'},
{s:'If we ___ the bus, we would have arrived on time.',o:['hadn\'t missed','didn\'t miss','don\'t miss'],a:0,d:3,h:'תנאי סוג 3: If + had + צורה שלישית.'},
{s:'The report ___ by the time the manager arrives.',o:['will finish','will have been finished','is finishing'],a:1,d:3,h:'סביל בעתיד שלם: will have been + צורה שלישית.'},
{s:'It\'s the first time I ___ sushi.',o:['eat','ate','have eaten'],a:2,d:3,h:'אחרי "the first time" משתמשים בהווה מושלם.'},
{s:'My uncle, ___ lives in Canada, is visiting us.',o:['that','who','which'],a:1,d:3,h:'בסעיף מוסף (בין פסיקים) לא משתמשים ב-that.'},
{s:'He insisted ___ paying for dinner.',o:['to','at','on'],a:2,d:3,h:'insist on + V-ing.'},
{s:'The meeting was ___ because of the storm.',o:['called off','called up','called for'],a:0,d:3,h:'call off = לבטל.'},
{s:'The ___ of the new bridge took two years.',o:['construct','constructive','construction'],a:2,d:3,h:'אחרי the צריך שם עצם: construction.'},
{s:'She spoke ___ about her trip to Japan.',o:['enthusiasm','enthusiastic','enthusiastically'],a:2,d:3,h:'תואר פועל (ly) מתאר את הפועל spoke.'},
{s:'I remember ___ him at the party last year.',o:['to meet','meeting','meet'],a:1,d:3,h:'remember + V-ing = זוכר שעשה; remember to = זוכר לעשות.'},
{s:'She made him ___ his room.',o:['to clean','cleaning','clean'],a:2,d:3,h:'make + אדם + פועל בלי to.'},
{s:'She has never been to Rome, ___?',o:['is she','has she','hasn\'t she'],a:1,d:3,h:'never הופך את המשפט לשלילי, לכן שאלת הזנב חיובית: has she?'},
{s:'He ___ have passed the exam if he had studied harder.',o:['could','must','can\'t'],a:0,d:3,h:'could have + צורה שלישית = היה יכול (אבל לא עשה).'}
],
reading:[
{t:'Coral Reefs Under Threat',p:'Coral reefs cover less than one percent of the ocean floor, yet about a quarter of all sea creatures depend on them. They protect coastlines from strong waves and provide food and jobs for millions of people. Sadly, reefs are suffering. When the water becomes too warm, corals lose their bright colours and turn white. This is called bleaching, and if the heat lasts too long, the corals die. Pollution and careless fishing make the problem worse. However, there is some hope. Scientists are growing young corals in special tanks and planting them on damaged reefs. Tourists can also help by choosing tour companies that respect the sea. Experts believe that if we act quickly, many reefs can still recover.',
 q:[{q:'What is the main idea of the passage?',o:['Tourists should never visit the sea.','Coral reefs are important but in danger, and people are trying to save them.','Corals are only useful for fishing.'],a:1,d:1},
    {q:'In the passage, "bleaching" means...',o:['growing very fast','becoming very hard','losing colour'],a:2,d:2},
    {q:'What can we infer about warmer oceans?',o:['They can harm corals.','They help corals grow.','They have no effect on reefs.'],a:0,d:3}]},
{t:'A Week Without Phones',p:'Last month, a school in Manchester asked its students to try an experiment: seven days without smartphones. At first, many teenagers felt uneasy. Some kept reaching for their pockets out of habit, and others worried that they would miss important news. By the third day, however, things started to change. Students talked more during breaks, and teachers noticed that classes were calmer. One girl, Emma, said she finally finished a book that she had started months earlier. At the end of the week, most students agreed that they used their phones too much. Not everyone wanted to give them up completely, though. A boy named Sam explained that his phone helps him to learn languages. The school now plans to hold a phone-free day every month.',
 q:[{q:'What is the passage mainly about?',o:['How to learn languages with a phone','A school experiment about living without phones','A girl who writes books'],a:1,d:1},
    {q:'In the passage, "uneasy" means...',o:['extremely sleepy','very angry','slightly worried'],a:2,d:2},
    {q:'What can we infer about Sam?',o:['He hated the experiment.','He does not own a phone.','He sees some good uses for phones.'],a:2,d:3}]},
{t:'Learning to Cook',p:'My grandmother\'s kitchen always smelled of cinnamon and fresh bread. As a child, I watched her cook but never helped. Last winter, when she hurt her wrist, I decided to take over. My first attempt at her famous soup was a disaster: it was far too salty, and the carrots were still hard. I felt embarrassed, but Grandma only smiled and said that every good cook has burnt a few dinners. She sat beside me and gave me advice without touching a single spoon. Week after week, my cooking improved. Now I prepare dinner for the family every Friday. Grandma says my soup tastes almost as good as hers, which is the best compliment I have ever received.',
 q:[{q:'What is the main idea of the passage?',o:['A grandchild learns to cook with a grandmother\'s help.','A soup recipe that is easy to make.','Why grandmothers should stop cooking.'],a:0,d:1},
    {q:'In the passage, "disaster" means...',o:['a quick meal','a small surprise','a complete failure'],a:2,d:2},
    {q:'How did Grandma feel about the first soup?',o:['She was very angry.','She was kind and encouraging.','She did not taste it.'],a:1,d:3}]},
{t:'Why Do We Yawn?',p:'Everyone yawns, even babies before they are born. Yet scientists still do not fully understand why. For many years people believed that we yawn to take in more oxygen when we are tired. However, experiments showed that breathing extra oxygen does not stop yawning. A newer idea suggests that a yawn may help to cool the brain. Another strange fact is that yawning is contagious: if you see someone yawn, you often want to yawn too. Researchers have found that this happens more between close friends and family members than between strangers. Some think it is a sign of empathy, a way of feeling what other people feel. For now, the mystery of the yawn remains unsolved.',
 q:[{q:'What is the main idea of the passage?',o:['Yawning is caused only by a lack of oxygen.','Babies yawn more than adults.','Scientists have several ideas about yawning but no final answer.'],a:2,d:1},
    {q:'In the passage, "contagious" means...',o:['spreading from one person to another','very loud','painful'],a:0,d:2},
    {q:'What can we infer about the old oxygen theory?',o:['It was proved correct.','It is probably wrong.','It was never studied.'],a:1,d:3}]},
{t:'The Last Place',p:'Daniel never thought of himself as an athlete. At fifteen, he could hardly run for five minutes without feeling dizzy. Then his uncle challenged him to join a charity race in the spring. Daniel started training three times a week, running a little further each time. There were mornings when he wanted to stay in bed, and he often felt like giving up. Instead, he kept a notebook and wrote down every distance he ran. Seeing his progress on paper gave him the motivation to continue. On race day, his legs ached after eight kilometres, but he refused to stop. He finished last, yet the crowd cheered louder for him than for anyone else. Crossing the line, Daniel realised that the most important victory was beating his own doubts.',
 q:[{q:'What is the main idea of the passage?',o:['Daniel wins a famous race.','Running is bad for teenagers.','Daniel\'s determination helps him finish his first race.'],a:2,d:1},
    {q:'In the passage, "motivation" means...',o:['a reason to keep trying','a type of exercise','a prize'],a:0,d:2},
    {q:'What does the last sentence suggest?',o:['Daniel was angry about finishing last.','Daniel was proud even though he did not win.','Daniel never ran again.'],a:1,d:3}]}
],
sentences:`We have been waiting for the bus for twenty minutes.|אנחנו מחכים לאוטובוס כבר עשרים דקות.|2
If it rains tomorrow, we will cancel the picnic.|אם ירד גשם מחר, נבטל את הפיקניק.|1
I would help you if I had enough time today.|הייתי עוזר לך אם היה לי מספיק זמן היום.|2
She told me she had never seen the sea.|היא אמרה לי שמעולם לא ראתה את הים.|2
The new stadium will be opened next month.|האצטדיון החדש ייפתח בחודש הבא.|2
Many students find it hard to wake up early.|תלמידים רבים מתקשים לקום מוקדם.|2
You should drink more water and sleep more.|כדאי לך לשתות יותר מים ולישון יותר.|1
He apologised for being late to the meeting.|הוא התנצל על האיחור לפגישה.|2
The more I practise, the better I become.|ככל שאני מתרגל יותר, כך אני משתפר.|3
I am really looking forward to the long summer holiday.|אני מצפה בקוצר רוח לחופשת הקיץ הארוכה.|2
It was so cold that we stayed inside all day.|היה כל כך קר שנשארנו בפנים כל היום.|2
My brother has just got a job in a bank.|אחי בדיוק קיבל עבודה בבנק.|2
Could you tell me how much this jacket costs?|תוכל להגיד לי כמה עולה הז'קט הזה?|3
The teacher made us rewrite the whole essay.|המורה הכריח אותנו לכתוב מחדש את כל החיבור.|3
We had our photo taken in front of the castle.|צולמנו מול הטירה.|3
Despite feeling tired, she finished the whole project.|למרות שהייתה עייפה, היא סיימה את כל הפרויקט.|2
If you had asked me, I would have helped you.|אילו היית מבקש ממני, הייתי עוזר לך.|3
This is the café where we first met.|זה בית הקפה שבו נפגשנו לראשונה.|2
Nobody knows what will happen in the future.|אף אחד לא יודע מה יקרה בעתיד.|1
I can't decide whether to stay or leave.|אני לא יכול להחליט אם להישאר או לעזוב.|2
She is much more confident than she used to be.|היא בטוחה בעצמה הרבה יותר ממה שהייתה.|3
The documentary was about animals living in the desert.|הסרט התיעודי עסק בחיות שחיות במדבר.|2
We need to find a solution before it is too late.|אנחנו צריכים למצוא פתרון לפני שיהיה מאוחר מדי.|2
He used to be shy, but now he loves public speaking.|פעם הוא היה ביישן, אבל עכשיו הוא אוהב לדבר מול קהל.|3
Please remember to turn off the lights when you leave.|בבקשה זכור לכבות את האורות כשאתה יוצא.|2
Everyone was surprised by how quickly the time had passed.|כולם הופתעו מכמה מהר הזמן עבר.|3
The restaurant was fully booked, so we went elsewhere.|המסעדה הייתה תפוסה לגמרי, אז הלכנו למקום אחר.|3
I have never eaten anything so spicy before.|מעולם לא אכלתי משהו כל כך חריף.|3
Would you mind opening the window a little?|אכפת לך לפתוח קצת את החלון?|2
She was born in Spain but grew up in Israel.|היא נולדה בספרד אבל גדלה בישראל.|1
The film was long, yet nobody wanted it to end.|הסרט היה ארוך, ובכל זאת אף אחד לא רצה שייגמר.|3
My phone battery usually lasts about two days.|סוללת הטלפון שלי מחזיקה בדרך כלל בערך יומיים.|1
They are building a new library near our school.|הם בונים ספרייה חדשה ליד בית הספר שלנו.|1
I am not sure, but I think he left already.|אני לא בטוח, אבל נראה לי שהוא כבר עזב.|2
Our trip was cancelled because of the bad weather.|הטיול שלנו בוטל בגלל מזג האוויר הרע.|1
You must be exhausted after such a long journey.|אתה בטח תשוש אחרי מסע ארוך כל כך.|2
As soon as I get home, I will call you.|ברגע שאגיע הביתה, אתקשר אליך.|2
The athletes trained hard to prepare for the competition.|הספורטאים התאמנו קשה כדי להתכונן לתחרות.|2
It is important to listen carefully to other people's opinions.|חשוב להקשיב בתשומת לב לדעות של אחרים.|3
How long have you been learning to play the guitar?|כמה זמן אתה לומד לנגן בגיטרה?|2`,
opposites:`arrive|leave|1
buy|sell|1
empty|full|1
safe|dangerous|1
cheap|expensive|1
love|hate|1
asleep|awake|1
strengthen|weaken|2
guilty|innocent|2
absent|present|2
wise|foolish|2
construct|destroy|2
praise|criticise|2
positive|negative|2
vertical|horizontal|2
entrance|exit|2
public|private|2
profit|loss|2
inside|outside|2
shallow|deep|2
transparent|opaque|3
fertile|barren|3
scarce|plentiful|3
encourage|discourage|3
tighten|loosen|3`,
categories:[
{he:'מזג אוויר',w:['thunder','lightning','drizzle','fog','hail','breeze','heatwave']},
{he:'בבית חולים',w:['nurse','stretcher','injection','bandage','ward','prescription','crutches']},
{he:'תחבורה ציבורית',w:['platform','timetable','passenger','fare','commuter','subway','bus stop']},
{he:'בחוף הים',w:['sunscreen','lifeguard','sandcastle','surfboard','seagull','snorkel','lifejacket']},
{he:'חלל',w:['planet','galaxy','astronaut','comet','orbit','rocket','satellite']},
{he:'אמנות',w:['canvas','sculpture','portrait','gallery','easel','masterpiece','palette']},
{he:'קניות',w:['cashier','receipt','discount','refund','checkout','customer','trolley']},
{he:'באוניברסיטה',w:['lecture','semester','campus','professor','tuition','dormitory','thesis']}
]
};

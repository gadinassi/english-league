"use strict";
(window.P7=window.P7||{})[1]={
vocab:`kettle|קומקום|1
towel|מגבת|1
ladder|סולם|1
bucket|דלי|1
broom|מטאטא|1
napkin|מפית|1
hammer|פטיש|1
rope|חבל|1
tent|אוהל|1
flute|חליל|1
hedgehog|קיפוד|1
squirrel|סנאי|1
parrot|תוכי|1
cabbage|כרוב|1
lettuce|חסה|1
garlic|שום|1
honey|דבש|1
cheek|לחי|1
wrist|פרק כף היד|1
ankle|קרסול|1
thumb|אגודל|1
luggage|כבודה|2
campsite|אתר קמפינג|2
compass|מצפן|2
vitamin|ויטמין|2
referee|שופט (בספורט)|2
champion|אלוף|2
coach|מאמן|2
tournament|טורניר|2
goalkeeper|שוער|2
software|תוכנה|2
firefighter|כבאי|2
furious|זועם|3
empire|אימפריה|3
treasure|אוצר|3
survive|לשרוד|3
extinct|נכחד|3
climate|אקלים|3
flood|שיטפון|3
drought|בצורת|3
advertisement|פרסומת|3
average|ממוצע|3
blanket|שמיכה|1
lighthouse|מגדלור|1
campfire|מדורה|2
sunscreen|קרם הגנה|2
cyclist|רוכב אופניים|2
trophy|גביע|2
medal|מדליה|2
athlete|ספורטאי|2
marathon|מרתון|2
headline|כותרת|2
article|כתבה|2
interview|ראיון|2
vet|וטרינר|2
tailor|חייט|2
virus|וירוס|2
pharmacy|בית מרקחת|2
allergy|אלרגיה|2
sneeze|לעטוש|2
ashamed|מתבייש|3
anxious|מודאג, חרד|3
civilization|ציוויליזציה|3
invade|לפלוש|3
pyramid|פירמידה|3
fossil|מאובן|3
habitat|בית גידול|3
wildlife|חיות בר|3
renewable|מתחדש|3
shortage|מחסור|3`,
grammar:[
{s:"We have known each other ___ ten years.",o:["since","for","ago"],a:1,d:2,h:"for + משך זמן (ten years). since בא עם נקודת התחלה."},
{s:"I haven't seen that film ___.",o:["yet","already","ago"],a:0,d:2,h:"yet = עדיין, מתאים למשפט שלילי ב-present perfect."},
{s:"Dan has ___ his phone, so he can't call us.",o:["lose","lost","losing"],a:1,d:2,h:"אחרי has בא הצורה השלישית של הפועל: lost."},
{s:"When I was young, we ___ to the beach every Friday.",o:["go","went","have gone"],a:1,d:1,h:"הרגל בעבר (when I was young): past simple, went."},
{s:"While I ___ TV, the lights went out.",o:["watched","was watching","watch"],a:1,d:3,h:"פעולה שנמשכה ברקע בעבר: was + ing (past continuous)."},
{s:"I ___ to school when I saw my teacher in the street.",o:["walk","was walking","have walked"],a:1,d:3,h:"פעולה שהייתה באמצע כשקרה משהו אחר: past continuous."},
{s:"Yesterday we ___ a great film at the cinema.",o:["see","saw","seen"],a:1,d:1,h:"yesterday = עבר פשוט. saw היא צורת העבר של see."},
{s:"Last year my cousin ___ to Canada.",o:["moves","moved","has moved"],a:1,d:2,h:"last year = זמן מוגדר בעבר, לכן past simple."},
{s:"Our team ___ the final three times so far.",o:["won","has won","wins"],a:1,d:3,h:"so far = עד עכשיו, לכן present perfect: has won."},
{s:"Cycling is ___ than walking.",o:["fast","faster","fastest"],a:1,d:1,h:"השוואה עם than: תואר קצר + er (faster)."},
{s:"This exercise is ___ difficult than the last one.",o:["more","most","very"],a:0,d:2,h:"תואר ארוך בהשוואה: more + תואר + than."},
{s:"Of all the students, Noa is the ___.",o:["tallest","taller","more tall"],a:0,d:1,h:"הכי: the + תואר + est (tallest)."},
{s:"Winter in Eilat is ___ than winter in Jerusalem.",o:["warm","warmer","warmest"],a:1,d:1,h:"than מצביע על השוואה בין שניים: warmer."},
{s:"He is not as ___ as his brother.",o:["taller","tall","tallest"],a:1,d:2,h:"as ... as: התואר נשאר בצורה הבסיסית."},
{s:"This is ___ interesting book I have ever read.",o:["the most","more","most of"],a:0,d:2,h:"הכי + תואר ארוך: the most + תואר."},
{s:"The more I practise, the ___ I play.",o:["good","best","better"],a:2,d:3,h:"מבנה the + השוואה, the + השוואה: the better."},
{s:"You ___ wear a helmet when you ride a bike. It's the law.",o:["must","might","can"],a:0,d:2,h:"must = חובה. might אומר אולי."},
{s:"You don't ___ to bring food. We have plenty.",o:["must","have","should"],a:1,d:3,h:"don't have to = אין צורך. אחרי don't לא בא must או should."},
{s:"I'm not sure, but it ___ rain later.",o:["might","must","has to"],a:0,d:2,h:"might = אולי, אפשרות לא בטוחה."},
{s:"Students ___ use phones during the test. It's not allowed.",o:["can't","needn't","may"],a:0,d:2,h:"can't = אסור. may היא רשות."},
{s:"If it rains tomorrow, we ___ at home.",o:["stay","will stay","stayed"],a:1,d:2,h:"תנאי אפשרי בעתיד: if + הווה, will + פועל."},
{s:"If I were you, I ___ that jacket.",o:["buy","will buy","would buy"],a:2,d:3,h:"תנאי דמיוני: if + עבר (were), would + פועל."},
{s:"If she studied harder, she ___ pass the exam.",o:["will","would","did"],a:1,d:3,h:"if + עבר פשוט, would + פועל: מצב דמיוני."},
{s:"I will phone you as soon as I ___ at the airport.",o:["arrive","will arrive","arrived"],a:0,d:3,h:"אחרי as soon as בעתיד משתמשים בהווה פשוט."},
{s:"Unless you hurry, you ___ the train.",o:["miss","will miss","missed"],a:1,d:3,h:"unless = אם לא. אחריו הווה, והתוצאה בעתיד: will miss."},
{s:"The Eiffel Tower ___ in 1889.",o:["built","was built","is building"],a:1,d:2,h:"סביל בעבר: was + צורה שלישית (built)."},
{s:"Rice ___ in many countries in Asia.",o:["grows","is grown","are grown"],a:1,d:2,h:"סביל בהווה ביחיד: is + צורה שלישית. rice הוא יחיד."},
{s:"The girl ___ sits next to me is very funny.",o:["who","which","whose"],a:0,d:2,h:"who משמש לאדם."},
{s:"This is the book ___ I told you about.",o:["who","which","where"],a:1,d:2,h:"which משמש לחפץ."},
{s:"My mum ___ me to clean my room.",o:["said","told","spoke"],a:1,d:2,h:"told + אדם + to: אמרה לי ל-."},
{s:"There isn't ___ milk left in the fridge.",o:["many","much","a few"],a:1,d:1,h:"milk לא ספיר, לכן much."},
{s:"She has ___ friends in her new school, so she isn't alone.",o:["a few","a little","much"],a:0,d:2,h:"a few + שם עצם ברבים = כמה, מספיק."},
{s:"We have ___ time. Let's hurry!",o:["a few","little","many"],a:1,d:3,h:"little + שם עצם לא ספיר = מעט מאוד."},
{s:"My birthday is ___ March.",o:["in","on","at"],a:0,d:1,h:"לפני חודש משתמשים ב-in."},
{s:"She apologised ___ being late.",o:["of","for","to"],a:1,d:3,h:"apologise for = להתנצל על."},
{s:"We hope ___ you soon.",o:["see","seeing","to see"],a:2,d:3,h:"אחרי hope בא to + פועל."},
{s:"Please ___ your shoes before you come in.",o:["take off","take on","take up"],a:0,d:2,h:"take off = להסיר (בגדים, נעליים)."},
{s:"Don't give ___. Keep trying!",o:["up","off","out"],a:0,d:2,h:"give up = לוותר."},
{s:"It was ___ a hot day that we stayed inside.",o:["so","such","too"],a:1,d:3,h:"such a + תואר + שם עצם. so בא לפני תואר בלבד."},
{s:"___ far is it from Tel Aviv to Haifa?",o:["How","What","Which"],a:0,d:1,h:"How far = כמה רחוק, שאלה על מרחק."}
],
reading:[
{t:"The Beach Clean-up",p:"Last Saturday, our class went to the beach to clean it. Each student got a pair of gloves and a big bag. At first the beach looked beautiful, but then we found bottles, cans and plastic cups in the sand. After two hours, we had filled twenty bags! Our teacher, Mr Levi, told us that rubbish can hurt sea animals. Then he took us to a small cafe, and we had ice cream. Everyone was tired but happy. Next month we want to do it again.",q:[
{q:"Why did the students wear gloves?",o:["The sand was cold.","They were collecting rubbish.","They were playing a game."],a:1,d:1},
{q:"How many bags did the class fill?",o:["Two","Ten","Twenty"],a:2,d:1},
{q:"What happened after the clean-up?",o:["They went home to sleep.","They ate ice cream.","They swam in the sea."],a:1,d:2}]},
{t:"The First Bicycles",p:"Two hundred years ago, there were no bicycles with pedals. In 1817, a man in Germany built a wooden machine with two wheels. People sat on it and pushed the ground with their feet. It was fun, but it was not very fast. Later, inventors added pedals, and bicycles became easier to ride. Soon many people used them to travel to work. Today there are bicycles all over the world. Some cities even have special roads just for bikes.",q:[
{q:"What was different about the first bicycle?",o:["It had no pedals.","It had three wheels.","It was made of plastic."],a:0,d:1},
{q:"How did people move the first machine?",o:["With a small engine","By pushing the ground with their feet","With the wind"],a:1,d:2},
{q:"What can we learn about bicycles today?",o:["Nobody uses them.","They are only for children.","They are used in many places."],a:2,d:2}]},
{t:"A Day with the Bees",p:"Mr Cohen is a beekeeper. He lives near a small village and has thirty boxes of bees. Every morning he puts on a white suit and a hat with a net. The suit protects him from stings. He checks each box and makes sure the bees are healthy. In summer, he collects the honey and puts it into jars. He sells the jars at the village market. Mr Cohen says that bees are very important because they help flowers and fruit trees to grow.",q:[
{q:"Why does Mr Cohen wear a special suit?",o:["To keep warm","To protect himself from stings","To look nice at the market"],a:1,d:1},
{q:"Where does he sell the honey?",o:["At the village market","In a big shop","At a school"],a:0,d:1},
{q:"Why does Mr Cohen think bees are important?",o:["They make the days longer.","They help plants to grow.","They clean the village."],a:1,d:2}]},
{t:"The School Play",p:"Our school play was called The Magic Door. Hila played the main part, a girl who finds a secret door in her garden. For three weeks, the actors practised every afternoon. Some students made the costumes, and others painted the walls of the stage. On the night of the play, Hila was very nervous and forgot her first sentence. Luckily, her friend Amit whispered it to her. After that, everything went well. At the end, the audience stood up and clapped for a long time.",q:[
{q:"What did Hila do in the play?",o:["She painted the stage.","She played the main girl.","She made the costumes."],a:1,d:1},
{q:"What went wrong at the start of the play?",o:["The lights went out.","Hila forgot her first sentence.","Amit was late."],a:1,d:1},
{q:"How did the audience feel at the end?",o:["They liked the play.","They were bored.","They were angry."],a:0,d:2}]},
{t:"Sleep and Health",p:"Doctors say that children between ten and thirteen need about nine hours of sleep every night. When we sleep, our bodies rest and our brains work on what we learned during the day. Children who do not sleep enough often feel tired and find it hard to listen at school. To sleep better, it helps to go to bed at the same time every evening. It is also a good idea to turn off screens an hour before bed. A glass of warm milk can help too.",q:[
{q:"How much sleep do children aged ten to thirteen need?",o:["About six hours","About nine hours","About twelve hours"],a:1,d:1},
{q:"What can happen if children do not sleep enough?",o:["They grow very fast.","They feel tired at school.","They eat more fruit."],a:1,d:1},
{q:"What advice does the text give?",o:["Watch TV before bed.","Go to bed at different times.","Turn off screens an hour before bed."],a:2,d:2}]},
{t:"The Fire Station Visit",p:"Last week, Class 6B visited the fire station in our town. A firefighter named Ronit showed us the big red trucks. She explained that firefighters do not only put out fires. They also help people after accidents and rescue animals from trees. We saw the heavy clothes that firefighters wear, and Dani tried on a helmet. It was much too big for him! Before we left, Ronit reminded us never to play with matches. She said that most fires start because of small mistakes at home.",q:[
{q:"Who showed the class the trucks?",o:["Dani","Ronit","The teacher"],a:1,d:1},
{q:"What do firefighters do besides putting out fires?",o:["They teach maths.","They sell helmets.","They help people and rescue animals."],a:2,d:2},
{q:"What did Ronit say about fires?",o:["Many start from small mistakes at home.","They only start in forests.","They are always very big."],a:0,d:2}]}
],
sentences:`I usually wake up at seven on school days.|אני בדרך כלל מתעורר בשבע בימי לימודים.|1
My sister has a piano lesson every Tuesday.|לאחותי יש שיעור פסנתר כל יום שלישי.|1
Could you open the door for me, please?|אפשר בבקשה שתפתח לי את הדלת?|1
We are having pizza for dinner tonight.|הערב אנחנו אוכלים פיצה לארוחת ערב.|1
The bus stop is next to the post office.|תחנת האוטובוס נמצאת ליד סניף הדואר.|1
He put the keys in his pocket and left.|הוא שם את המפתחות בכיס ויצא.|1
There were many birds in the tree this morning.|היו הרבה ציפורים על העץ הבוקר.|1
I forgot my umbrella, so I got wet.|שכחתי את המטרייה, אז נרטבתי.|1
Last weekend we visited our grandparents in Haifa.|בסוף השבוע שעבר ביקרנו את הסבא והסבתא בחיפה.|1
My uncle has been a farmer for twenty years.|הדוד שלי חקלאי כבר עשרים שנה.|2
You should drink more water and eat more vegetables.|כדאי שתשתה יותר מים ותאכל יותר ירקות.|2
The goalkeeper jumped high and saved the ball.|השוער קפץ גבוה והציל את הכדור.|2
I have never tried sushi, but I would like to.|מעולם לא טעמתי סושי, אבל הייתי רוצה.|2
Turn left at the traffic light and go straight.|פנה שמאלה ברמזור והמשך ישר.|2
She was reading a book when the lights went out.|היא קראה ספר כשהאורות כבו.|2
The new software is easier to use than the old one.|התוכנה החדשה קלה יותר לשימוש מהישנה.|2
If it is sunny tomorrow, we will have a picnic.|אם יהיה שמשי מחר, נעשה פיקניק.|2
My phone battery is almost empty.|הסוללה של הטלפון שלי כמעט ריקה.|2
Please do not make noise in the library.|בבקשה אל תרעישו בספרייה.|2
The tourists were looking at the map near the station.|התיירים הסתכלו על המפה ליד התחנה.|2
Ancient people used the stars to find their way at night.|אנשים קדומים השתמשו בכוכבים כדי למצוא את דרכם בלילה.|3
The explorer survived in the desert for three days.|החוקר שרד במדבר שלושה ימים.|3
She felt embarrassed when she dropped her tray in front of everyone.|היא הרגישה נבוכה כשהפילה את המגש מול כולם.|3
If I had more free time, I would learn to play the guitar.|אילו היה לי יותר זמן פנוי, הייתי לומד לנגן בגיטרה.|3
The farmers are worried because there has been no rain for months.|החקלאים מודאגים כי לא ירד גשם כבר חודשים.|3
Our football team has improved a lot since the new coach arrived.|קבוצת הכדורגל שלנו השתפרה מאוד מאז שהמאמן החדש הגיע.|3
The doctor told him to rest because he had a high fever.|הרופא אמר לו לנוח כי היה לו חום גבוה.|3
He was so nervous that he could not eat breakfast.|הוא היה כל כך לחוץ שלא הצליח לאכול ארוחת בוקר.|3
Many dinosaurs became extinct millions of years ago.|דינוזאורים רבים נכחדו לפני מיליוני שנים.|3
I am grateful to my teacher for her help.|אני אסיר תודה למורה שלי על עזרתה.|3`,
opposites:`generous|selfish|2
brave|cowardly|3
modern|ancient|2
safe|dangerous|1
increase|decrease|2
accept|refuse|2
success|failure|2
victory|defeat|3
expand|shrink|3
rough|smooth|2
temporary|permanent|3
sink|float|2
borrow|lend|2
shallow|deep|1
rare|common|2
bright|dull|2
loose|tight|2
innocent|guilty|3
include|exclude|3
forgive|blame|3`,
categories:[
{he:"מקצועות",w:["electrician","architect","journalist","dentist","mechanic","firefighter","tailor"]},
{he:"כלי נגינה",w:["accordion","saxophone","tambourine","xylophone","banjo","clarinet","drums"]},
{he:"רגשות",w:["furious","jealous","embarrassed","grateful","anxious","ashamed"]},
{he:"מזג אוויר",w:["drizzle","thunderstorm","hail","fog","frost","blizzard"]},
{he:"חלקי גוף",w:["thumb","forehead","spine","hip","palm","heel","throat"]},
{he:"כלי תחבורה",w:["tram","ferry","helicopter","scooter","subway","motorcycle","van"]},
{he:"מקצועות לימוד",w:["geography","history","biology","chemistry","physics","literature"]},
{he:"חיות ים",w:["octopus","shark","jellyfish","seal","whale","lobster"]}
]
};

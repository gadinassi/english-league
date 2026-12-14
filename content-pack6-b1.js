"use strict";
(window.P6=window.P6||{})[1]={
vocab:`sock|גרב|1
glove|כפפה|1
backpack|תיק גב|1
painter|צייר|1
onion|בצל|1
cucumber|מלפפון|1
souvenir|מזכרת|2
reservation|הזמנה (מקום)|2
flight|טיסה|2
guide|מדריך|2
postcard|גלויה|2
timetable|לוח זמנים|2
delay|עיכוב|2
abroad|בחו"ל|2
harbour|נמל|2
cruise|שייט|2
online|מקוון|2
charger|מטען (חשמלי)|2
email|דואר אלקטרוני|2
exercise|תרגיל גופני|2
diet|דיאטה|2
muscle|שריר|2
stretch|למתוח|2
bandage|תחבושת|2
ambulance|אמבולנס|2
earthquake|רעידת אדמה|2
lightning|ברק|2
humid|לח|2
freezing|קפוא|2
breeze|רוח קלה|2
bargain|מציאה|2
queue|תור|2
refund|החזר כספי|2
chef|שף|2
recipe|מתכון|2
stir|לערבב|2
slice|פרוסה|2
confident|בטוח בעצמו|3
invention|המצאה|3
experiment|ניסוי|3
microscope|מיקרוסקופ|3
telescope|טלסקופ|3
gravity|כוח המשיכה|3
ignore|להתעלם|3
crowded|עמוס|3
valuable|יקר ערך|3
slippers|נעלי בית|1
jeans|ג'ינס|1
belt|חגורה|1
crab|סרטן|1
turtle|צב|1
penguin|פינגווין|1
goat|עז|1
camel|גמל|1
carpet|שטיח|1
peanut|בוטן|1
cereal|דגני בוקר|1
noodles|אטריות|1
popcorn|פופקורן|1
sausage|נקניקייה|1
toast|טוסט|1
pancake|פנקייק|1
seed|זרע|1
elbow|מרפק|1
chin|סנטר|1
eyebrow|גבה|1
beard|זקן|1
cave|מערה|1
volcano|הר געש|2
coast|חוף ים (קו חוף)|2
valley|עמק|2
passenger|נוסע|2
customs|מכס|2
ambition|שאיפה|3
opportunity|הזדמנות|3
unusual|יוצא דופן|3
impossible|בלתי אפשרי|3
familiar|מוכר|3
mysterious|מסתורי|3
swallow|לבלוע|3
belong|להשתייך|3
connect|לחבר|3
replace|להחליף|3
produce|לייצר|3
shelter|מקלט|3
surface|משטח|3
rescue|להציל|3
escape|לברוח|3
tradition|מסורת|3
ceremony|טקס|3
century|מאה (שנים)|3
society|חברה (קהילה)|3
harmful|מזיק|3
fuel|דלק|3
solar|סולארי|3
fireworks|זיקוקים|2
sneakers|נעלי ספורט|1
drawer|מגירה|1
pumpkin|דלעת|1
watermelon|אבטיח|1
mushroom|פטרייה|1
lizard|לטאה|1
plumber|אינסטלטור|2
gardener|גנן|2
elevator|מעלית|2
escalator|מדרגות נעות|2
pedestrian|הולך רגל|2
traffic|תנועה (כלי רכב)|2
curiosity|סקרנות|3
permission|רשות|3
feather|נוצה|1
reasonable|סביר|3
quarrel|ריב|3
puddle|שלולית|1
regret|להתחרט|3
tunnel|מנהרה|1
snowman|איש שלג|1
pocket|כיס|1
babysitter|בייביסיטר|2
cleaner|מנקה|2`,
grammar:[
{s:"She ___ never been to London.",o:["have","has","is"],a:1,d:2,h:"עם she משתמשים ב-has: has + צורה שלישית של הפועל."},
{s:"We have ___ finished our homework, so we can play now.",o:["already","ago","last"],a:0,d:2,h:"already = כבר, מתאים למשפט חיובי ב-present perfect."},
{s:"Have you ever ___ a camel?",o:["ride","rode","ridden"],a:2,d:2,h:"אחרי have/has בא הצורה השלישית: ridden."},
{s:"He has played the piano ___ he was six.",o:["since","for","ago"],a:0,d:2,h:"since + נקודת התחלה (he was six)."},
{s:"My grandfather has lived here ___ forty years.",o:["since","for","from"],a:1,d:2,h:"for + משך זמן (forty years)."},
{s:"The cake ___ by my grandmother.",o:["was made","made","was make"],a:0,d:2,h:"סביל בעבר: was + צורה שלישית (made)."},
{s:"These toys ___ in China.",o:["make","is made","are made"],a:2,d:2,h:"toys ברבים, לכן are made."},
{s:"The window ___ yesterday by the boys.",o:["was broken","broke","is broken"],a:0,d:3,h:"סביל בעבר: was + broken (V3). yesterday = עבר."},
{s:"Hebrew ___ in Israel.",o:["speaks","is spoken","spoke"],a:1,d:2,h:"סביל בהווה: is + spoken."},
{s:"If you drop a glass, it ___.",o:["break","breaks","breaking"],a:1,d:2,h:"עובדה כללית: if + הווה, הווה. it מקבל s."},
{s:"If I have enough money, I ___ a new bike.",o:["buy","bought","will buy"],a:2,d:2,h:"תנאי אפשרי בעתיד: if + הווה, will + פועל."},
{s:"If you study hard, you ___ the test.",o:["will pass","pass","passed"],a:0,d:2,h:"תוצאה עתידית אפשרית: will + פועל בסיסי."},
{s:"We will miss the bus if we ___ now.",o:["don't leave","won't leave","didn't leave"],a:0,d:3,h:"אחרי if לא משתמשים ב-will. משתמשים בהווה פשוט."},
{s:"That is the man ___ car was stolen.",o:["who","whose","which"],a:1,d:3,h:"whose = ששייך ל-. המכונית של האיש."},
{s:"This is the park ___ we play football.",o:["where","who","which"],a:0,d:2,h:"where משמש למקום."},
{s:"She ___ me that the shop was closed.",o:["said","told","spoke"],a:1,d:3,h:"told + אדם (me). said אינו בא ישר לפני me."},
{s:"Mum asked me ___ I wanted some tea.",o:["that","what","if"],a:2,d:3,h:"בשאלת כן/לא בדיווח משתמשים ב-if."},
{s:"___ you pass me the salt, please?",o:["Could","Is","Does"],a:0,d:1,h:"Could you...? היא בקשה מנומסת."},
{s:"You ___ see a doctor. You look very ill.",o:["should","shouldn't","can't"],a:0,d:2,h:"should = כדאי, מתאים לעצה."},
{s:"Children ___ play with matches. It is dangerous.",o:["should","may","mustn't"],a:2,d:2,h:"mustn't = אסור."},
{s:"I ___ swim when I was five.",o:["can","could","will"],a:1,d:2,h:"יכולת בעבר: could."},
{s:"It ___ be Dan. He is in Spain this week.",o:["must","can't","should"],a:1,d:3,h:"can't = בטוח שלא. Dan בספרד, אז זה לא הוא."},
{s:"How ___ sugar do you want in your tea?",o:["much","many","few"],a:0,d:1,h:"sugar לא ספיר, לכן how much."},
{s:"There are ___ students in our class.",o:["much","little","a lot of"],a:2,d:2,h:"a lot of מתאים לדברים ספירים ולא ספירים."},
{s:"I have ___ friends here, so I feel lonely.",o:["few","a little","much"],a:0,d:3,h:"few + שם עצם ברבים = מעט מאוד (משמעות שלילית)."},
{s:"Are there ___ eggs in the basket?",o:["a","much","any"],a:2,d:1,h:"בשאלה משתמשים ב-any."},
{s:"Can I have ___ juice, please?",o:["many","a few","some"],a:2,d:2,h:"בבקשה מנומסת משתמשים ב-some. juice לא ספיר."},
{s:"This book is ___ than that one.",o:["more interesting","interestinger","most interesting"],a:0,d:1,h:"מילה ארוכה: more + תואר + than."},
{s:"Jupiter is the ___ planet in our solar system.",o:["bigger","big","biggest"],a:2,d:1,h:"הכי: the + est (big, biggest)."},
{s:"My bag is as ___ as yours.",o:["heavier","heavy","heaviest"],a:1,d:2,h:"as ... as: התואר נשאר בצורה בסיסית."},
{s:"Maya sings ___ than her sister.",o:["good","best","better"],a:2,d:2,h:"good בהשוואה הוא better."},
{s:"This is the ___ pizza I have ever eaten.",o:["good","better","best"],a:2,d:2,h:"הכי טוב: the best."},
{s:"The meeting is ___ 3 o'clock.",o:["in","on","at"],a:2,d:1,h:"לפני שעה מדויקת: at."},
{s:"We arrived ___ the airport very early.",o:["in","at","to"],a:1,d:2,h:"arrive at + מקום קטן (שדה תעופה)."},
{s:"She is very good ___ maths.",o:["at","in","on"],a:0,d:2,h:"good at = טוב ב-."},
{s:"I am interested ___ space and stars.",o:["on","at","in"],a:2,d:2,h:"interested in = מתעניין ב-."},
{s:"He walked ___ the bridge to the other side.",o:["across","between","among"],a:0,d:2,h:"across = מעבר ל-, מצד לצד."},
{s:"Please turn ___ the TV. I want to sleep.",o:["on","up","off"],a:2,d:2,h:"turn off = לכבות."},
{s:"I am looking ___ my glasses. Have you seen them?",o:["for","at","after"],a:0,d:2,h:"look for = לחפש."},
{s:"The plane ___ off at nine o'clock.",o:["put","took","got"],a:1,d:3,h:"take off = להמריא (the plane took off)."},
{s:"It's cold. ___ your jacket on.",o:["Put","Make","Do"],a:0,d:2,h:"put on = ללבוש."},
{s:"You like pizza, ___?",o:["do you","don't you","aren't you"],a:1,d:3,h:"משפט חיובי: שאלת זנב שלילית, עם do/don't."},
{s:"She isn't at home, ___?",o:["isn't she","does she","is she"],a:2,d:3,h:"משפט שלילי: שאלת זנב חיובית (is she)."},
{s:"I ___ play football every day when I was a child.",o:["used to","use to","using to"],a:0,d:3,h:"used to = נהג ל- (הרגל בעבר)."},
{s:"She decided ___ a new bike.",o:["buy","buying","to buy"],a:2,d:2,h:"אחרי decide בא to + פועל."},
{s:"He is good at ___ jokes.",o:["tell","telling","to tell"],a:1,d:3,h:"אחרי מילת יחס (at) בא פועל + ing."},
{s:"I took an umbrella ___ it was raining.",o:["so","because","but"],a:1,d:1,h:"because = בגלל ש-, נותן סיבה."},
{s:"I'll call you when I ___ home.",o:["get","will get","got"],a:0,d:3,h:"אחרי when בעתיד משתמשים בהווה פשוט."},
{s:"There ___ a lot of people at the concert last night.",o:["is","was","were"],a:2,d:2,h:"people ברבים ובעבר: were."},
{s:"I've got a headache. Why ___ you take an aspirin?",o:["don't","aren't","won't"],a:0,d:3,h:"Why don't you...? = הצעה."}
],
reading:[
{t:"The Lost Suitcase",p:"Last summer, Eden and her family flew to Rome. When they arrived at the airport, they waited a long time for their luggage, but Eden's blue suitcase did not come. A kind woman at the information desk wrote down the address of their hotel. She promised to call them. Eden was upset because her camera and her favourite jacket were inside. That evening, the hotel manager knocked on their door. He was holding the blue suitcase! Eden gave him a big smile and said thank you three times.",q:[
{q:"Where did the family go on holiday?",o:["To Paris","To Rome","To London"],a:1,d:1},
{q:"Why did the woman write down the hotel address?",o:["So she could call the family","So she could book a room","So she could buy a camera"],a:0,d:1},
{q:"How did Eden probably feel at the end of the story?",o:["Angry","Bored","Relieved"],a:2,d:2}]},
{t:"Saving the Turtles",p:"Every summer, sea turtles come to the beaches of Israel to lay their eggs in the sand. The baby turtles come out at night and walk to the sea. Sadly, bright lights from the street can confuse them, and some babies walk the wrong way. Volunteers walk along the beach after dark and carry the small turtles to the water. Last year, a group of students joined them for one evening. They learned that plastic bags in the sea are also dangerous because turtles think they are jellyfish and try to eat them.",q:[
{q:"When do the baby turtles come out of the eggs?",o:["In the morning","At night","At noon"],a:1,d:1},
{q:"Why do the volunteers help the baby turtles?",o:["Street lights can confuse them.","They are too heavy.","They cannot swim."],a:0,d:1},
{q:"What can we understand about plastic bags?",o:["Turtles like to play with them.","They are bad for sea animals.","They are good for the beach."],a:1,d:2}]},
{t:"Cooking with Dad",p:"On Friday afternoons, Tom cooks with his dad. This week they made a vegetable soup. First, Tom washed the carrots and the potatoes. His dad chopped the onions because Tom does not like to cry! Then they put everything into a big pot with water and some salt. After forty minutes, the kitchen smelled wonderful. Tom's sister tried the soup and asked for a second bowl. Tom was very proud. Next week he wants to bake bread, but his dad says he must learn to be patient first.",q:[
{q:"Who chopped the onions?",o:["Tom","Tom's sister","Tom's dad"],a:2,d:1},
{q:"How long did the soup cook?",o:["Forty minutes","Four hours","Fourteen minutes"],a:0,d:1},
{q:"Why was Tom proud?",o:["His sister liked the soup.","He forgot the salt.","His dad cried."],a:0,d:2}]},
{t:"The Smart Watch",p:"For his birthday, Yuval got a smart watch from his parents. It shows the time, counts his steps and can even answer messages. At first he wore it all day and looked at it every few minutes. His mother noticed that he did not talk much at dinner. She asked him to leave the watch in his room during meals. Yuval was not happy, but he agreed. Now the family talks and laughs at dinner again. Yuval still loves his watch, but he says it is more fun to look at his family than at a small screen.",q:[
{q:"What can the watch do?",o:["It can drive a car.","It can count steps.","It can cook dinner."],a:1,d:1},
{q:"Why did his mother ask him to leave the watch in his room?",o:["It was broken.","It was too expensive.","He did not talk at dinner."],a:2,d:1},
{q:"What does Yuval think at the end?",o:["Talking with family is more fun than watching a screen.","The watch is a bad present.","Dinner is boring."],a:0,d:2}]},
{t:"Sports Day",p:"Our school Sports Day was last Thursday. The weather was sunny and warm, so the teachers gave everyone a bottle of water. First there was a running race, and then a long jump. Roni is not very fast, so she did not win the race. But she jumped further than all the other girls and got a gold medal. After the games, the whole class sat on the grass and ate fruit. The teacher said that exercise is important for our bodies, but having fun with friends is just as important.",q:[
{q:"Why did the teachers give everyone water?",o:["It was a hot day.","There was no fruit.","It was raining."],a:0,d:1},
{q:"What did Roni win?",o:["The running race","A medal for the long jump","A bottle of water"],a:1,d:1},
{q:"What does the teacher believe is important?",o:["Winning every game","Staying inside","Moving and having fun with friends"],a:2,d:2}]},
{t:"Snow on Mount Hermon",p:"Many people think that Israel only has hot weather, but in winter it often snows on Mount Hermon. Families drive for hours to play in the snow. Gili went there last January with his cousins. He had never seen so much snow before! They built a snowman and had a snowball fight. Gili's gloves got wet, and his hands became very cold, so his aunt bought him a new pair. They finished the day with hot chocolate in a small cafe. On the way home, Gili fell asleep in the car with a big smile.",q:[
{q:"When does it snow on Mount Hermon?",o:["In summer","In spring","In winter"],a:2,d:1},
{q:"Why did Gili need new gloves?",o:["He lost them.","They were wet.","They were too big."],a:1,d:1},
{q:"Why did Gili fall asleep in the car?",o:["He was tired after a fun day.","The drive was very short.","He did not like the snow."],a:0,d:2}]}
],
sentences:`The shop closes at eight o'clock every evening.|החנות נסגרת בשמונה בכל ערב.|1
My dad is making pancakes for breakfast.|אבא שלי מכין פנקייק לארוחת בוקר.|1
Please put your phone in your bag.|בבקשה שים את הטלפון שלך בתיק.|1
It is very windy today, so wear a jacket.|היום ממש סוער, אז תלבש ז'קט.|1
We can see a lot of stars tonight.|אפשר לראות הרבה כוכבים הערב.|1
Where did you buy those red boots?|איפה קנית את המגפיים האדומים האלה?|1
My cat sleeps on the sofa all afternoon.|החתול שלי ישן על הספה כל אחר הצהריים.|1
I would like a ticket to Haifa, please.|הייתי רוצה כרטיס לחיפה, בבקשה.|1
There is a lot of snow on the mountain.|יש הרבה שלג על ההר.|1
The baby is asleep, so please be quiet.|התינוק ישן, אז בבקשה תהיו בשקט.|1
Our flight leaves at half past six.|הטיסה שלנו יוצאת בשש וחצי.|1
Can you help me carry this heavy box?|אפשר שתעזור לי לשאת את הקופסה הכבדה הזאת?|1
I always drink a glass of water before bed.|אני תמיד שותה כוס מים לפני השינה.|1
The tourists took many photos of the old castle.|התיירים צילמו הרבה תמונות של הטירה העתיקה.|2
You should wash your hands before you eat.|כדאי שתרחץ ידיים לפני שאוכלים.|2
I am saving my money to buy a new laptop.|אני חוסך כסף כדי לקנות מחשב נייד חדש.|2
She has been learning to swim for three months.|היא לומדת לשחות כבר שלושה חודשים.|2
The soup was too hot, so I waited a minute.|המרק היה חם מדי, אז חיכיתי דקה.|2
If you press this button, the screen turns on.|אם תלחץ על הכפתור הזה, המסך נדלק.|2
We stayed at a small hotel near the harbour.|התארחנו במלון קטן ליד הנמל.|2
My brother is afraid of thunder and lightning.|אחי מפחד מרעמים וברקים.|2
Please send me a message when you get home.|בבקשה שלח לי הודעה כשתגיע הביתה.|2
He used to be shy, but now he loves to talk.|הוא היה ביישן, אבל עכשיו הוא אוהב לדבר.|2
The museum is open every day except Monday.|המוזיאון פתוח בכל יום חוץ מיום שני.|2
Our teacher gave us a new password for the website.|המורה נתנה לנו סיסמה חדשה לאתר.|2
Do not forget to take your medicine after lunch.|אל תשכח לקחת את התרופה אחרי ארוחת הצהריים.|2
I wish I could fly like a bird.|הלוואי שיכולתי לעוף כמו ציפור.|2
They are going to build a new bridge over the river.|הם הולכים לבנות גשר חדש מעל הנהר.|2
Many animals are in danger because their forests are disappearing.|חיות רבות בסכנה כי היערות שלהן נעלמים.|3
The chef told us that the recipe was a family secret.|השף אמר לנו שהמתכון הוא סוד משפחתי.|3
If we reduce waste, our city will be cleaner.|אם נפחית פסולת, העיר שלנו תהיה נקייה יותר.|3
He was disappointed because he did not get the job.|הוא התאכזב כי הוא לא קיבל את העבודה.|3
The earthquake was so strong that people left their houses.|רעידת האדמה הייתה כל כך חזקה שאנשים עזבו את בתיהם.|3
She has never been abroad, but she hopes to travel one day.|היא מעולם לא הייתה בחו"ל, אבל היא מקווה לטייל יום אחד.|3
The inventor worked for years before his idea finally succeeded.|הממציא עבד שנים לפני שהרעיון שלו סוף סוף הצליח.|3
You must show your passport at customs.|אתה חייב להראות את הדרכון שלך במכס.|3
I would be more confident if I practised every day.|הייתי בטוח יותר בעצמי אילו התאמנתי כל יום.|3
The film we watched last night was so exciting!|הסרט שראינו אתמול בלילה היה כל כך מרגש!|3
Although it was raining, we decided to go for a walk.|למרות שירד גשם, החלטנו לצאת לטייל.|3
Our grandparents celebrate every holiday with a big family meal.|הסבים והסבתות שלנו חוגגים כל חג בארוחה משפחתית גדולה.|3
Solar energy is a clean way to make electricity.|אנרגיה סולארית היא דרך נקייה לייצר חשמל.|3
Students who read every day usually learn new words faster.|תלמידים שקוראים כל יום בדרך כלל לומדים מילים חדשות מהר יותר.|3
How many people are coming to your birthday party?|כמה אנשים באים למסיבת יום ההולדת שלך?|2
We are going to the market to buy fresh fruit.|אנחנו הולכים לשוק לקנות פירות טריים.|1
Wait for me outside the library after school.|חכה לי מחוץ לספרייה אחרי בית הספר.|2`,
opposites:`appear|disappear|2
solid|liquid|2
fresh|stale|3
major|minor|3
plural|singular|2
upstairs|downstairs|1
indoor|outdoor|2
crooked|straight|2
sharp|blunt|3
everything|nothing|2
attach|detach|3
lazy|hardworking|2
inflate|deflate|3
possible|impossible|2
pleasant|unpleasant|3
lead|follow|2
reward|punishment|3
tame|wild|2
raise|lower|2
junior|senior|3
winner|loser|1
gentle|cruel|3
beginning|ending|1
inner|outer|3
inhale|exhale|3`,
categories:[
{he:"ציוד ספורט",w:["racket","helmet","skis","goggles","dumbbell","paddle","stopwatch"]},
{he:"תחביבים",w:["knitting","painting","gardening","photography","baking","fishing"]},
{he:"חומרים",w:["wood","glass","metal","rubber","leather","cotton","steel"]},
{he:"חלקי היום",w:["dawn","noon","sunset","midnight","afternoon","evening","sunrise"]},
{he:"צורות נוף",w:["canyon","cliff","volcano","cave","hill","waterfall"]},
{he:"מכשירים דיגיטליים",w:["laptop","tablet","printer","router","headphones","scanner"]},
{he:"משקאות",w:["juice","lemonade","tea","coffee","soda","smoothie","milkshake"]},
{he:"כיוונים",w:["north","south","east","west","northeast","southwest"]}
]
};

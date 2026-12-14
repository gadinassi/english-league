"use strict";
(window.P6=window.P6||{})[2]={
vocab:`experiment|ניסוי|1
share|לשתף|1
follower|עוקב|1
costume|תחפושת|1
tradition|מסורת|1
champion|אלוף|1
coach|מאמן|1
cash|מזומן|1
crowded|עמוס באנשים|1
neighbourhood|שכונה|1
delay|עיכוב|1
cancel|לבטל|1
friendship|ידידות|1
trust|אמון|1
lecture|הרצאה|1
rocket|טיל חלל|1
machine|מכונה|1
electricity|חשמל|1
engine|מנוע|1
fuel|דלק|1
narrow|צר|1
steep|תלול|1
slippery|חלקלק|1
sharp|חד|1
secret|סוד|1
medal|מדליה|1
swimmer|שחיין|1
crowd|המון|1
coin|מטבע|1
queue|תור|1
sale|מבצע|1
brand|מותג|1
vegetarian|צמחוני|1
recipe|מתכון|1
slice|פרוסה|1
theory|תיאוריה|2
telescope|טלסקופ|2
gravity|כוח המשיכה|2
invention|המצאה|2
software|תוכנה|2
cyberbullying|בריונות ברשת|2
influencer|משפיען|2
profession|מקצוע|2
resign|להתפטר|2
promotion|קידום בעבודה|2
fitness|כושר גופני|2
muscle|שריר|2
treatment|טיפול רפואי|2
ceremony|טקס|2
heritage|מורשת|2
tournament|טורניר|2
opponent|יריב|2
trophy|גביע|2
budget|תקציב|2
bargain|מציאה|2
debt|חוב|2
consumer|צרכן|2
guarantee|אחריות למוצר|2
suburb|פרוור|2
pedestrian|הולך רגל|2
skyscraper|גורד שחקים|2
charity|ארגון צדקה|2
homeless|חסר בית|2
curriculum|תכנית לימודים|2
graduate|לסיים לימודים|2
customs|מכס|2
delayed|מעוכב|2
reservation|הזמנה מראש|2
souvenir|מזכרת|2
itinerary|מסלול טיול|2
astronomer|אסטרונום|2
obstacle|מכשול|2
innovation|חדשנות|3
prototype|אב טיפוס|3
emission|פליטה|3
solar|סולארי|3
turbine|טורבינה|3
conserve|לשמר|3
encryption|הצפנה|3
hacker|האקר|3
algorithm|אלגוריתם|3
misinformation|מידע שגוי|3
anonymous|אנונימי|3
consent|הסכמה|3
sedentary|יושבני|3
nutrient|רכיב תזונתי|3
immune|חסין|3
chronic|כרוני|3
pension|פנסיה|3
mortgage|משכנתא|3
invest|להשקיע|3
consumption|צריכה|3
mentor|מנטור|3
internship|התמחות|3
postpone|לדחות מועד|3
compensation|פיצוי|3
stranded|תקוע|3
turbulence|טלטלות באוויר|3
remarkable|יוצא דופן|3
commute|לנסוע לעבודה|3
urban|עירוני|3
overcrowded|צפוף מדי|3
landmark|ציון דרך|3
resident|תושב|3
municipality|עירייה|3
plagiarism|גניבה ספרותית|3
enrol|להירשם|3
confess|להתוודות|3
reconcile|להתפייס|3
trustworthy|ראוי לאמון|3
gossip|רכילות|3
rivalry|יריבות|3
endurance|סיבולת|3
disqualify|לפסול|3
spectator|צופה באירוע|3
carbon footprint|טביעת רגל פחמנית|3
exhibition|תערוכה|2
subscription|מנוי|2
shortcut|קיצור דרך|2
sceptical|ספקני|3`,
grammar:[{"s":"If she ___ harder at school, she would have a better job now.","o":["would study","had studied","studies"],"a":1,"d":3,"h":"תנאי מעורב: If + had + V3 (עבר), would + פועל (תוצאה בהווה)."},
{"s":"I wish I ___ a bigger room; mine is tiny.","o":["have","had","would have"],"a":1,"d":2,"h":"wish + עבר פשוט: משאלה על מצב בהווה שאינו קיים."},
{"s":"I wish I ___ play the piano like you.","o":["can","will","could"],"a":2,"d":2,"h":"wish + could: הלוואי שהייתי יכול (משאלה על יכולת)."},
{"s":"Several new houses ___ in our street this year.","o":["have been built","are building","built"],"a":0,"d":2,"h":"סביל בהווה מושלם: have/has been + V3."},
{"s":"The results ___ on the website tomorrow.","o":["will publish","will be published","are publishing"],"a":1,"d":2,"h":"סביל בעתיד: will be + V3 (התוצאות מפורסמות, לא מפרסמות)."},
{"s":"This form must ___ before Friday.","o":["sign","be signing","be signed"],"a":2,"d":2,"h":"סביל עם פועל מודאלי: must be + V3."},
{"s":"When we arrived, the tables ___ by the waiters.","o":["were laying","were being laid","had laid"],"a":1,"d":3,"h":"סביל בעבר ממושך: were being + V3."},
{"s":"He asked her how long she ___ in London.","o":["does she live","lived","did she live"],"a":1,"d":2,"h":"דיבור עקיף: סדר מילים של משפט רגיל וזמן אחד אחורה."},
{"s":"He wanted to know ___ the museum opened on Sundays.","o":["that","what","whether"],"a":2,"d":2,"h":"שאלת כן/לא בדיבור עקיף: whether או if."},
{"s":"The teacher told us ___ our phones away.","o":["put","to put","putting"],"a":1,"d":2,"h":"פקודה בדיבור עקיף: told + אדם + to + פועל."},
{"s":"Mum told me ___ late.","o":["don't be","not be","not to be"],"a":2,"d":2,"h":"פקודה שלילית בדיבור עקיף: not to + פועל."},
{"s":"You ___ told me earlier. I could have helped.","o":["should","should have","would"],"a":1,"d":2,"h":"should have + V3 = היית צריך (אבל לא עשית)."},
{"s":"The ground is wet. It ___ last night.","o":["must rain","should rain","must have rained"],"a":2,"d":3,"h":"must have + V3 = הסקה בטוחה על העבר."},
{"s":"That's the girl ___ bike was stolen.","o":["who","which","whose"],"a":2,"d":1,"h":"whose מציין שייכות: האופניים של הילדה."},
{"s":"This is the town ___ my grandparents were born.","o":["where","who","whose"],"a":0,"d":2,"h":"where מתייחס למקום."},
{"s":"Everything ___ she said was true.","o":["what","that","who"],"a":1,"d":3,"h":"אחרי everything, all, nothing משתמשים ב-that."},
{"s":"Mount Everest is ___ highest mountain in the world.","o":["a","the","an"],"a":1,"d":1,"h":"צורת עליונות (highest) דורשת the."},
{"s":"She apologised ___ breaking my pen.","o":["to","of","for"],"a":2,"d":2,"h":"apologise for + V-ing = להתנצל על."},
{"s":"He is responsible ___ the school website.","o":["for","of","to"],"a":0,"d":2,"h":"responsible for = אחראי על."},
{"s":"This film is similar ___ the one we saw last week.","o":["with","as","to"],"a":2,"d":2,"h":"similar to = דומה ל..."},
{"s":"We depend ___ the bus to get to school.","o":["on","of","from"],"a":0,"d":2,"h":"depend on = להיות תלוי ב..."},
{"s":"The plane ___ at six in the morning.","o":["took off","took out","took over"],"a":0,"d":2,"h":"take off = (מטוס) להמריא."},
{"s":"I can't find my glasses. Can you help me ___ them?","o":["look after","look up","look for"],"a":2,"d":1,"h":"look for = לחפש."},
{"s":"She ___ the invitation because she was too busy.","o":["turned up","turned on","turned down"],"a":2,"d":3,"h":"turn down = לדחות הצעה או הזמנה."},
{"s":"We need to ___ a solution before the deadline.","o":["come across","come up with","come over"],"a":1,"d":3,"h":"come up with = להגיע לרעיון או פתרון."},
{"s":"Please ___ your mobile phones; the film is starting.","o":["switch on","switch off","switch up"],"a":1,"d":1,"h":"switch off = לכבות מכשיר."},
{"s":"I like the flat; ___, it is too expensive.","o":["however","because","so that"],"a":0,"d":2,"h":"however = אולם; מציג ניגוד למשפט הקודם."},
{"s":"She did well in the exam; ___, she didn't feel proud.","o":["therefore","moreover","nevertheless"],"a":2,"d":3,"h":"nevertheless = למרות זאת (ניגוד)."},
{"s":"Take an umbrella ___ it rains.","o":["unless","in case","although"],"a":1,"d":2,"h":"in case = למקרה ש..."},
{"s":"Unless you ___ now, you will be late.","o":["don't leave","will leave","leave"],"a":2,"d":3,"h":"unless כבר מכיל משמעות שלילית, לכן הפועל חיובי."},
{"s":"He got his laptop ___ by a technician.","o":["fix","fixing","fixed"],"a":2,"d":3,"h":"get something done: get + עצם + V3."},
{"s":"I'm used to ___ up early.","o":["get","getting","got"],"a":1,"d":3,"h":"be used to + V-ing = רגיל ל..."},
{"s":"He decided ___ a new job.","o":["to look for","looking for","look for"],"a":0,"d":1,"h":"אחרי decide בא to + פועל."},
{"s":"The room is big ___ for all of us.","o":["too","enough","so"],"a":1,"d":1,"h":"enough בא אחרי התואר: big enough."},
{"s":"Never ___ such a beautiful sunset.","o":["I have seen","I saw","have I seen"],"a":2,"d":3,"h":"אחרי never בתחילת משפט הפועל העזר קודם לנושא (היפוך)."},
{"s":"Rarely ___ such honest people.","o":["we meet","do we meet","we do meet"],"a":1,"d":3,"h":"אחרי Rarely בתחילת משפט יש היפוך: do we meet."},
{"s":"Hardly had we left home ___ it started to rain.","o":["than","when","that"],"a":1,"d":3,"h":"Hardly had ... when = בקושי ... וכבר."},
{"s":"Her ___ to help others made her a great nurse.","o":["willing","willingly","willingness"],"a":2,"d":3,"h":"אחרי her צריך שם עצם: willingness."},
{"s":"It was an ___ story, so many people cried.","o":["emotion","emotional","emotionally"],"a":1,"d":2,"h":"לפני שם עצם (story) צריך שם תואר: emotional."},
{"s":"Let's go to the beach, ___?","o":["will we","shall we","don't we"],"a":1,"d":3,"h":"שאלת זנב אחרי Let's: shall we?"},
{"s":"You've finished already, ___?","o":["didn't you","have you","haven't you"],"a":2,"d":2,"h":"משפט חיובי עם have מקבל שאלת זנב שלילית: haven't you?"},
{"s":"It was ___ a good film that we watched it twice.","o":["so","such","very"],"a":1,"d":2,"h":"such a + תואר + שם עצם; so + תואר."},
{"s":"There is very ___ water left in the bottle.","o":["little","few","many"],"a":0,"d":1,"h":"water בלתי ספיר: little."},
{"s":"By the time you arrive, we ___ dinner.","o":["will have finished","finish","finished"],"a":0,"d":3,"h":"עתיד שלם: will have + V3 (גמרנו לפני נקודה בעתיד)."},
{"s":"When we got to the cinema, the film ___.","o":["was already starting","had already started","has already started"],"a":1,"d":2,"h":"עבר מושלם: פעולה שהסתיימה לפני פעולה אחרת בעבר."},
{"s":"We ___ to live near the sea, but we moved.","o":["used","are used","use"],"a":0,"d":2,"h":"used to + פועל = פעם נהגנו (הרגל בעבר)."},
{"s":"When ___ the telephone invented?","o":["did","has","was"],"a":2,"d":1,"h":"סביל בעבר: was + V3 (invented)."},
{"s":"She suggested ___ to the park.","o":["to go","go","going"],"a":2,"d":3,"h":"אחרי suggest בא gerund (V-ing)."},
{"s":"My teacher, ___ I respect a lot, is retiring.","o":["whose","whom","which"],"a":1,"d":3,"h":"whom מחליף אדם שהוא מושא של הפועל respect."},
{"s":"She is very proud ___ her son.","o":["about","of","for"],"a":1,"d":1,"h":"proud of = גאה ב..."}],
reading:[{"t":"Life on Mars?","p":"For decades, scientists have dreamed of sending people to Mars. The planet is cold, dry and covered with red dust, yet it is the most Earth-like world we can reach. Robots called rovers have already travelled across its surface and sent back thousands of photographs. They found dried-up riverbeds, which suggests that water once flowed there. Water is essential for life, so some researchers believe tiny living things may have existed on Mars long ago. A human journey would be very difficult, though. The trip would take about seven months, and astronauts would need to carry all their food, water and oxygen. Radiation from space is another serious danger. Even so, many young people hope to be among the first to walk on the red planet.","q":[{"q":"What is the main idea of the passage?","o":["Mars is an exciting target for exploration, but a human trip would be hard.","Rovers are better than astronauts.","Mars is warm and full of water."],"a":0,"d":1},{"q":"In the passage, \"essential\" means...","o":["very expensive","very important","very rare"],"a":1,"d":2},{"q":"What does the passage suggest about a journey to Mars?","o":["It would be quick and cheap.","It is planned for next year.","It would need careful planning and many supplies."],"a":2,"d":3}]},
{"t":"Think Before You Post","p":"Mia loved sharing photos online. One day she posted a picture of her new bicycle in front of her house, with the street sign clearly visible. A few days later, her older brother Noam noticed something worrying: the photo showed exactly where they lived, and her profile was open to everyone. Noam explained that strangers can collect small pieces of information, such as a school uniform, a street name or a holiday date, and put them together. Mia felt a little embarrassed, but she listened. Together they changed her settings so that only friends could see her posts, and she deleted the picture. \"I'm not saying you should stop sharing,\" Noam said. \"Just pause for a moment and ask yourself: would I be happy for a stranger to see this?\"","q":[{"q":"What is the passage mainly about?","o":["Why bicycles are expensive","Social media should never be used","Sharing personal details online can be risky, so we should be careful"],"a":2,"d":1},{"q":"In the passage, \"pause\" means...","o":["hurry up","stop for a short time","take a photo"],"a":1,"d":2},{"q":"What can we infer about Noam?","o":["He cares about his sister's safety.","He dislikes all social media.","He wants her to post more photos."],"a":0,"d":3}]},
{"t":"A School Powered by the Sun","p":"In a small town in the south of Spain, one school now produces most of its own electricity. Three years ago, the students asked their headteacher why the building used so much energy. She did not have a clear answer, so a group of pupils decided to find out. They measured how much power the lights, computers and heaters used each day. Then they wrote a proposal asking the town council to pay for solar panels on the roof. At first, the council refused because the project seemed too expensive. The students did not give up. They collected signatures, held a bake sale and invited local newspapers to visit. Finally, the council agreed. Today the panels save the school thousands of euros every year, and the money is spent on new books and sports equipment.","q":[{"q":"What is the main idea of the passage?","o":["Spain has too much sun.","A headteacher built a power station.","Students persuaded their town to put solar panels on their school."],"a":2,"d":1},{"q":"In the passage, \"proposal\" means...","o":["a kind of machine","a written plan that you suggest to others","a school rule"],"a":1,"d":2},{"q":"What can we infer about the students?","o":["They were determined.","They gave up easily.","They did not care about money."],"a":0,"d":3}]},
{"t":"Stranded at the Airport","p":"Our holiday began badly. We arrived at the airport two hours early, but a screen showed that our flight to Rome was delayed because of heavy fog. An hour later it was cancelled completely. Hundreds of tired passengers stood in a long queue at the information desk, and my little sister began to cry. Dad stayed calm. He found a quieter corner, opened his laptop and booked us seats on the first flight the next morning. The airline also gave us vouchers for dinner and a hotel room. At first I was furious, but the evening turned out to be fun. We played cards in the hotel restaurant, and Mum told us stories about her own travel disasters. \"Every problem becomes a good story later,\" she laughed.","q":[{"q":"What is the main idea of the passage?","o":["The family never travels again.","Airlines always give free hotels.","A cancelled flight spoils the plan, but the family handles it well."],"a":2,"d":1},{"q":"In the passage, \"furious\" means...","o":["very angry","very sleepy","very surprised"],"a":0,"d":2},{"q":"Why does Mum say \"Every problem becomes a good story later\"?","o":["She wants to write a book.","She believes bad experiences can become good memories.","She enjoyed the long queue."],"a":1,"d":3}]},
{"t":"The Lantern Festival","p":"Every autumn, the town of Valmora celebrates the Lantern Festival. For weeks, families and schools prepare paper lanterns of every size and colour. Some are shaped like fish or dragons, while others carry messages of hope. On the night of the festival, the streets are closed to cars and thousands of people walk slowly towards the river, each carrying a glowing lantern. Musicians play at street corners, and vendors sell sweet rice cakes and hot tea. At midnight, everyone places their lanterns on the water, and the river fills with floating lights. Visitors often say it is the most peaceful sight they have ever seen. The festival began over two hundred years ago, but the tradition is still strong because each generation teaches the next how to make the lanterns.","q":[{"q":"What is the passage mainly about?","o":["A yearly festival of glowing lanterns that keeps an old tradition alive","How to build a river","Why cars are dangerous"],"a":0,"d":1},{"q":"In the passage, \"vendors\" are...","o":["people who play music","tourists who take photos","people who sell things"],"a":2,"d":2},{"q":"Why is the tradition still strong?","o":["The town is very large.","Each generation teaches the next one.","Tickets are very cheap."],"a":1,"d":3}]},
{"t":"Saving for a Dream","p":"Leo wanted a professional camera, but it cost more than six hundred shekels. His parents said they would not buy it, so he decided to earn the money himself. He started by walking his neighbours' dogs after school, and soon he had four regular customers. He also sold his old comics online. Every Friday he wrote down how much he had saved and put the money in a jar. It was slower than he expected, and sometimes he was tempted to spend a little on snacks or games. His friend Yael suggested a simple rule: ten shekels from every payment went straight into the jar before he bought anything. After five months, Leo finally had enough. \"The camera is great,\" he told her, \"but the best part was proving to myself that I could do it.\"","q":[{"q":"What is the main idea of the passage?","o":["Dogs are good business.","Leo saves patiently to buy something he wants.","Leo's parents are unfair."],"a":1,"d":1},{"q":"In the passage, \"tempted\" means...","o":["forced","too tired","wanting to do something you should avoid"],"a":2,"d":2},{"q":"What did Leo value most?","o":["Proving to himself that he could reach his goal","The brand of the camera","Having more free time"],"a":0,"d":3}]}],
sentences:`If I had known about the test, I would have studied more.|אילו הייתי יודע על המבחן, הייתי לומד יותר.|3
The scientists discovered a new species of frog in the rainforest.|המדענים גילו מין חדש של צפרדע ביער הגשם.|2
She asked me whether I had ever visited a foreign country.|היא שאלה אותי אם אי פעם ביקרתי במדינה זרה.|3
Our flight was delayed, so we waited at the airport for hours.|הטיסה שלנו התעכבה, אז חיכינו בשדה התעופה שעות.|2
I wish I could speak three languages fluently.|הלוואי שהייתי יכול לדבר שלוש שפות באופן שוטף.|2
You should never share your password with anyone.|לעולם אל תשתף את הסיסמה שלך עם אף אחד.|1
The new phone is much faster than my old one.|הטלפון החדש מהיר הרבה יותר מהישן שלי.|1
Thousands of fans gathered outside the stadium before the final.|אלפי אוהדים התאספו מחוץ לאצטדיון לפני הגמר.|2
He is saving money so that he can buy a bicycle.|הוא חוסך כסף כדי שיוכל לקנות אופניים.|2
My grandmother taught me how to bake bread when I was ten.|סבתא שלי לימדה אותי לאפות לחם כשהייתי בן עשר.|2
The festival attracts visitors from all over the world every summer.|הפסטיבל מושך מבקרים מכל רחבי העולם בכל קיץ.|2
It is important to eat a balanced diet and exercise regularly.|חשוב לאכול תזונה מאוזנת ולהתאמן באופן קבוע.|2
By the time we arrived, the concert had already started.|עד שהגענו, הקונצרט כבר התחיל.|3
The teacher suggested working in pairs to finish faster.|המורה הציעה לעבוד בזוגות כדי לסיים מהר יותר.|3
I can't afford to buy those shoes because they cost too much.|אני לא יכול להרשות לעצמי לקנות את הנעליים האלה כי הן עולות יותר מדי.|2
He didn't go to school because he had a high fever.|הוא לא הלך לבית הספר כי היה לו חום גבוה.|1
The city is planning to build more bicycle lanes next year.|העיר מתכננת לבנות עוד שבילי אופניים בשנה הבאה.|2
We took a lot of photos, but none of them were good.|צילמנו הרבה תמונות, אבל אף אחת מהן לא הייתה טובה.|2
Don't forget to bring your swimming costume and a towel.|אל תשכח להביא בגד ים ומגבת.|1
She has been practising the piano since she was six.|היא מתאמנת בפסנתר מאז שהייתה בת שש.|2
Nobody believed him, even though he was telling the truth.|אף אחד לא האמין לו, למרות שהוא אמר את האמת.|3
The more people recycle, the cleaner our streets will be.|ככל שיותר אנשים ימחזרו, כך הרחובות שלנו יהיו נקיים יותר.|3
I was about to leave when the phone rang.|עמדתי לצאת כשהטלפון צלצל.|2
Our neighbours are very friendly and always say hello.|השכנים שלנו ידידותיים מאוד ותמיד אומרים שלום.|1
The robot was designed to help elderly people at home.|הרובוט תוכנן לעזור לקשישים בבית.|2
If you want to improve, you have to practise every day.|אם אתה רוצה להשתפר, אתה חייב להתאמן כל יום.|1
He congratulated her on winning the national chess tournament.|הוא בירך אותה על זכייתה בטורניר השחמט הארצי.|3
Could you tell me where the nearest pharmacy is?|תוכל להגיד לי איפה בית המרקחת הקרוב ביותר?|2
They stayed in a small hotel near the old harbour.|הם התארחו בבית מלון קטן ליד הנמל הישן.|1
She felt proud of herself for finishing the marathon.|היא הרגישה גאה בעצמה על שסיימה את המרתון.|2
Our team lost the match, but we played really well.|הקבוצה שלנו הפסידה במשחק, אבל שיחקנו ממש טוב.|1
I used to be afraid of the dark when I was little.|פעם פחדתי מהחושך כשהייתי קטן.|2
This museum is open every day except on Mondays.|המוזיאון הזה פתוח בכל יום חוץ מימי שני.|1
Having finished her homework, she went out to meet her friends.|לאחר שסיימה את שיעורי הבית, היא יצאה לפגוש את חברותיה.|3
Volunteers cleaned the beach and collected more than fifty bags of rubbish.|מתנדבים ניקו את החוף ואספו יותר מחמישים שקיות אשפה.|2
I'm not used to getting up so early in the morning.|אני לא רגיל לקום כל כך מוקדם בבוקר.|3
You'd better take a coat because it's getting colder outside.|כדאי שתיקח מעיל כי בחוץ נהיה קר יותר.|2
The company will announce its new product next week.|החברה תכריז על המוצר החדש שלה בשבוע הבא.|2
He pretended not to hear the question and changed the subject.|הוא העמיד פנים שלא שמע את השאלה והחליף נושא.|3
My cousin works as a journalist for a famous newspaper.|בן דודי עובד כעיתונאי בעיתון מפורסם.|1
Please don't make so much noise because the baby is sleeping.|בבקשה אל תעשו כל כך הרבה רעש כי התינוק ישן.|1
The path was so steep that we had to rest twice.|השביל היה כל כך תלול שהיינו צריכים לנוח פעמיים.|2
Everyone has the right to express their own opinion.|לכל אחד יש זכות להביע את דעתו.|3
The exhibition about space exploration opens on Sunday morning.|התערוכה על חקר החלל נפתחת ביום ראשון בבוקר.|2
She would have called you if she had had your number.|היא הייתה מתקשרת אליך אילו היה לה המספר שלך.|3`,
opposites:`wild|tame|2
minor|major|3
vague|precise|3
vacant|occupied|3
strict|lenient|3
humble|arrogant|3
genuine|fake|2
mild|severe|3
harmful|harmless|2
lengthen|shorten|2
outdoor|indoor|1
rapid|gradual|3
combine|separate|2
hire|fire|2
advance|retreat|3
raise|lower|1
modest|boastful|3
clumsy|graceful|3
attach|detach|3
dull|exciting|2
ignorant|knowledgeable|3
pride|shame|2
thrive|decline|3
punish|reward|2
obedient|disobedient|3`,
categories:[{"he":"כלי עבודה","w":["hammer","screwdriver","drill","ladder","wrench","pliers","saw"]},
{"he":"בתיאטרון","w":["stage","curtain","rehearsal","script","applause","spotlight","backstage"]},
{"he":"מתכות","w":["iron","copper","silver","steel","aluminium","bronze","zinc"]},
{"he":"בחווה","w":["tractor","barn","harvest","scarecrow","orchard","haystack","plough"]},
{"he":"בקמפינג","w":["campfire","compass","sleeping bag","flashlight","binoculars","tent","trail"]},
{"he":"בבית משפט","w":["courtroom","jury","witness","verdict","trial","defendant","prosecutor"]},
{"he":"בספרייה","w":["novel","biography","dictionary","encyclopedia","atlas","magazine","librarian"]},
{"he":"תכונות אופי","w":["loyal","greedy","arrogant","ambitious","creative","humble","stubborn"]}]
};

"use strict";
/* ============ 1:1 TALK WITH THE COACH: the coach speaks English, the student answers by picking a reply ============
   Each talk is a small graph: the reply chosen decides the next line. A reply with a grammar mistake gets a gentle
   correction (and the talk goes on); a silly reply gets a funny reaction. The end of a talk sets a plan for the next
   match: +4 to one line (ATT / MID / DEF / GK), one match only. Points are paid once a day per talk.
   Loaded after coach.js and club.js; wraps coachBonus (ratings) and clubAfterMatch (to use the plan up). */
const TALKS={
 prematch:{ico:'⚽',he:'לפני המשחק הגדול',start:'a',n:{
  a:{c:"Hi {N}! Big match today. How are you feeling?",h:'היי {N}! משחק גדול היום. איך אתם מרגישים?',o:[
    ["I feel great, coach!",'אני מרגיש מצוין, מאמן!','plan','g'],
    ["I'm a bit nervous.",'אני קצת לחוץ.','nerv','g'],
    ["I is very tired.",'אני עייף מאוד.','plan','x',"We say \"I am tired\", not \"I is tired\". OK, drink some water and rest a little."]]},
  nerv:{c:"That's normal. Even top players feel nervous. What helps you relax?",h:'זה נורמלי. גם שחקני צמרת לחוצים. מה עוזר לכם להירגע?',o:[
    ["I listen to music.",'אני מקשיב למוזיקה.','plan','g'],
    ["I take deep breaths.",'אני נושם עמוק.','plan','g'],
    ["I eats a banana.",'אני אוכל בננה.','plan','x',"Almost! \"I eat a banana\" - no \"s\" after \"I\". Bananas are great before a match!"]]},
  plan:{c:"Good. Now the plan: should we attack or defend today?",h:'יופי. עכשיו התוכנית: לתקוף היום או להגן?',o:[
    ["Let's attack! We need goals.",'בואו נתקוף! צריך גולים.','att','g'],
    ["We should defend and wait.",'כדאי להגן ולחכות.','def','g'],
    ["Let's control the middle.",'בואו נשלוט באמצע.','mid','g']]},
  att:{c:"Brave choice! Who should take the shots?",h:'בחירה אמיצה! מי צריך לבעוט?',o:[
    ["Our striker. He is very fast.",'החלוץ שלנו. הוא מהיר מאוד.','eAtt','g'],
    ["Me! Pass me the ball!",'אני! תמסרו לי!','eAtt','g'],
    ["The goalkeeper should shoot.",'השוער צריך לבעוט.','eAtt','r',"Ha ha! Funny. The goalkeeper stays in the goal!"]]},
  def:{c:"Smart. Where must our defenders stand?",h:'חכם. איפה המגינים צריכים לעמוד?',o:[
    ["Close to our goal.",'קרוב לשער שלנו.','eDef','g'],
    ["Close together, near each other.",'צמודים, קרוב אחד לשני.','eDef','g'],
    ["Behind the goalkeeper.",'מאחורי השוער.','eDef','r',"Behind the goalkeeper? That's outside the pitch!"]]},
  mid:{c:"Nice. What do our midfielders need to do?",h:'נחמד. מה הקשרים שלנו צריכים לעשות?',o:[
    ["Pass the ball quickly.",'למסור את הכדור מהר.','eMid','g'],
    ["Run a lot and help everyone.",'לרוץ הרבה ולעזור לכולם.','eMid','g'],
    ["Sleep on the bench.",'לישון על הספסל.','eMid','r',"Sleep? No way! Midfielders run more than anyone."]]},
  eAtt:{c:"Great talk, {N}. Go out there and score!",h:'שיחה מעולה, {N}. צאו לשם ותבקיעו!',end:'ATT'},
  eDef:{c:"Perfect. Nobody scores against us today!",h:'מושלם. אף אחד לא מבקיע לנו היום!',end:'DEF'},
  eMid:{c:"Excellent. Pass, move, and win!",h:'מצוין. למסור, לזוז ולנצח!',end:'MID'}}},
 loss:{ico:'😔',he:'אחרי הפסד',start:'a',n:{
  a:{c:"We lost the last game. What went wrong?",h:'הפסדנו במשחק האחרון. מה השתבש?',o:[
    ["Our defense was too slow.",'ההגנה שלנו הייתה איטית מדי.','d1','g'],
    ["We didn't pass enough.",'לא מסרנו מספיק.','m1','g'],
    ["The referee was bad!",'השופט היה גרוע!','ref','r',"Maybe. But we can only change what WE do."]]},
  ref:{c:"So, what can WE do better next time?",h:'אז מה אנחנו יכולים לעשות טוב יותר בפעם הבאה?',o:[
    ["We can run faster.",'אנחנו יכולים לרוץ מהר יותר.','d1','g'],
    ["We can talk more on the pitch.",'אנחנו יכולים לדבר יותר על המגרש.','m1','g'],
    ["We can to win.",'אנחנו יכולים לנצח.','m1','x',"Good idea, wrong grammar: \"We can win\" - no \"to\" after \"can\"."]]},
  d1:{c:"True. What will you practice this week?",h:'נכון. על מה תתאמנו השבוע?',o:[
    ["I will practice tackling.",'אתאמן על תיקולים.','eDef','g'],
    ["I practice yesterday.",'התאמנתי אתמול.','eDef','x',"Say \"I practiced yesterday\" for the past, or \"I will practice\" for the future."],
    ["I will practice saving penalties.",'אתאמן על עצירת פנדלים.','eGk','g']]},
  m1:{c:"Right. How can we keep the ball longer?",h:'נכון. איך נחזיק בכדור יותר זמן?',o:[
    ["Short and quick passes.",'מסירות קצרות ומהירות.','eMid','g'],
    ["Everybody runs into space.",'כולם רצים לשטח פנוי.','eMid','g'],
    ["We hide the ball in a bag.",'נחביא את הכדור בתיק.','eMid','r',"Ha! That is not allowed, I'm afraid."]]},
  eDef:{c:"I like it. A strong defense wins games. Don't give up!",h:'אהבתי. הגנה חזקה מנצחת משחקים. לא מוותרים!',end:'DEF'},
  eGk:{c:"Great idea. Our goalkeeper will be a wall!",h:'רעיון מעולה. השוער שלנו יהיה חומה!',end:'GK'},
  eMid:{c:"Yes! Next game we pass like champions.",h:'כן! במשחק הבא נמסור כמו אלופים.',end:'MID'}}},
 newplayer:{ico:'🤝',he:'שחקן חדש בקבוצה',start:'a',n:{
  a:{c:"We have a new player from Spain. He doesn't speak Hebrew. What will you say to him?",h:'יש לנו שחקן חדש מספרד. הוא לא מדבר עברית. מה תגידו לו?',o:[
    ["Welcome to the team!",'ברוך הבא לקבוצה!','b','g'],
    ["Where are you from?",'מאיפה אתה?','spain','g'],
    ["Go away!",'לך מפה!','b','r',"Hey! That's not nice. In this team we help each other."]]},
  spain:{c:"Good question! He says: \"I am from Madrid.\" What can you ask next?",h:'שאלה טובה! הוא אומר: "אני ממדריד". מה אפשר לשאול עכשיו?',o:[
    ["What position do you play?",'באיזו עמדה אתה משחק?','pos','g'],
    ["How old are you?",'בן כמה אתה?','b','g'],
    ["What you name is?",'מה השם שלך?','b','x',"Close! The question is \"What is your name?\""]]},
  pos:{c:"He says: \"I play in the middle.\" Great, we need a midfielder! He is a little shy. How can we help him?",h:'הוא אומר: "אני משחק באמצע". מעולה, צריך קשר! הוא קצת ביישן. איך נעזור לו?',o:[
    ["Let's pass him the ball a lot.",'בואו נמסור לו הרבה.','eMid','g'],
    ["We can practice together after training.",'אפשר להתאמן יחד אחרי האימון.','eMid','g']]},
  b:{c:"He is a little shy. How can we help him?",h:'הוא קצת ביישן. איך נעזור לו?',o:[
    ["Let's pass him the ball a lot.",'בואו נמסור לו הרבה.','eMid','g'],
    ["I can show him the city.",'אני יכול להראות לו את העיר.','eFr','g'],
    ["He can't play with us.",'הוא לא יכול לשחק איתנו.','eFr','r',"Of course he can! Everybody plays in my team."]]},
  eMid:{c:"Wonderful. With friends like you, he will play great!",h:'נהדר. עם חברים כמוכם הוא ישחק מעולה!',end:'MID'},
  eFr:{c:"Thank you, {N}. A happy team is a strong team.",h:'תודה, {N}. קבוצה שמחה היא קבוצה חזקה.',end:'ATT'}}},
 training:{ico:'⏰',he:'יום אימון',start:'a',n:{
  a:{c:"Hello {N}! Training started ten minutes ago. Where were you?",h:'שלום {N}! האימון התחיל לפני עשר דקות. איפה הייתם?',o:[
    ["Sorry, I missed the bus.",'סליחה, פספסתי את האוטובוס.','ok','g'],
    ["Sorry, I was watch TV.",'סליחה, צפיתי בטלוויזיה.','ok','x',"We say \"I was watching TV\". And next time, TV after training!"],
    ["I'm not late, the clock is wrong!",'אני לא מאחר, השעון לא נכון!','ok','r',"Nice try! All the clocks are wrong? I don't think so."]]},
  ok:{c:"OK, no problem. Today we practice penalties. Where do you aim?",h:'בסדר, אין בעיה. היום מתאמנים על פנדלים. לאן אתם מכוונים?',o:[
    ["Low, in the corner.",'נמוך, לפינה.','pen','g'],
    ["High, under the bar.",'גבוה, מתחת למשקוף.','pen','g'],
    ["Right at the goalkeeper.",'ישר לשוער.','pen','r',"Hmm. The goalkeeper will say thank you and catch it!"]]},
  pen:{c:"Good! And when you are the goalkeeper, what do you watch?",h:'יופי! וכשאתם השוער, על מה מסתכלים?',o:[
    ["I watch the ball.",'אני מסתכל על הכדור.','eGk','g'],
    ["I watch the player's feet.",'אני מסתכל על הרגליים של הבועט.','eGk','g'],
    ["I watch the birds.",'אני מסתכל על הציפורים.','eAtt','r',"The birds? Then the ball goes in! Let's work on your shooting instead."]]},
  eGk:{c:"Excellent training today. Our goal is safe!",h:'אימון מצוין היום. השער שלנו בטוח!',end:'GK'},
  eAtt:{c:"Good job today. Your shots are getting stronger!",h:'עבודה טובה היום. הבעיטות שלכם מתחזקות!',end:'ATT'}}},
 transfer:{ico:'✍️',he:'קבוצה אחרת רוצה אתכם',start:'a',n:{
  a:{c:"{N}, I have news. A big club called and they want you. What do you think?",h:'{N}, יש לי חדשות. קבוצה גדולה התקשרה והיא רוצה אתכם. מה דעתכם?',o:[
    ["Wow! Which club is it?",'וואו! איזו קבוצה?','club','g'],
    ["I want to stay here with my friends.",'אני רוצה להישאר כאן עם החברים שלי.','stay','g'],
    ["I goes there tomorrow!",'אני הולך לשם מחר!','club','x',"Easy! We say \"I will go\" or \"I am going\" - not \"I goes\"."]]},
  club:{c:"It's the Lexicon Lions, the best team in the league. But I need you here. Can I ask you to stay?",h:'זאת לקסיקון ליונס, הקבוצה הכי טובה בליגה. אבל אני צריך אתכם כאן. אפשר לבקש שתישארו?',o:[
    ["OK, I will stay. This is my team.",'בסדר, אשאר. זאת הקבוצה שלי.','stay','g'],
    ["Only if I can be the captain!",'רק אם אהיה הקפטן!','capt','g'],
    ["Give me a hundred ice creams.",'תן לי מאה גלידות.','stay','r',"A hundred? You will be sick! Let's talk about football."]]},
  capt:{c:"Ha! You are a leader. OK - if you play well this month, you can wear the armband.",h:'הא! אתם מנהיגים. בסדר, אם תשחקו טוב החודש, תוכלו לענוד את סרט הקפטן.',o:[
    ["Deal! I will lead the team.",'סגרנו! אוביל את הקבוצה.','eAtt','g'],
    ["Thank you, coach. I won't let you down.",'תודה, מאמן. לא אאכזב אותך.','eMid','g']]},
  stay:{c:"That makes me very happy. How can you help the team this season?",h:'זה משמח אותי מאוד. איך תעזרו לקבוצה העונה?',o:[
    ["I will score more goals.",'אבקיע יותר גולים.','eAtt','g'],
    ["I will help the young players.",'אעזור לשחקנים הצעירים.','eMid','g'],
    ["I will defend like a wall.",'אגן כמו חומה.','eDef','g']]},
  eAtt:{c:"Fantastic. Your goals will win us the league!",h:'פנטסטי. הגולים שלכם יביאו לנו את האליפות!',end:'ATT'},
  eMid:{c:"That's the spirit of a real team player.",h:'זאת הרוח של שחקן קבוצתי אמיתי.',end:'MID'},
  eDef:{c:"Great. Nobody will pass you!",h:'מעולה. אף אחד לא יעבור אתכם!',end:'DEF'}}},
 injury:{ico:'🩹',he:'נפצעתם באימון',start:'a',n:{
  a:{c:"Ouch! You fell in training. Where does it hurt?",h:'אאוץ\'! נפלתם באימון. איפה כואב?',o:[
    ["My knee hurts a little.",'הברך שלי כואבת קצת.','doc','g'],
    ["It's my ankle.",'זה הקרסול שלי.','doc','g'],
    ["My knee hurt yesterday and today.",'הברך שלי כאבה אתמול והיום.','doc','x',"Good try! For today we say \"My knee hurts\". \"Hurt\" without \"s\" is for yesterday."]]},
  doc:{c:"The doctor says you need three days of rest. How do you feel about that?",h:'הרופא אומר שצריך שלושה ימי מנוחה. איך אתם מרגישים עם זה?',o:[
    ["I'm sad, but I understand.",'אני עצוב, אבל אני מבין.','rest','g'],
    ["Can I watch the training?",'אפשר לצפות באימון?','rest','g'],
    ["No! I will play now!",'לא! אני אשחק עכשיו!','rest','r',"No way! A hurt player can get hurt worse. Rest first!"]]},
  rest:{c:"Good. While you rest, what can you do for the team?",h:'יופי. בזמן שאתם נחים, מה אפשר לעשות בשביל הקבוצה?',o:[
    ["I can cheer for my friends.",'אני יכול לעודד את החברים שלי.','eMid','g'],
    ["I can watch videos of our games.",'אני יכול לצפות בסרטונים של המשחקים שלנו.','eDef','g'],
    ["I can practice my English!",'אני יכול לתרגל אנגלית!','eAtt','g']]},
  eMid:{c:"Wonderful. A team is more than eleven players.",h:'נפלא. קבוצה היא יותר מאחד עשר שחקנים.',end:'MID'},
  eDef:{c:"Smart! You will see every mistake we make.",h:'חכם! תראו כל טעות שאנחנו עושים.',end:'DEF'},
  eAtt:{c:"Ha! Good idea. Come back strong!",h:'הא! רעיון טוב. תחזרו חזקים!',end:'ATT'}}},
 final:{ico:'🏆',he:'ערב הגמר',start:'a',n:{
  a:{c:"Tomorrow is the final. It's the biggest game of the year. Are you ready?",h:'מחר הגמר. זה המשחק הכי גדול של השנה. אתם מוכנים?',o:[
    ["I was born ready!",'נולדתי מוכן!','sleep','g'],
    ["Yes, but I'm a little scared.",'כן, אבל אני קצת מפחד.','scared','g'],
    ["Yes, I am ready since Monday.",'כן, אני מוכן מיום שני.','sleep','x',"Nice! The correct way: \"I have been ready since Monday\"."]]},
  scared:{c:"Being scared means you care. What will you think about before kickoff?",h:'לפחד אומר שאכפת לכם. על מה תחשבו לפני שריקת הפתיחה?',o:[
    ["All the good games we played.",'על כל המשחקים הטובים ששיחקנו.','sleep','g'],
    ["My family in the stands.",'על המשפחה שלי ביציע.','sleep','g']]},
  sleep:{c:"Great. What will you do tonight?",h:'מעולה. מה תעשו הערב?',o:[
    ["I will go to bed early.",'אלך לישון מוקדם.','plan','g'],
    ["I will eat a healthy dinner.",'אוכל ארוחת ערב בריאה.','plan','g'],
    ["Play video games all night!",'אשחק במחשב כל הלילה!','plan','r',"All night? Then you'll sleep during the final!"]]},
  plan:{c:"Last question: if we are losing at half-time, what do we do?",h:'שאלה אחרונה: אם אנחנו מפסידים במחצית, מה עושים?',o:[
    ["We attack with everybody!",'תוקפים עם כולם!','eAtt','g'],
    ["We stay calm and keep the ball.",'נשארים רגועים ושומרים על הכדור.','eMid','g'],
    ["We close our goal first.",'קודם סוגרים את השער שלנו.','eDef','g']]},
  eAtt:{c:"Yes! We never give up. See you at the final!",h:'כן! אנחנו אף פעם לא מוותרים. נתראה בגמר!',end:'ATT'},
  eMid:{c:"Calm heads win finals. I believe in you!",h:'ראש רגוע מנצח גמרים. אני מאמין בכם!',end:'MID'},
  eDef:{c:"A clean sheet first, then the goals will come.",h:'קודם שער נקי, ואז יגיעו הגולים.',end:'DEF'}}},
 analyst:{ico:'📊',he:'ניתוח משחק (מתקדם)',adv:true,start:'a',n:{
  a:{c:"Let's analyse the last match. Their midfield dominated possession. Why do you think that happened?",h:'בואו ננתח את המשחק האחרון. הקישור שלהם שלט בהחזקת הכדור. למה לדעתכם זה קרה?',o:[
    ["They had more players in the centre than we did.",'היו להם יותר שחקנים באמצע מאשר לנו.','b','g'],
    ["Our passes were too slow and predictable.",'המסירות שלנו היו איטיות וצפויות מדי.','b','g'],
    ["They was more stronger than us.",'הם היו חזקים יותר מאיתנו.','b','x',"Two fixes: \"They were stronger\" - \"were\" with \"they\", and never \"more stronger\"."]]},
  b:{c:"Interesting. If you were the coach, what would you have changed at half-time?",h:'מעניין. אם אתם הייתם המאמן, מה הייתם משנים במחצית?',o:[
    ["I would have added another midfielder.",'הייתי מוסיף עוד קשר.','c','g'],
    ["I would have pressed them higher up the pitch.",'הייתי לוחץ עליהם גבוה יותר במגרש.','c','g'],
    ["I will change if I was coach.",'אני אשנה אם הייתי מאמן.','c','x',"Use the conditional: \"If I were the coach, I would change...\""]]},
  c:{c:"Good thinking. Which statistic matters most to you: possession, shots on target, or distance covered?",h:'חשיבה טובה. איזה נתון הכי חשוב לכם: החזקת כדור, בעיטות למסגרת או מרחק ריצה?',o:[
    ["Shots on target, because goals win matches.",'בעיטות למסגרת, כי גולים מנצחים משחקים.','eAtt','g'],
    ["Possession, because they can't score without the ball.",'החזקת כדור, כי בלי כדור הם לא יכולים להבקיע.','eMid','g'],
    ["Distance covered, because hard work pays off.",'מרחק ריצה, כי עבודה קשה משתלמת.','eDef','g']]},
  eAtt:{c:"A striker's mind! We'll focus on finishing this week.",h:'מחשבה של חלוץ! השבוע נתמקד בסיומת.',end:'ATT'},
  eMid:{c:"Spoken like a true playmaker. Control the ball, control the game.",h:'מדברים כמו קשר אמיתי. שולטים בכדור, שולטים במשחק.',end:'MID'},
  eDef:{c:"Exactly. Effort is the one thing we can always control.",h:'בדיוק. מאמץ זה הדבר היחיד שתמיד בשליטתנו.',end:'DEF'}}},
 captain:{ico:'🎽',he:'נאום הקפטן (מתקדם)',adv:true,start:'a',n:{
  a:{c:"You've been chosen as captain. Before the derby, the team needs a speech. How would you start?",h:'נבחרתם לקפטן. לפני הדרבי הקבוצה צריכה נאום. איך תתחילו?',o:[
    ["Guys, we've worked so hard for this moment.",'חבר\'ה, עבדנו כל כך קשה בשביל הרגע הזה.','b','g'],
    ["Listen up! Nobody remembers the team that gave up.",'תקשיבו! אף אחד לא זוכר את הקבוצה שוויתרה.','b','g'],
    ["Everybody have to listen me.",'כולם צריכים להקשיב לי.','b','x',"Better: \"Everybody has to listen to me\" - \"everybody\" takes \"has\", and we \"listen to\" someone."]]},
  b:{c:"Strong opening. One player looks nervous and hasn't said a word. What do you tell him?",h:'פתיחה חזקה. שחקן אחד נראה לחוץ ולא אמר מילה. מה תגידו לו?',o:[
    ["Don't worry, we've got your back out there.",'אל תדאג, אנחנו מאחוריך שם בחוץ.','c','g'],
    ["Remember why you fell in love with football.",'תזכור למה התאהבת בכדורגל.','c','g'],
    ["Stop being a baby.",'תפסיק להיות תינוק.','c','r',"A captain lifts people up - he doesn't put them down. Try again next time!"]]},
  c:{c:"And the final words before you walk out of the tunnel?",h:'ומה המילים האחרונות לפני שיוצאים מהמנהרה?',o:[
    ["Whatever happens, we leave everything on the pitch.",'מה שלא יקרה, משאירים הכל על המגרש.','eMid','g'],
    ["Let's make our fans proud tonight!",'בואו נגרום לאוהדים שלנו להיות גאים הערב!','eAtt','g'],
    ["Defend together, win together.",'מגינים ביחד, מנצחים ביחד.','eDef','g']]},
  eMid:{c:"Goosebumps! That is what a captain sounds like.",h:'צמרמורת! ככה נשמע קפטן.',end:'MID'},
  eAtt:{c:"The fans will hear us tonight. Go get them!",h:'האוהדים ישמעו אותנו הערב. קדימה!',end:'ATT'},
  eDef:{c:"Together. I couldn't have said it better.",h:'ביחד. לא הייתי אומר את זה טוב יותר.',end:'DEF'}}}}
/* ---------- more talks (each one a small graph, like the first ones) ---------- */
Object.assign(TALKS,{
 bench:{ico:'🪑',he:'על הספסל היום',ctx:false,start:'a',n:{
  a:{c:"{N}, I know you wanted to start today. How do you feel about sitting on the bench?",h:'{N}, אני יודע שרציתם להתחיל היום. איך אתם מרגישים לגבי הספסל?',o:[
    ["I'm disappointed, but I understand.",'אני מאוכזב, אבל אני מבין.','talk','g'],
    ["I want to play in every game!",'אני רוצה לשחק בכל משחק!','talk','g'],
    ["I am disappoint.",'אני מאוכזב.','talk','x',"We say \"I am disappointed\" - to describe a feeling we use the ending \"-ed\"."]]},
  talk:{c:"Thank you for being honest. A substitute can change a whole game. What will you do when you come on?",h:'תודה על הכנות. מחליף יכול לשנות משחק שלם. מה תעשו כשתיכנסו?',o:[
    ["I will run hard and press their defenders.",'אני ארוץ חזק וללחוץ על המגינים שלהם.','cheer','g'],
    ["I will keep the ball and stay calm.",'אשמור על הכדור ואהיה רגוע.','cheer','g'],
    ["I will sit and wait for a pass.",'אשב ואחכה למסירה.','cheer','r',"Sit and wait? On the pitch we move, always!"]]},
  cheer:{c:"Good. And until then, how can you help from the bench?",h:'יופי. ועד אז, איך אפשר לעזור מהספסל?',o:[
    ["I can watch their weak points.",'אני יכול לשים לב לנקודות החלשות שלהם.','eDef','g'],
    ["I can cheer loudly for my team.",'אני יכול לעודד בקול את הקבוצה שלי.','eMid','g'],
    ["I can look at my phone.",'אני יכול להסתכל בטלפון.','eMid','r',"The phone? Eyes on the game, please - I may need you any minute."]]},
  eDef:{c:"That's a coach's eye. Stay ready, I will call you soon.",h:'זה מבט של מאמן. תישארו מוכנים, אקרא לכם בקרוב.',end:'DEF'},
  eMid:{c:"I like your attitude. Be ready - a good substitute is a weapon.",h:'אהבתי את הגישה. תהיו מוכנים, מחליף טוב הוא נשק.',end:'MID'}}},
 mistake:{ico:'😬',he:'אחרי טעות גדולה',ctx:false,start:'a',n:{
  a:{c:"Don't look so sad, {N}. Everybody misses chances. Tell me what happened.",h:'אל תהיו עצובים, {N}. כולם מחמיצים הזדמנויות. ספרו לי מה קרה.',o:[
    ["I shot too high.",'בעטתי גבוה מדי.','next','g'],
    ["I was afraid to miss.",'פחדתי להחמיץ.','fear','g'],
    ["I did missed the goal.",'החמצתי את השער.','next','x',"After \"did\" we use the base verb: \"I did not miss\", or simply \"I missed\"."]]},
  fear:{c:"Being afraid is normal. What can you do just before the next shot?",h:'פחד זה נורמלי. מה אפשר לעשות רגע לפני הבעיטה הבאה?',o:[
    ["I can take a deep breath.",'אני יכול לנשום עמוק.','plan','g'],
    ["I can think about the goal, not the mistake.",'אני יכול לחשוב על השער ולא על הטעות.','plan','g'],
    ["I can never shoot again.",'אני לא אבעט יותר לעולם.','plan','r',"Never? The best strikers miss many shots - and they keep shooting!"]]},
  next:{c:"Good. What will you practice this week?",h:'יופי. על מה תתאמנו השבוע?',o:[
    ["Shooting with my weaker foot.",'בעיטות עם הרגל החלשה.','eAtt','g'],
    ["Staying calm in front of the goal.",'להישאר רגועים מול השער.','eAtt','g'],
    ["Passing to a free teammate.",'מסירה לחבר פנוי.','eMid','g']]},
  plan:{c:"Right. And if you miss again, what will you do?",h:'נכון. ואם תחמיצו שוב, מה תעשו?',o:[
    ["I will try again.",'אנסה שוב.','eAtt','g'],
    ["I will help the team in defence.",'אעזור לקבוצה בהגנה.','eDef','g'],
    ["I will cry and go home.",'אבכה ואלך הביתה.','eDef','r',"No, no! Crying is OK, but quitting is not. We keep going."]]},
  eAtt:{c:"That is the right spirit. The next goal is yours!",h:'זאת הרוח הנכונה. השער הבא שלכם!',end:'ATT'},
  eMid:{c:"Smart. A good pass is as good as a goal.",h:'חכם. מסירה טובה שווה כמו גול.',end:'MID'},
  eDef:{c:"Great attitude. Defending is a way to win, too.",h:'גישה מצוינת. גם הגנה היא דרך לנצח.',end:'DEF'}}},
 exams:{ico:'📚',he:'מבחנים ואימונים',ctx:false,start:'a',n:{
  a:{c:"{N}, I heard you have an important test this week. How is the studying going?",h:'{N}, שמעתי שיש לכם מבחן חשוב השבוע. איך הלימודים מתקדמים?',o:[
    ["It's going well. I study every day.",'זה מתקדם טוב. אני לומד כל יום.','b','g'],
    ["I'm too busy and tired.",'אני עסוק ועייף מדי.','b','g'],
    ["I study yesterday for two hours.",'למדתי אתמול שעתיים.','b','x',"For the past we say \"I studied yesterday\" - add \"-ed\"."]]},
  b:{c:"School comes first, and football is the reward. How can you plan your week?",h:'בית הספר קודם, והכדורגל הוא הפרס. איך תתכננו את השבוע?',o:[
    ["I study after school, then I train.",'אני לומד אחרי בית הספר ואז מתאמן.','c','g'],
    ["I will make a timetable.",'אכין לוח זמנים.','c','g'],
    ["I will skip the test.",'אדלג על המבחן.','c','r',"Skip the test? Good players are good students, too."]]},
  c:{c:"Smart. If you feel stressed before the test, what can help?",h:'חכם. אם אתם לחוצים לפני המבחן, מה יכול לעזור?',o:[
    ["A short walk with a ball.",'הליכה קצרה עם כדור.','eMid','g'],
    ["Talking to my friends.",'לדבר עם החברים.','eMid','g'],
    ["Sleeping well the night before.",'לישון טוב בלילה שלפני.','eDef','g'],
    ["Studying hard, just like training.",'ללמוד קשה, בדיוק כמו באימון.','eAtt','g']]},
  eMid:{c:"Balance is the secret. I'm proud of you.",h:'איזון הוא הסוד. אני גאה בכם.',end:'MID'},
  eDef:{c:"Rest well and you will think clearly. Good luck!",h:'תנוחו טוב ותחשבו בבהירות. בהצלחה!',end:'DEF'},
  eAtt:{c:"That is a winner's attitude. Go and score in the test!",h:'זאת גישה של מנצחים. לכו תבקיעו במבחן!',end:'ATT'}}},
 winning:{ico:'🔥',he:'אחרי רצף ניצחונות',ctx:false,start:'a',n:{
  a:{c:"{N}, we have won a few games in a row! How do we keep our feet on the ground?",h:'{N}, ניצחנו כמה משחקים ברצף! איך נשארים עם הרגליים על הקרקע?',o:[
    ["We stay humble and keep working.",'אנחנו נשארים צנועים וממשיכים לעבוד.','b','g'],
    ["We enjoy it, then go back to training.",'נהנים מזה ואז חוזרים לאימונים.','b','g'],
    ["We has played very well.",'שיחקנו מצוין.','b','x',"With \"we\" we say \"we have played\" - \"has\" is for he, she and it."],
    ["We are the best team ever!",'אנחנו הקבוצה הכי טובה אי פעם!','b','r',"Careful! Confidence is good, but our next opponent wants to beat us."]]},
  b:{c:"Our next opponent will be tough. What is our biggest danger?",h:'היריבה הבאה תהיה קשה. מה הסכנה הכי גדולה שלנו?',o:[
    ["Thinking the game is easy.",'לחשוב שהמשחק קל.','c','g'],
    ["Their fast attackers.",'החלוצים המהירים שלהם.','c','g'],
    ["The weather.",'מזג האוויר.','c','r',"The weather? Both teams play in the same weather!"]]},
  c:{c:"Exactly. How can we help the younger players stay focused?",h:'בדיוק. איך נעזור לשחקנים הצעירים להישאר מרוכזים?',o:[
    ["Talk to them before the game.",'לדבר איתם לפני המשחק.','eMid','g'],
    ["Show them how to train well.",'להראות להם איך מתאמנים טוב.','eDef','g'],
    ["Tell them to score a lot.",'להגיד להם להבקיע הרבה.','eAtt','g']]},
  eMid:{c:"That's what leaders do. Keep it up!",h:'ככה מנהיגים עושים. ממשיכים ככה!',end:'MID'},
  eDef:{c:"Good example is the best teacher. Well said!",h:'דוגמה טובה היא המורה הכי טוב. יפה נאמר!',end:'DEF'},
  eAtt:{c:"Ha! Goals are great, but let's also enjoy the game.",h:'הא! גולים זה נהדר, אבל בואו גם ליהנות מהמשחק.',end:'ATT'}}},
 cup:{ico:'🥇',he:'משחק גביע',ctx:false,start:'a',n:{
  a:{c:"It's a cup match - win or go home. How do you stay calm in a game like this?",h:'זה משחק גביע, מנצחים או הולכים הביתה. איך נשארים רגועים במשחק כזה?',o:[
    ["I think about one minute at a time.",'אני חושב דקה אחת בכל פעם.','b','g'],
    ["I trust my teammates.",'אני סומך על החברים שלי.','b','g'],
    ["I does not feel nervous.",'אני לא מרגיש לחוץ.','b','x',"With \"I\" we say \"I do not feel\" - \"does\" is for he, she and it."]]},
  b:{c:"If the game goes to penalties, who should take the first one?",h:'אם המשחק יגיע לפנדלים, מי צריך לבעוט ראשון?',o:[
    ["The player who feels confident.",'השחקן שמרגיש בטוח.','c','g'],
    ["I can take it!",'אני יכול לבעוט!','c','g'],
    ["The one who is the most tired.",'מי שהכי עייף.','c','r',"The most tired player? Let's pick someone fresh and sure."]]},
  c:{c:"Good. And if we are winning in the last five minutes, what do we do?",h:'יופי. ואם אנחנו מובילים בחמש הדקות האחרונות, מה עושים?',o:[
    ["Keep the ball in their half.",'שומרים על הכדור במחצית שלהם.','eMid','g'],
    ["Defend together with everybody.",'מגינים ביחד עם כולם.','eDef','g'],
    ["Go for a second goal.",'הולכים על גול שני.','eAtt','g']]},
  eMid:{c:"Smart. If they don't have the ball, they can't score.",h:'חכם. אם אין להם כדור הם לא יכולים להבקיע.',end:'MID'},
  eDef:{c:"Solid. A cup is won by teams that don't panic.",h:'יציב. גביע זוכים בו קבוצות שלא נבהלות.',end:'DEF'},
  eAtt:{c:"Brave! A second goal makes the last minutes calm.",h:'אמיץ! גול שני מרגיע את הדקות האחרונות.',end:'ATT'}}},
 teammate:{ico:'🫱🏽‍🫲🏻',he:'ויכוח עם חבר לקבוצה',ctx:false,start:'a',n:{
  a:{c:"{N}, one of your teammates told me you two had an argument. What happened?",h:'{N}, אחד החברים לקבוצה סיפר לי שרבתם. מה קרה?',o:[
    ["He didn't pass me the ball.",'הוא לא מסר לי את הכדור.','b','g'],
    ["I was angry about the game.",'כעסתי בגלל המשחק.','b','g'],
    ["He am not my friend.",'הוא לא החבר שלי.','b','x',"With \"he\" we say \"he is\" - \"am\" is only for \"I\"."]]},
  b:{c:"I understand. Teammates sometimes argue. What can you say to him?",h:'אני מבין. חברים לקבוצה לפעמים רבים. מה אפשר להגיד לו?',o:[
    ["I'm sorry for what I said.",'אני מצטער על מה שאמרתי.','c','g'],
    ["Let's start again.",'בוא נתחיל מחדש.','c','g'],
    ["Never talk to me again.",'אל תדבר איתי יותר לעולם.','c','r',"Hmm, that will not help our team. Let's think of something kinder."]]},
  c:{c:"Good. How can you show him on the pitch that you are a good teammate?",h:'יופי. איך תראו לו על המגרש שאתם חברים טובים לקבוצה?',o:[
    ["I will pass him the ball.",'אמסור לו את הכדור.','eMid','g'],
    ["I will cheer for him.",'אעודד אותו.','eAtt','g'],
    ["I will cover for him in defence.",'אחפה עליו בהגנה.','eDef','g']]},
  eMid:{c:"That's how friendships are made. Well done, {N}.",h:'ככה נבנות חברויות. כל הכבוד, {N}.',end:'MID'},
  eAtt:{c:"A team that cheers together wins together.",h:'קבוצה שמעודדת ביחד מנצחת ביחד.',end:'ATT'},
  eDef:{c:"I like that. A good teammate always has your back.",h:'אני אוהב את זה. חבר טוב לקבוצה תמיד מאחוריכם.',end:'DEF'}}}});

/* ---------- each coach has a voice: short reactions to a good answer, and their own way to close the talk ---------- */
const VOICE={
 young:{good:[["Yes! That's the energy!",'כן! זאת האנרגיה!'],["Love it, {N}!",'אוהב את זה, {N}!'],["Now we're talking!",'עכשיו מדברים!'],["Boom! Great answer.",'בום! תשובה מעולה.'],["You're fast, {N}!",'אתם מהירים, {N}!']],
  end:{ATT:["Let's run them over today! Full energy!",'בואו נרוץ עליהם היום! אנרגיה מלאה!'],MID:["Move, move, move! We never stop in the middle!",'לזוז, לזוז, לזוז! אנחנו אף פעם לא עוצרים באמצע!'],DEF:["Stay sharp back there, and run with me!",'להישאר חדים מאחור, ולרוץ איתי!'],GK:["Be quick on your feet in that goal!",'תהיו מהירים ברגליים בשער!']}},
 gloves:{good:[["Good hands, {N}!",'ידיים טובות, {N}!'],["That's a keeper's answer. Safe.",'זאת תשובה של שוערת. בטוחה.'],["Caught it. Nice.",'תפסתם את זה. יפה.'],["Clean answer, {N}.",'תשובה נקייה, {N}.'],["Exactly right.",'בדיוק נכון.']],
  end:{ATT:["Shoot low and hard. I know how a keeper thinks!",'תבעטו נמוך וחזק. אני יודעת איך שוער חושב!'],MID:["Pass it to the keeper when you're in trouble. We're always open.",'תחזירו לשוער כשקשה. אנחנו תמיד פנויים.'],DEF:["Talk to me. A keeper and defenders are one wall.",'תדברו איתי. שוער ומגינים הם חומה אחת.'],GK:["I will see you in the goal. Hands up, eyes open!",'נתראה בשער. ידיים למעלה, עיניים פקוחות!']}},
 wall:{good:[["Solid answer.",'תשובה יציבה.'],["That's how we build a wall, {N}.",'ככה בונים חומה, {N}.'],["Good. Step by step.",'טוב. צעד אחרי צעד.'],["No panic. I like it.",'בלי פאניקה. אהבתי.'],["Correct, {N}.",'נכון, {N}.']],
  end:{ATT:["Attack, but keep one eye on the back door.",'תתקפו, אבל עין אחת על הדלת האחורית.'],MID:["The middle is the wall's roof. Hold it!",'האמצע הוא הגג של החומה. תחזיקו אותו!'],DEF:["They will not pass. We stay tight and we stay calm.",'הם לא יעברו. נשארים צפופים ונשארים רגועים.'],GK:["Trust your defenders and the goal is safe.",'תסמכו על המגינים והשער בטוח.']}},
 brain:{good:[["Interesting. I see your logic.",'מעניין. אני רואה את ההיגיון שלכם.'],["That's a smart read, {N}.",'זאת קריאה חכמה, {N}.'],["Good thinking. Write it down.",'חשיבה טובה. תרשמו את זה.'],["Precisely.",'בדיוק.'],["You see the game, {N}.",'אתם רואים את המשחק, {N}.']],
  end:{ATT:["The numbers say attack. The space is there, use it.",'המספרים אומרים לתקוף. יש מקום, תנצלו אותו.'],MID:["Control the middle and the game follows. That's the plan.",'שולטים באמצע והמשחק בא אחרי. זאת התוכנית.'],DEF:["Shape and discipline. Let them make the mistakes.",'מבנה ומשמעת. שהם יעשו את הטעויות.'],GK:["Read their eyes, read the ball. Good luck.",'תקראו להם את העיניים, תקראו את הכדור. בהצלחה.']}},
 storm:{good:[["Yes! That's what I want!",'כן! את זה אני רוצה!'],["That's the spirit, {N}.",'זאת הרוח, {N}.'],["That's a goal-scorer's answer!",'זאת תשובה של מבקיע!'],["Fire!",'אש!'],["Exactly. Go and get it.",'בדיוק. לכו ותביאו את זה.']],
  end:{ATT:["Shoot! If you think about it, shoot anyway!",'תבעטו! אם חשבתם על זה, תבעטו בכל מקרה!'],MID:["Feed the strikers early and often. Be brave!",'תזינו את החלוצים מוקדם ובהרבה. תהיו אמיצים!'],DEF:["Win the ball, then go. Defending is where attacks begin.",'לוקחים כדור ואז רצים. מההגנה מתחילות ההתקפות.'],GK:["Throw it long and quick. We attack from your hands!",'תזרקו רחוק ומהר. אנחנו תוקפים מהידיים שלכם!']}},
 prof:{good:[["Ah, that's the answer of a player with a future.",'אה, זאת תשובה של שחקן עם עתיד.'],["Thirty years in football, {N}, and I like that answer.",'שלושים שנה בכדורגל, {N}, ואני אוהב את התשובה הזאת.'],["Very good. You listen well.",'טוב מאוד. אתם מקשיבים היטב.'],["Mm, yes. That is wisdom.",'ממ, כן. זאת חוכמה.'],["I played like that once.",'פעם שיחקתי ככה.']],
  end:{ATT:["I scored many goals. The secret is to stay calm, not to hurry.",'הבקעתי הרבה גולים. הסוד הוא להישאר רגועים, לא למהר.'],MID:["The middle is where the game is decided. Take your time, {N}.",'באמצע המשחק מוכרע. קחו את הזמן, {N}.'],DEF:["Experience says: the team that doesn't lose the ball, doesn't lose.",'הניסיון אומר: קבוצה שלא מאבדת כדור, לא מפסידה.'],GK:["A good keeper is a calm keeper. I will be watching.",'שוער טוב הוא שוער רגוע. אני אהיה שם ואצפה.']}},
 aide:{good:[["Good answer.",'תשובה טובה.'],["Well said, {N}.",'יפה נאמר, {N}.'],["Yes, exactly.",'כן, בדיוק.'],["I like that.",'אני אוהב את זה.']],
  end:{ATT:["Go out there and attack with confidence.",'צאו לשם ותתקפו בביטחון.'],MID:["Control the middle and enjoy the game.",'תשלטו באמצע ותהנו מהמשחק.'],DEF:["Stay together and keep it tight at the back.",'תישארו ביחד ותשמרו על הגנה צפופה.'],GK:["Be brave in the goal. The team is behind you.",'תהיו אמיצים בשער. הקבוצה מאחוריכם.']}}};
const pickOf=a=>a[Math.floor(Math.random()*a.length)];

/* a first line that fits what really happened in the last match (read from the club history) */
function ctxLine(p){
  const h=(p.club&&p.club.hist)||[],l=h[h.length-1];if(!l)return null;
  let k=0;for(let i=h.length-1;i>=0&&h[i].r==='w';i--)k++;
  const O='⁨'+String(l.o||'them').slice(0,30)+'⁩',sc=`${l.a}-${l.b}`;
  if(k>=3)return {c:`${k} wins in a row - I'm proud of you!`,h:`${k} ניצחונות ברצף, אני גאה בכם!`};
  if(l.r==='w')return {c:`Nice win against ${O}, ${sc}.`,h:`ניצחון יפה על ${O}, ${sc}.`};
  if(l.r==='d')return {c:`A ${sc} draw with ${O}. Not bad.`,h:`תיקו ${sc} עם ${O}. לא רע.`};
  return {c:`I know the ${sc} against ${O} was hard.`,h:`אני יודע שה-${sc} מול ${O} היה קשה.`};
}
// which talk fits now: after a loss the "loss" talk, after a winning run the "winning" talk, otherwise the one before a match
function ctRecommend(p){const h=(p.club&&p.club.hist)||[],l=h[h.length-1];if(!l)return 'prematch';
  let k=0;for(let i=h.length-1;i>=0&&h[i].r==='w';i--)k++;
  return k>=2?'winning':l.r==='l'?'loss':'prematch'}

['loss','newplayer','transfer','injury'].forEach(k=>{TALKS[k].ctx=false});
const TALK_PTS=10,TALK_BOOST=4,LINE_HE={ATT:'התקפה',MID:'קישור',DEF:'הגנה',GK:'שער'};
const talkCoach=p=>{const c=typeof coachOf==='function'&&coachOf(p);return c?{n:c.n,ico:c.ico,g:c.g,k:p.coach}:{n:'עוזר המאמן',ico:'🧑‍🏫',g:'',k:'aide'}};
const fillN=(s,p)=>s.replace(/\{N\}/g,p.name);
const talkPaid=(p,id)=>p.talks&&p.talks.d===dayStr()&&p.talks.k.includes(id);

// the plan from the talk: +4 to one line in the next match only
if(typeof coachBonus==='function'){const _cb=coachBonus;coachBonus=function(p,r){_cb(p,r);if(p.talkPlan&&r[p.talkPlan]!=null)r[p.talkPlan]+=TALK_BOOST}}
if(typeof clubAfterMatch==='function'){const _ca=clubAfterMatch;clubAfterMatch=function(...a){_ca(...a);const p=cur();if(p&&p.talkPlan){p.talkPlan=null;save(p)}}}

(window.MODALS=window.MODALS||{}).ctalk=m=>{
  const p=cur(),C=m.T&&m.T.rep?m.T.who:talkCoach(p),rec=p&&!m.id?ctRecommend(p):'';
  if(!m.id){
    return `<div class="modal-bg" data-act="closeModalBg"><div class="modal ctalk"><h2>💬 שיחה אישית עם ${C.g==='f'?'המאמנת':'המאמן'}</h2>
      <p class="muted ctintro" style="margin-top:-4px"><span class="tface big">${coachHead(C,p,false)}</span><span>${esc(C.n)} ${C.g==='f'?'מדברת':'מדבר'} איתכם באנגלית. בוחרים תשובה, והשיחה ממשיכה לפי מה שעניתם. בסוף מקבלים תוכנית למשחק הבא.</span></p>
      <div class="talkpick">${Object.entries(TALKS).sort((x,y)=>(y[0]===rec)-(x[0]===rec)).map(([k,t])=>`<button type="button" class="talkopt${k===rec?' rec':''}" data-act="ct_pick" data-k="${k}"><span>${t.ico}</span><b>${t.he}</b>${k===rec?'<small class="rectag">מומלץ עכשיו</small>':''}${t.adv?'<small class="advtag">מתקדם</small>':''}<small class="muted">${talkPaid(p,k)?'דיברתם היום · בלי נקודות':'עד ‎+'+TALK_PTS*3+' נקודות'}</small></button>`).join('')}</div>
      ${p.talkPlan?`<p style="font-size:14px">📋 כבר יש לכם תוכנית למשחק הבא: ‎+${TALK_BOOST} ל${LINE_HE[p.talkPlan]}. שיחה חדשה תחליף אותה.</p>`:''}
      <div class="actions"><button class="btn ghost" data-act="closeModal">סגירה</button></div></div></div>`;
  }
  const T=m.T||TALKS[m.id],node=T.n[m.at],R=m.T&&m.T.rep;
  const bubbles=m.log.map(b=>b.who==='c'?`<div class="tb coach"><span class="tface">${coachHead(C,cur(),R)}</span><div><p class="en" dir="ltr">${esc(b.en)}</p>${m.he&&b.he?`<p class="the">${esc(b.he)}</p>`:''}</div><button class="tsay" data-act="ct_say" data-t="${esc(b.en)}" aria-label="להשמיע">🔊</button></div>`
    :b.who==='fix'?`<div class="tb fix" dir="ltr">✏️ ${esc(b.en)}</div>`
    :`<div class="tb me ${b.k}"><p class="en" dir="ltr">${esc(b.en)}</p></div>`).join('');
  const opts=node.end?'':node.o.map((o,i)=>`<button type="button" class="topt" data-act="ct_ans" data-i="${i}"><span class="en" dir="ltr">${esc(o[0])}</span>${m.he?`<small>${esc(o[1])}</small>`:''}</button>`).join('');
  const end=node.end?`<div class="talkend"><b>${R?'🎤 הראיון שודר בטלוויזיה!':`📋 התוכנית למשחק הבא: ‎+${TALK_BOOST} ל${LINE_HE[node.end]}`}</b>
      <div class="muted" style="font-size:13px">${m.good} תשובות טובות${m.fixes?` · ${m.fixes} תיקוני אנגלית`:''}${m.pts?` · ‎+${m.pts} נקודות`:R?' · היום כבר קיבלתם נקודות על 5 ראיונות':' · הנקודות על השיחה הזו כבר שולמו היום'}</div></div>`:'';
  const last=[...m.log].reverse().find(b=>b.who==='c');
  return `<div class="ctstage ${m.mood||''}${R?' iv':''}" id="ctstage">
    <div class="ctfig"><div class="ctbubble" dir="ltr">${last?esc(last.en):''}</div>${coachSvg(C,cur(),R)}<div class="ctname">${esc(C.n)}</div></div>
    <div class="ctside"><div class="talkhead"><h2>${T.ico} ${T.he}</h2><button class="chip" aria-pressed="${!!m.he}" data-act="ct_he">תרגום לעברית</button></div>
      <div class="talklog" id="talklog">${bubbles}</div>${opts?`<div class="topts">${opts}</div>`:''}${end}
      <div class="actions">${node.end?R?`<button class="btn primary" data-act="closeModal">סיום</button>`:`<button class="btn primary" data-act="closeModal">יאללה למשחק!</button><button class="btn ghost" data-act="ct_more">שיחה אחרת</button>`:`<button class="btn ghost" data-act="ct_stop">סיום השיחה</button>`}</div></div></div>`;
};
function talkGo(m,at){
  const p=cur(),T=m.T||TALKS[m.id],node=T.n[at];m.at=at;
  let en=fillN(node.c,p),he=fillN(node.h,p);const vc=VOICE[T.rep?'rep':talkCoach(p).k];
  if(node.end&&vc&&vc.end[node.end]&&Math.random()<.6){const v=vc.end[node.end];en=fillN(v[0],p);he=fillN(v[1],p)}
  else if(m.react&&!node.end){en=fillN(m.react[0],p)+' '+en;he=fillN(m.react[1],p)+' '+he}
  m.react=null;
  if(at===T.start&&!T.rep&&T.ctx!==false){const cx=ctxLine(p);if(cx){en=cx.c+' '+en;he=cx.h+' '+he}}
  m.log.push({who:'c',en,he});
  if(node.end&&T.rep){p.interviews=(p.interviews||0)+1;if(!p.ivDay||p.ivDay.d!==dayStr())p.ivDay={d:dayStr(),n:0};
    if(p.ivDay.n<5){p.ivDay.n++;m.pts=m.good*TALK_PTS;if(m.pts)addCoins(p,m.pts)}save(p)}
  else if(node.end){p.talkPlan=node.end;p.talkN=(p.talkN||0)+1;
    if(!talkPaid(p,m.id)){if(!p.talks||p.talks.d!==dayStr())p.talks={d:dayStr(),k:[]};p.talks.k.push(m.id);m.pts=m.good*TALK_PTS;if(m.pts)addCoins(p,m.pts)}
    save(p)}
  if(node.end)m.mood='happy';
  const spoken=en.replace(/[\u2066-\u2069]/g,'');renderModal();speak(spoken);ctTalking(spoken);
  const lg=$('#talklog');if(lg)lg.scrollTop=lg.scrollHeight;
  if(node.end)setTimeout(()=>{if(UI.modal===m){m.mood='';}},1500);
}
/* ---------- the coach as a character: a realistic head-and-shoulders portrait that breathes, blinks, talks, nods and smiles.
   Every coach has a look of their own (skin, hair, glasses, beard, clothes); the TV reporter holds a microphone. ---------- */
(function(){
const hx=h=>{h=String(h).replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return isNaN(n)?[35,130,74]:[n>>16&255,n>>8&255,n&255]};
const mixc=(c,t,a)=>{const A=hx(c),B=hx(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')};
const dk=(c,a)=>mixc(c,'#000000',a),lt=(c,a)=>mixc(c,'#ffffff',a);
const LOOKS={
 young:{skin:'#d9a67e',hair:'#251b15',style:'curly',eyes:'#4a3222',out:'track'},
 gloves:{skin:'#efc6a5',hair:'#9b4a24',style:'ponytail',eyes:'#3f7f5a',out:'track',f:1},
 wall:{skin:'#c68b60',hair:'#1f1a17',style:'short',eyes:'#3a2a1d',face:'beard',out:'jacket'},
 brain:{skin:'#e9bd97',hair:'#6a5646',style:'side',eyes:'#4d6f8c',face:'glasses',out:'quarter'},
 storm:{skin:'#b97c52',hair:'#16110f',style:'long',eyes:'#2c1f17',out:'track',f:1},
 prof:{skin:'#e4b690',hair:'#d5d5d5',style:'receding',eyes:'#5b7a95',face:'mustache',age:1,out:'blazer'},
 aide:{skin:'#dfaa80',hair:'#3a2e27',style:'short',eyes:'#41301f',out:'track'},
 rep:{skin:'#f1cbab',hair:'#3a2216',style:'bob',eyes:'#5a3b24',out:'blazerf',f:1,mic:1}};

function parts(C,p,rep){
  const L=LOOKS[rep?'rep':(C&&C.k&&LOOKS[C.k]?C.k:'aide')],team=safeColor((p&&p.color)||'#23824a');
  const sk=L.skin,skd=dk(sk,.2),skdd=dk(sk,.38),skl=lt(sk,.14),hair=L.hair,hairD=dk(hair,.32),hairL=lt(hair,.25),brow=dk(hair,.2),f=!!L.f;
  const lip=mixc(sk,f?'#b8434f':'#a85058',f?.55:.4),lipd=dk(lip,.25);
  const grey=hair==='#d5d5d5';
  const defs=`<defs>
    <radialGradient id="cfskin" cx="42%" cy="34%" r="78%"><stop offset="0" stop-color="${skl}"/><stop offset=".55" stop-color="${sk}"/><stop offset="1" stop-color="${skd}"/></radialGradient>
    <linearGradient id="cfneck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skdd}"/><stop offset=".5" stop-color="${skd}"/><stop offset="1" stop-color="${sk}"/></linearGradient>
    <linearGradient id="cfhair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hairL}"/><stop offset=".35" stop-color="${hair}"/><stop offset="1" stop-color="${hairD}"/></linearGradient>
    <linearGradient id="cfjk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lt(team,.1)}"/><stop offset="1" stop-color="${dk(team,.28)}"/></linearGradient>
    <linearGradient id="cfbl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4654"/><stop offset="1" stop-color="#1c242d"/></linearGradient>
    <linearGradient id="cfqz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#56677a"/><stop offset="1" stop-color="#2f3b49"/></linearGradient>
    <linearGradient id="cfjn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c3d52"/><stop offset="1" stop-color="#17222f"/></linearGradient></defs>`;

  /* hair that sits behind the head and neck */
  const back=L.style==='long'?`<path d="M110 12C64 12 48 52 50 102C51 142 44 172 36 204L184 204C176 172 169 142 170 102C172 52 156 12 110 12Z" fill="url(#cfhair)"/>`
    :L.style==='bob'?`<path d="M110 14C66 14 52 54 54 98C55 120 56 134 62 146L158 146C164 134 165 120 166 98C168 54 154 14 110 14Z" fill="url(#cfhair)"/>`
    :L.style==='ponytail'?`<path d="M148 42C178 46 190 84 182 124C179 142 173 156 166 170C160 150 164 130 156 110Z" fill="url(#cfhair)"/><path d="M150 52q10 6 14 14" stroke="${hairD}" stroke-width="2" fill="none"/>`:'';

  const neck=`<path d="M91 112L91 172Q110 190 129 172L129 112Z" fill="url(#cfneck)"/><path d="M91 140Q110 160 129 140L129 156Q110 174 91 156Z" fill="${skdd}" opacity=".35"/>`;

  /* clothes */
  const crest=`<g transform="translate(144 212)"><path d="M0 0h20v15q0 9-10 13Q0 24 0 15Z" fill="#fff"/><path d="M2.5 2.5h15v12q0 6.5-7.500 10Q2.500 21 2.500 14.500Z" fill="${dk(team,.15)}"/><circle cx="10" cy="12" r="4.200" fill="#fff"/></g>`;
  const hand=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})"><ellipse cx="0" cy="0" rx="10.500" ry="11" fill="${sk}"/><g fill="${sk}" stroke="${skd}" stroke-width=".8"><rect x="-10" y="4" width="5" height="14" rx="2.500"/><rect x="-5" y="5" width="5" height="16" rx="2.500"/><rect x="0" y="5" width="5" height="15" rx="2.500"/><rect x="5" y="4" width="4.500" height="12" rx="2.200"/></g><ellipse cx="-11" cy="-1" rx="4.200" ry="8" fill="${sk}" stroke="${skd}" stroke-width=".8" transform="rotate(22 -11 -1)"/></g>`;
  let body='',armL='',armR='';
  const sleeve=(d,c,w)=>`<path d="${d}" fill="none" stroke="${dk(c,.3)}" stroke-width="${w+4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const BODY='M4 304L4 250C4 210 38 186 82 172C92 184 100 190 110 192C120 190 128 184 138 172C182 186 216 210 216 250L216 304Z';
  const clip=`<g transform="rotate(-7 80 268)"><rect x="52" y="226" width="54" height="76" rx="5" fill="#6d4e32"/><rect x="57" y="233" width="44" height="64" rx="2" fill="#f7f6f2"/><path d="M62 243h34M62 251h34M62 259h26M62 267h30M62 275h20" stroke="#9aa3ab" stroke-width="1.600"/><rect x="69" y="222" width="22" height="10" rx="3" fill="#b9bfc6"/></g>`;
  if(L.out==='track'||L.out==='jacket'){
    const c=L.out==='jacket'?'#1f2c3a':team,fill=L.out==='jacket'?'url(#cfjn)':'url(#cfjk)',acc=L.out==='jacket'?team:'#ffffff';
    body=`<path d="${BODY}" fill="${fill}"/>
      <path d="M30 218C44 198 66 184 84 176L90 186C70 194 52 206 40 226Z" fill="${acc}" opacity=".92"/><path d="M190 218C176 198 154 184 136 176L130 186C150 194 168 206 180 226Z" fill="${acc}" opacity=".92"/>
      <path d="M76 168Q110 204 144 168L152 180Q110 220 68 180Z" fill="${dk(c,.3)}"/>
      <path d="M92 164Q110 200 128 164L121 161Q110 182 99 161Z" fill="#f2f4f6"/>
      <path d="M110 196L110 304" stroke="${dk(c,.45)}" stroke-width="2.600"/><rect x="106.500" y="192" width="7" height="12" rx="2" fill="#c9ced4"/>${crest}`;
    armL=`<g class="armL">${sleeve('M34 206L24 262L64 278',c,36)}${clip}${hand(66,276,-10)}</g>`;
    armR=`<g class="armR">${sleeve('M186 206L198 260L170 282',c,36)}${hand(166,284,10)}</g>`;
  }else if(L.out==='quarter'){
    body=`<path d="${BODY}" fill="url(#cfqz)"/><path d="M76 168Q110 206 144 168L150 178Q110 218 70 178Z" fill="#2a3542"/><path d="M92 164Q110 198 128 164L124 161Q110 178 96 161Z" fill="#e9edf1"/>
      <path d="M110 190L110 304" stroke="#1b232d" stroke-width="2.400"/>${crest}`;
    armL=`<g class="armL">${sleeve('M34 206L24 262L64 278','#4a5b6e',36)}${clip}${hand(66,276,-10)}</g>`;
    armR=`<g class="armR">${sleeve('M186 206L198 260L170 282','#4a5b6e',36)}${hand(166,284,10)}</g>`;
  }else{
    const tie=!f;
    body=`<path d="${BODY}" fill="url(#cfbl)"/>
      <path d="M86 164L110 262L134 164L124 160Q110 196 96 160Z" fill="${f?'#f7f8fa':'#f4f6f8'}"/>
      ${tie?`<path d="M105 178h10l5 62-10 14-10-14z" fill="${team}"/><path d="M106 178h8l-4 10z" fill="${dk(team,.3)}"/>`:`<path d="M96 160Q110 190 124 160" fill="none" stroke="#dde1e6" stroke-width="2"/>`}
      <path d="M78 168L70 186L104 262L108 232L92 200Z" fill="#2a3440"/><path d="M142 168L150 186L116 262L112 232L128 200Z" fill="#2a3440"/>
      ${f?`<path d="M96 166C94 200 100 226 110 244C120 226 126 200 124 166" fill="none" stroke="#c62828" stroke-width="2.600"/><g transform="translate(97 240)"><rect width="26" height="34" rx="3" fill="#fff"/><rect y="0" width="26" height="9" rx="3" fill="#c62828"/><text x="13" y="7" text-anchor="middle" font-size="5.500" font-weight="800" fill="#fff" font-family="sans-serif">PRESS</text><circle cx="13" cy="19" r="5" fill="#d8c0a8"/><path d="M5 31q8-9 16 0z" fill="#8a97a6"/></g>`:''}`;
    if(L.mic){
      armL=`<g class="armL">${sleeve('M34 206L24 262L58 282','#2a3440',34)}${hand(60,282,-10)}</g>`;
      armR=`<g class="armR">${sleeve('M186 206L206 244L178 202','#2a3440',34)}<path d="M171 214L182 172" stroke="#1b1f24" stroke-width="9" stroke-linecap="round"/><rect x="164" y="198" width="14" height="6" rx="2" fill="#c62828" transform="rotate(-18 171 201)"/><circle cx="184" cy="160" r="12.500" fill="#2b2f36"/><ellipse cx="180" cy="155" rx="4.500" ry="3.500" fill="#fff" opacity=".18"/><rect x="171" y="168" width="26" height="5" rx="2.500" fill="#c62828"/>${hand(177,206,20,.95)}</g>`;
    }else{
      armL=`<g class="armL">${sleeve('M34 206L24 262L64 278','#2a3440',36)}${clip}${hand(66,276,-10)}</g>`;
      armR=`<g class="armR">${sleeve('M186 206L198 260L170 282','#2a3440',36)}${hand(166,284,10)}</g>`;
    }
  }

  /* the head: ears, face, hair, eyes, brows, nose, mouth */
  const eyeG=(cx,id,flip)=>`<g class="eye"><clipPath id="cfe${id}"><path d="M${cx-10} 78Q${cx} 69 ${cx+10} 78Q${cx} 86 ${cx-10} 78Z"/></clipPath>
      <path d="M${cx-10} 78Q${cx} 69 ${cx+10} 78Q${cx} 86 ${cx-10} 78Z" fill="#f6f2ec"/>
      <g clip-path="url(#cfe${id})"><circle cx="${cx+(flip?-.6:.6)}" cy="78" r="5.400" fill="${L.eyes}"/><circle cx="${cx+(flip?-.6:.6)}" cy="78" r="2.700" fill="#0d0d0f"/><circle cx="${cx+2}" cy="76" r="1.300" fill="#fff" opacity=".9"/></g>
      <path d="M${cx-11} 78.500Q${cx} 68 ${cx+11} 78.500" fill="none" stroke="${dk(hair,.4)}" stroke-width="2.200" stroke-linecap="round"/>
      ${f?`<path d="M${flip?cx+11:cx-11} 78.500l${flip?3:-3} -2.600" stroke="${dk(hair,.4)}" stroke-width="1.800" stroke-linecap="round"/>`:''}
      <path d="M${cx-8} 80.500Q${cx} 86 ${cx+8} 80.500" fill="none" stroke="${skdd}" stroke-width="1" opacity=".4"/></g>`;
  const front=({
    short:`<path d="M65 82C59 46 78 18 110 18C142 18 161 46 155 82C152 64 146 54 138 48C124 54 96 54 82 48C74 56 68 66 65 82Z" fill="url(#cfhair)"/><path d="M84 34Q110 22 138 34" stroke="${hairL}" stroke-width="2" fill="none" opacity=".4"/>`,
    curly:`<g fill="url(#cfhair)"><circle cx="72" cy="58" r="11"/><circle cx="76" cy="40" r="12"/><circle cx="90" cy="28" r="12"/><circle cx="108" cy="22" r="12"/><circle cx="126" cy="24" r="12"/><circle cx="142" cy="34" r="12"/><circle cx="150" cy="52" r="11"/><circle cx="148" cy="68" r="8"/></g><path d="M66 80C60 38 82 20 110 20C138 20 160 38 154 80C150 64 144 56 136 52C122 56 98 56 84 52C76 58 69 66 66 80Z" fill="url(#cfhair)"/>`,
    side:`<path d="M65 82C58 44 80 16 112 17C146 18 162 46 155 82C152 62 146 52 134 46C118 52 100 44 86 54C74 58 68 66 65 82Z" fill="url(#cfhair)"/><path d="M92 38Q120 22 150 46" stroke="${hairL}" stroke-width="2" fill="none" opacity=".45"/>`,
    ponytail:`<path d="M65 84C58 44 80 17 112 17C146 18 162 46 156 86C152 64 142 52 126 46C108 50 90 46 80 56C72 62 67 72 65 84Z" fill="url(#cfhair)"/><rect x="150" y="48" width="9" height="7" rx="3" fill="${team}" transform="rotate(25 154 51)"/>`,
    long:`<path d="M63 96C56 48 78 16 110 16C142 16 164 48 157 96C152 64 134 46 112 44C90 46 68 64 63 96Z" fill="url(#cfhair)"/><path d="M82 30Q110 18 138 30" stroke="${hairL}" stroke-width="2" fill="none" opacity=".4"/>`,
    bob:`<path d="M62 106C56 48 78 14 110 14C142 14 164 48 158 106C156 74 146 54 128 46C106 54 78 56 66 76Z" fill="url(#cfhair)"/><path d="M80 28Q110 14 142 30" stroke="${hairL}" stroke-width="2" fill="none" opacity=".4"/>`,
    receding:`<path d="M65 80C60 60 64 46 76 40C72 52 73 66 75 78Z" fill="url(#cfhair)"/><path d="M155 80C160 60 156 46 144 40C148 52 147 66 145 78Z" fill="url(#cfhair)"/><path d="M80 36Q110 20 140 36" stroke="${hair}" stroke-width="2.400" fill="none" opacity=".55"/>`})[L.style]||'';
  const faceHair=L.face==='beard'?`<path d="M67 86C66 118 86 142 110 142C134 142 154 118 153 86C150 98 142 108 130 108C124 104 96 104 90 108C78 108 70 98 67 86Z" fill="url(#cfhair)" opacity=".95"/>`
    :L.face==='mustache'?`<path d="M91 108Q110 98 129 108Q120 115 110 110Q100 115 91 108Z" fill="${dk(hair,.15)}"/>`:'';
  const stubble=!L.face&&!f&&L.out==='track'&&L.style==='short'?`<path d="M72 98C80 122 96 134 110 134C124 134 140 122 148 98C140 118 124 124 110 124C96 124 80 118 72 98Z" fill="${hairD}" opacity=".13"/>`:'';
  const glasses=L.face==='glasses'?`<g fill="rgba(210,235,255,.14)" stroke="#23262b" stroke-width="2.200"><rect x="76" y="66" width="31" height="24" rx="9"/><rect x="113" y="66" width="31" height="24" rx="9"/></g><path d="M107 76Q110 73 113 76M76 74L66 72M144 74L154 72" stroke="#23262b" stroke-width="2" fill="none"/>`:'';
  const wrinkles=L.age?`<g fill="none" stroke="${skdd}" stroke-width="1.400" stroke-linecap="round" opacity=".38"><path d="M84 52Q110 47 136 52M88 58Q110 54 132 58"/><path d="M78 80l-6 -3M78 84l-6 2M142 80l6 -3M142 84l6 2"/><path d="M92 106Q88 116 92 124M128 106Q132 116 128 124"/></g>`:'';
  const mouth=`<g class="mshut"><path d="M94 119Q102 113 110 116Q118 113 126 119Q110 123 94 119Z" fill="${lip}"/><path d="M96 120Q110 130 124 120Q110 124 96 120Z" fill="${lt(lip,.12)}"/><path d="M94 119Q110 124 126 119" stroke="${lipd}" stroke-width="1.300" fill="none"/></g>
    <g class="msmile"><path d="M92 117Q102 113 110 115.500Q118 113 128 117Q110 124 92 117Z" fill="${lip}"/><path d="M95 119Q110 133 125 119Q110 126 95 119Z" fill="#f7f3ee"/><path d="M95 119Q110 133 125 119" stroke="${lipd}" stroke-width="1.400" fill="none"/><path d="M91 116Q90 119 93 121M129 116Q130 119 127 121" stroke="${skd}" stroke-width="1.500" fill="none" opacity=".6"/></g>
    <g class="mopen"><ellipse cx="110" cy="123" rx="14" ry="9" fill="#5a1f24"/><path d="M98 118Q110 113 122 118L121 121Q110 117 99 121Z" fill="#f7f3ee"/><ellipse cx="110" cy="128" rx="7.500" ry="3.400" fill="#b5494f"/><path d="M96 118Q110 112 124 118" stroke="${lipd}" stroke-width="2" fill="none"/></g>`;
  const head=`<g class="head">
    <ellipse cx="66" cy="88" rx="6.500" ry="11" fill="${sk}"/><ellipse cx="154" cy="88" rx="6.500" ry="11" fill="${sk}"/><path d="M65 82q-3 7 0 14M155 82q3 7 0 14" stroke="${skd}" stroke-width="1.800" fill="none" opacity=".6"/>
    <path d="M110 20C78 20 66 48 66 78C66 100 74 120 90 132C98 138 104 140 110 140C116 140 122 138 130 132C146 120 154 100 154 78C154 48 142 20 110 20Z" fill="url(#cfskin)"/>
    <path d="M67 78C67 102 77 122 93 132C80 126 70 110 68 92Z" fill="${skd}" opacity=".35"/><path d="M153 78C153 102 143 122 127 132C140 126 150 110 152 92Z" fill="${skd}" opacity=".35"/>
    <circle cx="82" cy="100" r="9" fill="#d96a6a" opacity=".1"/><circle cx="138" cy="100" r="9" fill="#d96a6a" opacity=".1"/>
    ${stubble}${faceHair}${front}${wrinkles}
    <path d="M82 71Q92 64 101 70M119 70Q128 64 138 71" stroke="${skd}" stroke-width="1.500" fill="none" opacity=".35"/>
    ${eyeG(92,'L',false)}${eyeG(128,'R',true)}
    <g class="brow" fill="none" stroke="${grey?'#a9a9a9':brow}" stroke-width="${f?3.200:4.600}" stroke-linecap="round"><path d="M77 67Q90 59 104 64"/><path d="M116 64Q130 59 143 67"/></g>
    ${glasses}
    <path d="M104 80Q100 98 101 104M116 80Q120 98 119 104" stroke="${skd}" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
    <path d="M100 105Q110 111 120 105" stroke="${skdd}" stroke-width="2.200" fill="none" opacity=".6" stroke-linecap="round"/><ellipse cx="110" cy="92" rx="3.600" ry="11" fill="#fff" opacity=".1"/>
    ${L.face==='mustache'?'':''}${mouth}${L.face==='mustache'?faceHair:''}
    <path d="M96 134Q110 142 124 134" stroke="${skd}" stroke-width="1.600" fill="none" opacity=".25"/></g>`;
  return {defs,back:`<g transform="translate(0 10)">${back}</g>`,neck,body,armL,armR,head:`<g transform="translate(0 10)">${head}</g>`};
}
window.coachSvg=function(C,p,rep){const P=parts(C,p,rep);
  return `<svg class="cfig" viewBox="0 0 220 304" aria-hidden="true">${P.defs}<ellipse cx="110" cy="302" rx="104" ry="5" fill="rgba(0,0,0,.2)"/>${P.back}${P.neck}${P.body}${P.armL}${P.armR}${P.head}</svg>`};
window.coachHead=function(C,p,rep){const P=parts(C,p,rep);
  return `<svg viewBox="36 14 148 176" aria-hidden="true">${P.defs}${P.back}${P.neck}${P.body}${P.head}</svg>`};
})();
// lip-sync: the mouth moves for about as long as the line takes to say
let ctTalkT=null;
function ctTalking(text){
  const st=$('#ctstage');if(!st)return;st.classList.add('talking');const lg=$('#talklog');if(lg)lg.scrollTop=lg.scrollHeight;clearTimeout(ctTalkT);
  ctTalkT=setTimeout(()=>{const s2=$('#ctstage');if(s2)s2.classList.remove('talking')},Math.min(9000,600+String(text).length*68));
}
/* ---------- the post-match TV interview: the reporter asks about THIS match (result, margin, opponent, home crowd, winning run, cup) ---------- */
const REPORTER={n:'מיקה, ערוץ הספורט',g:'f',ico:'🎤',k:'rep'};
VOICE.rep={good:[["Great answer.",'תשובה מצוינת.'],["Thank you, {N}.",'תודה, {N}.'],["I see.",'אני מבינה.'],["That's interesting.",'מעניין.'],["Our viewers will love that.",'הצופים שלנו יאהבו את זה.']],end:{}};
function interviewTalk(res,a,b,opp,x){x=x||{};
  const O='⁨'+String(opp||'them')+'⁩',diff=Math.abs(a-b),big=diff>=3,tight=diff===1,cs=res==='win'&&b===0,cupG=x.kind==='cup'||x.kind==='event'||x.kind==='wc';
  const coach=x.coach?'\u2068'+x.coach+'\u2069':'the coach',st=x.home&&x.stad?'⁨'+x.stad+'⁩':'';
  const fans=o=>({c:st?`The crowd at ${st} was loud today. What is your message to the fans?`:"And what is your message to the fans?",
    h:st?`הקהל ב${st} היה רועש היום. מה המסר שלכם לאוהדים?`:'ומה המסר שלכם לאוהדים?',o});
  const bye=(c,h)=>({c,h,end:'IV'});
  let N;
  if(res==='win'){
    const a0=cupG?{c:`You are through! You beat ${O} ${a}-${b}. Are you dreaming about the trophy?`,h:`עולים שלב! ניצחתם את ${O} ${a}-${b}. כבר חולמים על הגביע?`,o:[
        ["We take it one game at a time.",'אנחנו לוקחים משחק אחרי משחק.','b','g'],["Yes! We want to win the cup!",'כן! אנחנו רוצים לזכות בגביע!','b','g'],["What trophy? I forgot.",'איזה גביע? שכחתי.','b','r',"Ha ha! The big silver cup. Wake up, champion!"]]}
      :big?{c:`What a performance! ${a}-${b} against ${O}. Did you expect such a big win?`,h:`איזו הופעה! ${a}-${b} על ${O}. ציפיתם לניצחון גדול כזה?`,o:[
        ["No, but we played very well.",'לא, אבל שיחקנו מצוין.','b','g'],["Yes, we trained hard for this.",'כן, התאמנו קשה בשביל זה.','b','g'],["I am not expected it.",'לא ציפיתי לזה.','b','x',"We say \"I didn't expect it\" or \"I wasn't expecting it\"."],["It was easy. They were bad.",'זה היה קל. הם היו גרועים.','b','r',"Please be kind - respect your opponents. They play hard, too."]]}
      :tight?{c:`A close one: ${a}-${b} against ${O}. Was it a nervous ending?`,h:`משחק צמוד: ${a}-${b} על ${O}. היה סיום מלחיץ?`,o:[
        ["Yes, but we stayed calm.",'כן, אבל נשארנו רגועים.','b','g'],["A little, but the team never gave up.",'קצת, אבל הקבוצה לא ויתרה.','b','g'],["I was nervous the all game.",'הייתי לחוץ כל המשחק.','b','x',"Say \"the whole game\" or \"all game long\" - not \"the all game\"."]]}
      :{c:`What a game! You beat ${O} ${a}-${b}. How do you feel?`,h:`איזה משחק! ניצחתם את ${O} ${a}-${b}. איך אתם מרגישים?`,o:[
        ["We are very happy. The team played well.",'אנחנו מאוד שמחים. הקבוצה שיחקה טוב.','b','g'],["I feel amazing! We worked so hard.",'אני מרגיש מדהים! עבדנו כל כך קשה.','b','g'],["I am feel happy.",'אני מרגיש שמח.','b','x',"Say \"I feel happy\" or \"I am happy\" - not both together."]]};
    const after=x.streak>=3?'st':'c';
    const b1=cs?{c:"And a clean sheet! How did the defence do it?",h:'ועוד שער נקי! איך ההגנה עשתה את זה?',o:[
        ["We stayed together and talked a lot.",'נשארנו ביחד ודיברנו הרבה.',after,'g'],["Our goalkeeper was fantastic.",'השוער שלנו היה פנטסטי.',after,'g'],["We don't let them to score.",'אנחנו לא נותנים להם להבקיע.',after,'x',"After \"let\" we don't use \"to\": \"We don't let them score\"."],["The other team can't shoot.",'הקבוצה השנייה לא יודעת לבעוט.',after,'r',"Ha ha! Maybe, but let's respect them."]]}
      :Math.random()<.5?{c:"Who was the best player today?",h:'מי היה השחקן הכי טוב היום?',o:[
        ["Everyone! It was a team win.",'כולם! זה ניצחון של הקבוצה.',after,'g'],["Our goalkeeper made great saves.",'השוער שלנו עשה הצלות גדולות.',after,'g'],["Me, of course! Only me!",'אני, כמובן! רק אני!',after,'r',"Ha ha! A little modest, please!"]]}
      :{c:`What did ${coach} say at half-time?`,h:`מה ${x.coach||'המאמן'} אמר במחצית?`,o:[
        ["Keep calm and play your game.",'להישאר רגועים ולשחק את המשחק שלנו.',after,'g'],["Move the ball faster.",'להזיז את הכדור מהר יותר.',after,'g'],["Believe in yourselves.",'להאמין בעצמכם.',after,'g']]};
    N={a:a0,b:b1,
      st:{c:`That's ${x.streak} wins in a row! What is your secret?`,h:`זה ${x.streak} ניצחונות ברצף! מה הסוד שלכם?`,o:[
        ["Hard work and good friends.",'עבודה קשה וחברים טובים.','c','g'],["We never stop learning.",'אנחנו אף פעם לא מפסיקים ללמוד.','c','g'],["I eat a lot of bananas!",'אני אוכל הרבה בננות!','c','r',"Ha! Bananas are great, but I think the real secret is teamwork."]]},
      c:fans([["Thank you for your support!",'תודה על התמיכה!','e','g'],["See you at the next game!",'נתראה במשחק הבא!','e','g'],["Fans is the best.",'האוהדים הכי טובים.','e','x',"\"The fans are the best\" - fans is plural, so we use \"are\"."]]),
      e:bye("Thank you, and congratulations!",'תודה, ומזל טוב!')};
    if(!(x.streak>=3))delete N.st;
  }else if(res==='draw'){
    const a0=a===0?{c:`A goalless draw against ${O}. Not many chances today, right?`,h:`תיקו 0-0 מול ${O}. לא היו הרבה הזדמנויות היום, נכון?`,o:[
        ["Their defence was very strong.",'ההגנה שלהם הייתה חזקה מאוד.','b','g'],["We had chances, but we didn't score.",'היו לנו הזדמנויות, אבל לא הבקענו.','b','g'],["We shoot ten times and zero goals.",'בעטנו עשר פעמים ואפס גולים.','b','x',"For something finished we use the past: \"We shot ten times\"."]]}
      :a>=2?{c:`A ${a}-${b} thriller against ${O}! Lots of goals on both sides. How was it?`,h:`תיקו מטורף ${a}-${b} מול ${O}! הרבה גולים משני הצדדים. איך היה?`,o:[
        ["It was exciting from start to finish.",'זה היה מרגש מההתחלה ועד הסוף.','b','g'],["We should defend better.",'אנחנו צריכים להגן טוב יותר.','b','g'],["I am very tired, I can not talk.",'אני עייף מאוד, אני לא יכול לדבר.','b','r',"Ha ha! Take a deep breath, champion - just two more questions."]]}
      :{c:`A ${a}-${b} draw against ${O}. Are you happy with the result?`,h:`תיקו ${a}-${b} מול ${O}. אתם מרוצים מהתוצאה?`,o:[
        ["It's OK, but we wanted to win.",'זה בסדר, אבל רצינו לנצח.','b','g'],["Yes, they were a strong team.",'כן, הם היו קבוצה חזקה.','b','g'],["We was unlucky today.",'לא היה לנו מזל היום.','b','x',"With \"we\" use \"were\": \"We were unlucky today\"."]]};
    N={a:a0,b:Math.random()<.5?{c:"What will you change next time?",h:'מה תשנו בפעם הבאה?',o:[
        ["We need to shoot more.",'אנחנו צריכים לבעוט יותר.','c','g'],["We will defend better.",'נגן טוב יותר.','c','g'],["Nothing. We are perfect.",'כלום. אנחנו מושלמים.','c','r',"Perfect teams usually win, though!"]]}
      :{c:"Who impressed you most on the pitch today?",h:'מי הרשים אתכם הכי הרבה על המגרש היום?',o:[
        ["Our midfielders worked so hard.",'הקשרים שלנו עבדו כל כך קשה.','c','g'],["Their goalkeeper was very good.",'השוער שלהם היה טוב מאוד.','c','g'],["Nobody. It was boring.",'אף אחד. זה היה משעמם.','c','r',"Boring? Come on, every game has a hero. Look again!"]]},
      c:fans([["Thank you for coming!",'תודה שבאתם!','e','g'],["Next time we will win for you!",'בפעם הבאה ננצח בשבילכם!','e','g']]),
      e:bye("Thank you. Good luck in the next match!",'תודה. בהצלחה במשחק הבא!')};
  }else{
    const a0=big?{c:`A heavy defeat: ${a}-${b} against ${O}. How do you stay positive?`,h:`הפסד כבד: ${a}-${b} מול ${O}. איך נשארים אופטימיים?`,o:[
        ["We learn, and then we get stronger.",'לומדים, ואז נהיים חזקים יותר.','b','g'],["Tomorrow is a new day.",'מחר זה יום חדש.','b','g'],["I don't know. I want to go home.",'אני לא יודע. אני רוצה ללכת הביתה.','b','r',"I understand... but first, one deep breath. We will fix it together."]]}
      :tight?{c:`So close! ${a}-${b} against ${O}. One goal made the difference. What was missing?`,h:`כל כך קרוב! ${a}-${b} מול ${O}. גול אחד עשה את ההבדל. מה חסר?`,o:[
        ["A little bit of luck.",'קצת מזל.','b','g'],["We needed to finish our chances.",'היינו צריכים לסיים את ההזדמנויות שלנו.','b','g'],["It was the referee fault.",'זאת הייתה אשמת השופט.','b','x',"Say \"the referee's fault\" - we add 's to show whose fault it is."]]}
      :{c:`A tough day. You lost ${a}-${b} to ${O}. What happened?`,h:`יום קשה. הפסדתם ${a}-${b} ל${O}. מה קרה?`,o:[
        ["They played better than us today.",'הם שיחקו טוב יותר מאיתנו היום.','b','g'],["We made some mistakes.",'עשינו כמה טעויות.','b','g'],["The ball was too round!",'הכדור היה עגול מדי!','b','r',"Ha! The ball is always round!"]]};
    N={a:a0,b:{c:"How will the team come back?",h:'איך הקבוצה תחזור?',o:[
        ["We will train harder this week.",'נתאמן קשה יותר השבוע.','c','g'],["We will learn from our mistakes.",'נלמד מהטעויות שלנו.','c','g'],["We will to practice more.",'נתאמן יותר.','c','x',"No \"to\" after \"will\": \"We will practice more\"."]]},
      c:fans([["Sorry, fans. We will win next time!",'סליחה, אוהדים. בפעם הבאה ננצח!','e','g'],["Thank you for staying with us.",'תודה שאתם נשארים איתנו.','e','g'],["Don't come to the next game.",'אל תבואו למשחק הבא.','e','r',"Oh no! The team needs its fans!"]]),
      e:bye("Head up! Next time will be better.",'ראש למעלה! בפעם הבאה יהיה טוב יותר.')};
  }
  return {ico:'🎤',he:'ראיון אחרי המשחק',start:'a',rep:true,who:REPORTER,n:N};
}
function interviewBtn(res,a,b,o){
  if(M){const p=cur(),h=(p.club&&p.club.hist)||[];let k=0;for(let i=h.length-1;i>=0&&h[i].r==='w';i--)k++;
    const c=typeof coachOf==='function'&&coachOf(p);
    M.iv={res,a,b,o:o&&o.name,x:{kind:o&&o.kind,home:M.venue==='home',stad:typeof hasStad==='function'&&hasStad(p)?stadOf(p).name:'',streak:res==='win'?k:0,coach:c?c.n:''}}}
  return '<button class="btn green" data-act="ct_iv">🎤 ראיון לטלוויזיה</button>'}
function openTalk(){UI.modal={type:'ctalk'};renderModal()}
function coachTalkBanner(){const C=talkCoach(cur());
  return `<button class="dailybanner talkbanner" data-act="ct_open"><span>💬</span><b>שיחה עם ${esc(C.n)}</b><span class="muted">${C.g==='f'?'המאמנת מדברת':'המאמן מדבר'} באנגלית, ואתם בוחרים מה לענות. כל תשובה משנה את המשך השיחה</span><em>לדבר &larr;</em></button>`}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="ct_"]');if(!el)return;const m=UI.modal,p=cur();
  switch(el.dataset.act){
    case 'ct_open':openTalk();break;
    case 'ct_iv':{if(!M||!M.iv||M.ivDone)break;M.ivDone=true;el.disabled=true;const T=interviewTalk(M.iv.res,M.iv.a,M.iv.b,M.iv.o,M.iv.x);
      UI.modal={type:'ctalk',id:'_iv',T,log:[],good:0,fixes:0,pts:0};talkGo(UI.modal,'a');break}
    case 'ct_more':UI.modal={type:'ctalk',he:m&&m.he};renderModal();break;
    case 'ct_pick':{const T=TALKS[el.dataset.k];if(!T)break;UI.modal={type:'ctalk',id:el.dataset.k,log:[],good:0,fixes:0,pts:0,he:m&&m.he};talkGo(UI.modal,T.start);break}
    case 'ct_ans':{if(!m||m.type!=='ctalk'||!m.id)break;const node=(m.T||TALKS[m.id]).n[m.at];const o=node.o[+el.dataset.i];if(!o)break;
      m.log.push({who:'me',en:o[0],k:o[3]});
      if(o[3]==='g'){m.good++;p.correct++;if(typeof wkAdd==='function')wkAdd(p,'c');0}
      if(o[3]==='x'){m.fixes++;m.log.push({who:'fix',en:o[4]})}
      if(o[3]==='r')m.log.push({who:'c',en:o[4],he:''});
      save(p);
      m.mood=o[3]==='g'?'happy':o[3]==='x'?'oops':'laugh';
      {const vc=VOICE[m.T&&m.T.rep?'rep':talkCoach(p).k];m.react=o[3]==='g'&&vc&&Math.random()<.65?pickOf(vc.good):null}
      const say=o[3]!=='g'?o[4]:'';if(say){renderModal();speak(say);ctTalking(say);setTimeout(()=>{if(UI.modal===m){m.mood='';talkGo(m,o[2])}},Math.min(5000,1200+say.length*55))}
      else{renderModal();setTimeout(()=>{if(UI.modal===m){m.mood='';talkGo(m,o[2])}},650)}break}
    case 'ct_he':if(m){m.he=!m.he;renderModal();const lg=$('#talklog');if(lg)lg.scrollTop=lg.scrollHeight}break;
    case 'ct_say':speak(el.dataset.t);break;
    case 'ct_stop':UI.modal=null;renderModal();break;
  }
});

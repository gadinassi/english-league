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
const TALK_PTS=10,TALK_BOOST=4,LINE_HE={ATT:'התקפה',MID:'קישור',DEF:'הגנה',GK:'שער'};
const talkCoach=p=>{const c=typeof coachOf==='function'&&coachOf(p);return c?{n:c.n,ico:c.ico,g:c.g}:{n:'עוזר המאמן',ico:'🧑‍🏫',g:''}};
const fillN=(s,p)=>s.replace(/\{N\}/g,p.name);
const talkPaid=(p,id)=>p.talks&&p.talks.d===dayStr()&&p.talks.k.includes(id);

// the plan from the talk: +4 to one line in the next match only
if(typeof coachBonus==='function'){const _cb=coachBonus;coachBonus=function(p,r){_cb(p,r);if(p.talkPlan&&r[p.talkPlan]!=null)r[p.talkPlan]+=TALK_BOOST}}
if(typeof clubAfterMatch==='function'){const _ca=clubAfterMatch;clubAfterMatch=function(...a){_ca(...a);const p=cur();if(p&&p.talkPlan){p.talkPlan=null;save(p)}}}

(window.MODALS=window.MODALS||{}).ctalk=m=>{
  const p=cur(),C=m.T&&m.T.rep?m.T.who:talkCoach(p);
  if(!m.id){
    return `<div class="modal-bg" data-act="closeModalBg"><div class="modal ctalk"><h2>💬 שיחה אישית עם ${C.g==='f'?'המאמנת':'המאמן'}</h2>
      <p class="muted" style="margin-top:-4px">${C.ico} ${esc(C.n)} ${C.g==='f'?'מדברת':'מדבר'} איתכם באנגלית. בוחרים תשובה, והשיחה ממשיכה לפי מה שעניתם. בסוף מקבלים תוכנית למשחק הבא.</p>
      <div class="talkpick">${Object.entries(TALKS).map(([k,t])=>`<button type="button" class="talkopt" data-act="ct_pick" data-k="${k}"><span>${t.ico}</span><b>${t.he}</b>${t.adv?'<small class="advtag">מתקדם</small>':''}<small class="muted">${talkPaid(p,k)?'דיברתם היום · בלי נקודות':'עד ‎+'+TALK_PTS*3+' נקודות'}</small></button>`).join('')}</div>
      ${p.talkPlan?`<p style="font-size:14px">📋 כבר יש לכם תוכנית למשחק הבא: ‎+${TALK_BOOST} ל${LINE_HE[p.talkPlan]}. שיחה חדשה תחליף אותה.</p>`:''}
      <div class="actions"><button class="btn ghost" data-act="closeModal">סגירה</button></div></div></div>`;
  }
  const T=m.T||TALKS[m.id],node=T.n[m.at],R=m.T&&m.T.rep;
  const bubbles=m.log.map(b=>b.who==='c'?`<div class="tb coach"><span class="tface">${C.ico}</span><div><p class="en" dir="ltr">${esc(b.en)}</p>${m.he&&b.he?`<p class="the">${esc(b.he)}</p>`:''}</div><button class="tsay" data-act="ct_say" data-t="${esc(b.en)}" aria-label="להשמיע">🔊</button></div>`
    :b.who==='fix'?`<div class="tb fix" dir="ltr">✏️ ${esc(b.en)}</div>`
    :`<div class="tb me ${b.k}"><p class="en" dir="ltr">${esc(b.en)}</p></div>`).join('');
  const opts=node.end?'':node.o.map((o,i)=>`<button type="button" class="topt" data-act="ct_ans" data-i="${i}"><span class="en" dir="ltr">${esc(o[0])}</span>${m.he?`<small>${esc(o[1])}</small>`:''}</button>`).join('');
  const end=node.end?`<div class="talkend"><b>${R?'🎤 הראיון שודר בטלוויזיה!':`📋 התוכנית למשחק הבא: ‎+${TALK_BOOST} ל${LINE_HE[node.end]}`}</b>
      <div class="muted" style="font-size:13px">${m.good} תשובות טובות${m.fixes?` · ${m.fixes} תיקוני אנגלית`:''}${m.pts?` · ‎+${m.pts} נקודות`:R?' · היום כבר קיבלתם נקודות על 5 ראיונות':' · הנקודות על השיחה הזו כבר שולמו היום'}</div></div>`:'';
  const last=[...m.log].reverse().find(b=>b.who==='c');
  return `<div class="ctstage ${m.mood||''}" id="ctstage">
    <div class="ctfig"><div class="ctbubble" dir="ltr">${last?esc(last.en):''}</div>${coachSvg(C,cur(),R)}<div class="ctname">${esc(C.n)}</div></div>
    <div class="ctside"><div class="talkhead"><h2>${T.ico} ${T.he}</h2><button class="chip" aria-pressed="${!!m.he}" data-act="ct_he">תרגום לעברית</button></div>
      <div class="talklog" id="talklog">${bubbles}</div>${opts?`<div class="topts">${opts}</div>`:''}${end}
      <div class="actions">${node.end?R?`<button class="btn primary" data-act="closeModal">סיום</button>`:`<button class="btn primary" data-act="closeModal">יאללה למשחק!</button><button class="btn ghost" data-act="ct_more">שיחה אחרת</button>`:`<button class="btn ghost" data-act="ct_stop">סיום השיחה</button>`}</div></div></div>`;
};
function talkGo(m,at){
  const p=cur(),T=m.T||TALKS[m.id],node=T.n[at];m.at=at;m.log.push({who:'c',en:fillN(node.c,p),he:fillN(node.h,p)});
  if(node.end&&T.rep){p.interviews=(p.interviews||0)+1;if(!p.ivDay||p.ivDay.d!==dayStr())p.ivDay={d:dayStr(),n:0};
    if(p.ivDay.n<5){p.ivDay.n++;m.pts=m.good*TALK_PTS;if(m.pts)addCoins(p,m.pts)}save(p)}
  else if(node.end){p.talkPlan=node.end;p.talkN=(p.talkN||0)+1;
    if(!talkPaid(p,m.id)){if(!p.talks||p.talks.d!==dayStr())p.talks={d:dayStr(),k:[]};p.talks.k.push(m.id);m.pts=m.good*TALK_PTS;if(m.pts)addCoins(p,m.pts)}
    save(p)}
  if(node.end)m.mood='happy';
  renderModal();speak(fillN(node.c,p));ctTalking(fillN(node.c,p));
  const lg=$('#talklog');if(lg)lg.scrollTop=lg.scrollHeight;
  if(node.end)setTimeout(()=>{if(UI.modal===m){m.mood='';}},1500);
}
/* ---------- the coach as an animated character: breathes, blinks, talks, hops when happy, shakes the head at a mistake ---------- */
function coachSvg(C,p,rep){
  const shirt=rep?'#37474f':safeColor(p.color||'#23824a'),f=C.g==='f',skin=f?'#f3c9a5':'#e8b48a',hair=f?'#7a3e1d':'#2f2a26';
  return `<svg class="cfig" viewBox="0 0 220 330" aria-hidden="true">
   <ellipse cx="110" cy="318" rx="62" ry="9" fill="rgba(0,0,0,.25)"/>
   <g class="legs"><rect x="82" y="232" width="22" height="78" rx="9" fill="#1d2b36"/><rect x="116" y="232" width="22" height="78" rx="9" fill="#1d2b36"/>
     <rect x="74" y="300" width="32" height="14" rx="7" fill="#fff"/><rect x="114" y="300" width="32" height="14" rx="7" fill="#fff"/></g>
   <g class="armL"><rect x="40" y="132" width="24" height="86" rx="12" fill="${shirt}"/><circle cx="52" cy="222" r="12" fill="${skin}"/>
     ${rep?`<rect x="47" y="180" width="10" height="40" rx="4" fill="#222"/><circle cx="52" cy="176" r="12" fill="#555"/><circle cx="52" cy="176" r="9" fill="#888"/><rect x="40" y="194" width="24" height="12" rx="2" fill="#e53935"/><text x="52" y="203" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="sans-serif">TV</text>`
        :`<rect x="24" y="196" width="34" height="44" rx="4" fill="#8d6e4c"/><rect x="28" y="203" width="26" height="33" fill="#fff"/><path d="M32 211h18M32 218h18M32 225h12" stroke="#9aa" stroke-width="2"/>`}</g>
   <g class="armR"><rect x="156" y="132" width="24" height="86" rx="12" fill="${shirt}"/><circle cx="168" cy="222" r="12" fill="${skin}"/></g>
   <path d="M62 140q0-26 48-26t48 26v100H62z" fill="${shirt}"/>
   <path d="M92 116l18 20 18-20" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
   ${rep?`<path d="M104 120l6 70 6-70z" fill="#c62828"/><rect x="122" y="152" width="34" height="22" rx="3" fill="#eceff1"/><text x="139" y="167" text-anchor="middle" font-size="9" font-weight="800" fill="#37474f" font-family="sans-serif">PRESS</text>`
     :`<path d="M98 128q12 40 22 52" stroke="#333" stroke-width="2" fill="none"/><rect x="114" y="176" width="16" height="9" rx="4" fill="#c0c6cc"/>
   <text x="110" y="214" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="sans-serif">COACH</text>`}
   <g class="head">
     ${f?`<path d="M58 70q0-50 52-50t52 50v52q-14 8-22-4V70H80v48q-8 12-22 4z" fill="${hair}"/>`:''}
     <rect x="100" y="96" width="20" height="22" fill="${skin}"/>
     <circle cx="110" cy="68" r="46" fill="${skin}"/>
     <circle cx="64" cy="72" r="8" fill="${skin}"/><circle cx="156" cy="72" r="8" fill="${skin}"/>
     ${f?`<path d="M64 62q6-44 46-44t46 44q-20-20-46-22-26 2-46 22z" fill="${hair}"/>${rep?'':`<circle cx="110" cy="20" r="13" fill="${hair}"/>`}`
        :`<path d="M64 58q4-40 46-40t46 40l-4 4H68z" fill="${shirt}"/><path d="M110 58h56q4 6-2 9h-54z" fill="${shirt}" opacity=".85"/><path d="M66 60h88" stroke="rgba(0,0,0,.2)" stroke-width="3"/>`}
     <path class="brow" d="M80 61q10-5 20 0M120 61q10-5 20 0" stroke="${hair}" stroke-width="4" fill="none" stroke-linecap="round"/>
     <g class="eyes"><ellipse class="eye" cx="90" cy="70" rx="6" ry="8" fill="#22303a"/><ellipse class="eye" cx="130" cy="70" rx="6" ry="8" fill="#22303a"/>
       <circle cx="92" cy="67" r="2" fill="#fff"/><circle cx="132" cy="67" r="2" fill="#fff"/></g>
     <circle cx="80" cy="88" r="7" fill="#f28b82" opacity=".45"/><circle cx="140" cy="88" r="7" fill="#f28b82" opacity=".45"/>
     <path class="mshut" d="M96 92q14 12 28 0" stroke="#7a2e2e" stroke-width="4" fill="none" stroke-linecap="round"/>
     <ellipse class="mopen" cx="110" cy="95" rx="12" ry="9" fill="#7a2e2e"/>
   </g></svg>`;
}
// lip-sync: the mouth moves for about as long as the line takes to say
let ctTalkT=null;
function ctTalking(text){
  const st=$('#ctstage');if(!st)return;st.classList.add('talking');const lg=$('#talklog');if(lg)lg.scrollTop=lg.scrollHeight;clearTimeout(ctTalkT);
  ctTalkT=setTimeout(()=>{const s2=$('#ctstage');if(s2)s2.classList.remove('talking')},Math.min(9000,600+String(text).length*68));
}
/* ---------- the post-match TV interview: the reporter asks about THIS match (result, score, opponent) ---------- */
const REPORTER={n:'מיקה, ערוץ הספורט',g:'f',ico:'🎤'};
function interviewTalk(res,a,b,opp){
  const O=String(opp||'them'),fans=(x)=>({c:"And what is your message to the fans?",h:'ומה המסר שלכם לאוהדים?',o:x});
  const N=res==='win'?{
    a:{c:`What a game! You beat ${O} ${a}-${b}. How do you feel?`,h:`איזה משחק! ניצחתם את ${O} ${a}-${b}. איך אתם מרגישים?`,o:[
      ["We are very happy. The team played well.",'אנחנו מאוד שמחים. הקבוצה שיחקה טוב.','b','g'],
      ["I feel amazing! We worked so hard.",'אני מרגיש מדהים! עבדנו כל כך קשה.','b','g'],
      ["I am feel happy.",'אני מרגיש שמח.','b','x',"Say \"I feel happy\" or \"I am happy\" - not both together."]]},
    b:{c:"Who was the best player today?",h:'מי היה השחקן הכי טוב היום?',o:[
      ["Everyone! It was a team win.",'כולם! זה ניצחון של הקבוצה.','c','g'],
      ["Our goalkeeper made great saves.",'השוער שלנו עשה הצלות גדולות.','c','g'],
      ["Me, of course! Only me!",'אני, כמובן! רק אני!','c','r',"Ha ha! A little modest, please!"]]},
    c:fans([["Thank you for your support!",'תודה על התמיכה!','e','g'],["See you at the next game!",'נתראה במשחק הבא!','e','g'],["Fans is the best.",'האוהדים הכי טובים.','e','x',"\"The fans are the best\" - fans is plural, so we use \"are\"."]]),
    e:{c:"Thank you, and congratulations!",h:'תודה, ומזל טוב!',end:'IV'}}
   :res==='draw'?{
    a:{c:`A ${a}-${b} draw against ${O}. Are you happy with the result?`,h:`תיקו ${a}-${b} מול ${O}. אתם מרוצים מהתוצאה?`,o:[
      ["It's OK, but we wanted to win.",'זה בסדר, אבל רצינו לנצח.','b','g'],
      ["Yes, they were a strong team.",'כן, הם היו קבוצה חזקה.','b','g'],
      ["We was unlucky today.",'לא היה לנו מזל היום.','b','x',"With \"we\" use \"were\": \"We were unlucky today\"."]]},
    b:{c:"What will you change next time?",h:'מה תשנו בפעם הבאה?',o:[
      ["We need to shoot more.",'אנחנו צריכים לבעוט יותר.','c','g'],
      ["We will defend better.",'נגן טוב יותר.','c','g'],
      ["Nothing. We are perfect.",'כלום. אנחנו מושלמים.','c','r',"Perfect teams usually win, though!"]]},
    c:fans([["Thank you for coming!",'תודה שבאתם!','e','g'],["Next time we will win for you!",'בפעם הבאה ננצח בשבילכם!','e','g']]),
    e:{c:"Thank you. Good luck in the next match!",h:'תודה. בהצלחה במשחק הבא!',end:'IV'}}
   :{
    a:{c:`A tough day. You lost ${a}-${b} to ${O}. What happened?`,h:`יום קשה. הפסדתם ${a}-${b} ל${O}. מה קרה?`,o:[
      ["They played better than us today.",'הם שיחקו טוב יותר מאיתנו היום.','b','g'],
      ["We made some mistakes.",'עשינו כמה טעויות.','b','g'],
      ["The ball was too round!",'הכדור היה עגול מדי!','b','r',"Ha! The ball is always round!"]]},
    b:{c:"How will the team come back?",h:'איך הקבוצה תחזור?',o:[
      ["We will train harder this week.",'נתאמן קשה יותר השבוע.','c','g'],
      ["We will learn from our mistakes.",'נלמד מהטעויות שלנו.','c','g'],
      ["We will to practice more.",'נתאמן יותר.','c','x',"No \"to\" after \"will\": \"We will practice more\"."]]},
    c:fans([["Sorry, fans. We will win next time!",'סליחה, אוהדים. בפעם הבאה ננצח!','e','g'],["Thank you for staying with us.",'תודה שאתם נשארים איתנו.','e','g'],["Don't come to the next game.",'אל תבואו למשחק הבא.','e','r',"Oh no! The team needs its fans!"]]),
    e:{c:"Head up! Next time will be better.",h:'ראש למעלה! בפעם הבאה יהיה טוב יותר.',end:'IV'}};
  return {ico:'🎤',he:'ראיון אחרי המשחק',start:'a',rep:true,who:REPORTER,n:N};
}
function interviewBtn(res,a,b,o){if(M){M.iv={res,a,b,o:o&&o.name}}return '<button class="btn green" data-act="ct_iv">🎤 ראיון לטלוויזיה</button>'}
function openTalk(){UI.modal={type:'ctalk'};renderModal()}
function coachTalkBanner(){const C=talkCoach(cur());
  return `<button class="dailybanner talkbanner" data-act="ct_open"><span>💬</span><b>שיחה עם ${esc(C.n)}</b><span class="muted">${C.g==='f'?'המאמנת מדברת':'המאמן מדבר'} באנגלית, ואתם בוחרים מה לענות. כל תשובה משנה את המשך השיחה</span><em>לדבר &larr;</em></button>`}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="ct_"]');if(!el)return;const m=UI.modal,p=cur();
  switch(el.dataset.act){
    case 'ct_open':openTalk();break;
    case 'ct_iv':{if(!M||!M.iv||M.ivDone)break;M.ivDone=true;el.disabled=true;const T=interviewTalk(M.iv.res,M.iv.a,M.iv.b,M.iv.o);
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
      const say=o[3]!=='g'?o[4]:'';if(say){renderModal();speak(say);ctTalking(say);setTimeout(()=>{if(UI.modal===m){m.mood='';talkGo(m,o[2])}},Math.min(5000,1200+say.length*55))}
      else{renderModal();setTimeout(()=>{if(UI.modal===m){m.mood='';talkGo(m,o[2])}},650)}break}
    case 'ct_he':if(m){m.he=!m.he;renderModal();const lg=$('#talklog');if(lg)lg.scrollTop=lg.scrollHeight}break;
    case 'ct_say':speak(el.dataset.t);break;
    case 'ct_stop':UI.modal=null;renderModal();break;
  }
});

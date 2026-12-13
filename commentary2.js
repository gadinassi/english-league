"use strict";
/* ============ MORE COMMENTARY: a lot more lines for the commentators, the pundit and the stadium announcer ============
   English is spoken (beginner level, short), Hebrew is shown under it. The match never repeats a line (see pickNew in match-fx.js).
   Loaded after match-fx.js; adds to the existing COMM / ANN / PUND groups. */
(function(){
const add=(o)=>Object.keys(o).forEach(k=>{if(!COMM[k])COMM[k]=[];COMM[k].push(...o[k])});
add({
  kickoff:[['The players are ready. Here we go!','השחקנים מוכנים. יוצאים לדרך!'],['What a day for football!','איזה יום לכדורגל!'],['The crowd is loud. The game begins!','הקהל רועש. המשחק מתחיל!'],['Both teams are ready. Let the game begin!','שתי הקבוצות מוכנות. שיתחיל המשחק!']],
  half:[['The players walk off. A short rest now.','השחקנים יוצאים. מנוחה קצרה עכשיו.'],['The first half is over. What a game so far!','המחצית הראשונה נגמרה. איזה משחק עד עכשיו!'],['Half time! Time for some water.','מחצית! הזמן לקצת מים.']],
  full:[['The game is over! Thank you for watching.','המשחק נגמר! תודה שצפיתם.'],['Three whistles! The match is finished.','שלוש שריקות! המשחק הסתיים.'],['That is it! What a match!','זהו! איזה משחק!']],
  win:[['A great day for our team!','יום נהדר לקבוצה שלנו!'],['Three points! The fans are so happy!','שלוש נקודות! האוהדים כל כך שמחים!'],['Victory! The whole team is jumping!','ניצחון! כל הקבוצה קופצת!']],
  attack:[['They pass the ball quickly. Careful!','הם מוסרים מהר. זהירות!'],['A dangerous run down the side!','ריצה מסוכנת בצד!'],['The striker is running. Can we stop him?','החלוץ רץ. נצליח לעצור אותו?'],['They are coming forward with speed!','הם מתקדמים במהירות!'],['Our defenders must be ready!','המגנים שלנו חייבים להיות מוכנים!'],['A cross into the box!','הגבהה לרחבה!']],
  chance:[['Our player has space. This is dangerous!','לשחקן שלנו יש מקום. זה מסוכן!'],['He is alone in front of the goal!','הוא לבד מול השער!'],['A shot is coming! Get ready!','בעיטה בדרך! היו מוכנים!'],['The ball comes to our player. This is it!','הכדור מגיע לשחקן שלנו. הנה זה!'],['A perfect moment to score!','רגע מושלם לכבוש!'],['Everyone is standing. Will it go in?','כולם עומדים. זה ייכנס?']],
  goal:[['GOAL! {n} does it! Fantastic!','גול! {n} עושה את זה! פנטסטי!'],['GOAL! The net is shaking! Well done, {n}!','גול! הרשת רועדת! כל הכבוד {n}!'],['GOAL! {n} runs to the fans!','גול! {n} רץ אל הקהל!'],['YES! {n} scores a beautiful goal!','כן! {n} כובש גול יפהפה!'],['GOAL! Cool and calm from {n}!','גול! קור רוח מ{n}!'],['GOAL! What a moment for {n}!','גול! איזה רגע ל{n}!'],['GOAL! The keeper has no chance! Great shot!','גול! לשוער אין סיכוי! בעיטה נהדרת!']],
  against:[['They score. It is a hard moment.','הם כובשים. זה רגע קשה.'],['A goal for them. We can still win!','גול להם. עוד אפשר לנצח!'],['The ball goes in. Stay strong, team!','הכדור נכנס. להישאר חזקים, קבוצה!'],['That one hurts. Come on, we can answer!','זה כואב. יאללה, אפשר להגיב!'],['Their fans are happy now. Let us quiet them!','האוהדים שלהם שמחים עכשיו. בואו נשתיק אותם!']],
  save:[['Great defending! The ball is away.','הגנה נהדרת! הכדור נעלם.'],['A big tackle! Well done!','תיקול גדול! כל הכבוד!'],['The defender is there just in time!','המגן שם בדיוק בזמן!'],['What a block! That was close.','איזה חסימה! זה היה קרוב.'],['Cleared! Our defence is strong today.','נוקה! ההגנה שלנו חזקה היום.']],
  miss:[['The keeper makes a big save!','השוער מציל בגדול!'],['Great hands from the goalkeeper!','ידיים נהדרות של השוער!'],['He catches it safely.','הוא תופס את זה בבטחה.'],['The goalkeeper stretches and stops it!','השוער נמתח ועוצר!']],
  over:[['It flies over the goal!','זה עף מעל השער!'],['Way over! Too much power.','הרבה מעל! יותר מדי כוח.'],['Oh, the ball goes into the sky!','אוי, הכדור עולה לשמיים!']],
  wide:[['It goes wide. So close!','זה יוצא רחב. כל כך קרוב!'],['Just past the post!','ממש ליד הקורה!'],['A little to the left. Unlucky!','קצת שמאלה. חוסר מזל!'],['Almost! The crowd groans.','כמעט! הקהל נאנח.']],
  pen:[['A penalty! The crowd is quiet.','פנדל! הקהל שותק.'],['Penalty! One player, one keeper.','פנדל! שחקן אחד, שוער אחד.']],
  play:[['A nice pass to the wing.','מסירה יפה לאגף.'],['Good teamwork out there.','עבודת צוות טובה שם.'],['They try a quick one-two.','הם מנסים אחד-שניים מהיר.'],['The ball goes back to the defender.','הכדור חוזר למגן.'],['A player runs with the ball.','שחקן רץ עם הכדור.'],['A short pass, then another.','מסירה קצרה, ועוד אחת.'],['The midfielder looks for a gap.','הקשר מחפש פרצה.'],['A high ball. Who will win it?','כדור גבוה. מי ינצח אותו?'],['The ball is out. Throw-in.','הכדור יצא. זריקת אאוט.'],['A corner kick is coming.','בעיטת קרן בדרך.'],['The referee is watching closely.','השופט מסתכל מקרוב.'],['The players are running hard.','השחקנים רצים חזק.'],['The keeper shouts to his defenders.','השוער צועק למגנים שלו.'],['A good tackle in the middle!','תיקול טוב באמצע!'],['The fans sing and clap.','האוהדים שרים ומוחאים כפיים.'],['The sun is shining on the pitch.','השמש זורחת על המגרש.'],['A free kick for our team.','בעיטה חופשית לקבוצה שלנו.'],['The ball rolls slowly. They take a breath.','הכדור מתגלגל לאט. הם נושמים.'],['Back to the goalkeeper. Safe.','חזרה לשוער. בטוח.'],['They change the game. Left to right.','הם מחליפים כיוון. משמאל לימין.']],
  tired:[['Some players are very tired now.','חלק מהשחקנים עייפים מאוד עכשיו.'],['The coach looks at the bench. Maybe a change?','המאמן מסתכל על הספסל. אולי חילוף?'],['He is running slowly. He needs a rest.','הוא רץ לאט. הוא צריך מנוחה.']],
  sub:[['A fresh player comes on. Good luck!','שחקן רענן נכנס. בהצלחה!'],['A change! New energy for the team.','חילוף! אנרגיה חדשה לקבוצה.'],['The coach makes a smart change.','המאמן עושה חילוף חכם.']],
  oppsub:[['The other team makes a change.','הקבוצה השנייה מחליפה.'],['A new player for them. Watch him!','שחקן חדש אצלם. שימו לב אליו!']],
  injury:[['A player is down. We hope he is okay.','שחקן שוכב. מקווים שהוא בסדר.'],['The doctor comes to help. Stay calm.','הרופא בא לעזור. להישאר רגועים.']],
  rain:[['The rain is falling. The ball will be fast!','הגשם יורד. הכדור יהיה מהיר!']],
  wave:[['A beautiful wave around the stadium!','גל יפהפה סביב האצטדיון!']],
  keepask:[['A strong shot! Choose a side, keeper!','בעיטה חזקה! תבחר צד, שוער!'],['The striker shoots! Left or right?','החלוץ בועט! שמאלה או ימינה?']]
});
const ann=(o)=>Object.keys(o).forEach(k=>{if(!ANN[k])ANN[k]=[];ANN[k].push(...o[k])});
ann({
  kickoff:[['Welcome to our stadium. Enjoy the game, everybody!','ברוכים הבאים לאצטדיון שלנו. תהנו מהמשחק, כולם!'],['Good luck to both teams. Let the game begin!','בהצלחה לשתי הקבוצות. שיתחיל המשחק!']],
  goal:[['What a goal! Please stand and cheer!','איזה גול! נא לעמוד ולעודד!'],['Our team scores! Thank you, fans!','הקבוצה שלנו כובשת! תודה, אוהדים!']],
  against:[['The other team has scored. Keep singing, fans!','הקבוצה השנייה כבשה. המשיכו לשיר, אוהדים!']],
  sub:[['Our coach makes a change.','המאמן שלנו מבצע חילוף.']],
  oppsub:[['The visiting team makes a change.','הקבוצה האורחת מבצעת חילוף.']],
  half:[['Half time. There is water and food outside.','מחצית. יש מים ואוכל בחוץ.']],
  full:[['The match is over. Please leave slowly and safely.','המשחק נגמר. נא לצאת לאט ובבטחה.']],
  injury:[['Please stay in your seats. The doctor is helping.','נא להישאר במקומות. הרופא עוזר.']]
});
const pund=(o)=>Object.keys(o).forEach(k=>{const P=PUND[k];if(!P)return;const f=P.f,ex=o[k];P.f=()=>f().concat(ex)});
pund({
  goal:[['A very smart goal. He found the corner.','גול חכם מאוד. הוא מצא את הפינה.'],['The team worked together. Beautiful!','הקבוצה עבדה ביחד. יפהפה!'],['He did not panic. That is the secret.','הוא לא נלחץ. זה הסוד.'],['Good pass first, then a good shot.','קודם מסירה טובה, אחר כך בעיטה טובה.']],
  against:[['They need to talk more on the pitch.','הם צריכים לדבר יותר על המגרש.'],['It is only one goal. There is time.','זה רק גול אחד. יש זמן.'],['The defenders must stay close together.','המגנים חייבים להישאר קרובים אחד לשני.']],
  save:[['Good teamwork in defence.','עבודת צוות טובה בהגנה.'],['He read the game very well.','הוא קרא את המשחק מצוין.'],['That is how you stop a striker.','ככה עוצרים חלוץ.']],
  miss:[['A good shot, but the keeper was ready.','בעיטה טובה, אבל השוער היה מוכן.'],['Next time, aim for the corner.','בפעם הבאה, כוונו לפינה.']],
  over:[['Stay calm and keep your head down.','להישאר רגועים ולהוריד את הראש.'],['Power is good, but aim is better.','כוח זה טוב, אבל כיוון זה יותר טוב.']],
  wide:[['A small mistake. The idea was good.','טעות קטנה. הרעיון היה טוב.'],['Try again. You will score soon.','נסו שוב. תכבשו בקרוב.']],
  play:[['The passing is nice and clean.','המסירות נקיות ויפות.'],['They need to move into space.','הם צריכים לזוז אל החלל.'],['Good teams talk to each other.','קבוצות טובות מדברות אחת עם השנייה.'],['Look at the shape of the team.','תסתכל על המבנה של הקבוצה.']],
  injury:[['Health first. Football can wait.','הבריאות קודם. הכדורגל יכול לחכות.']]
});

// ---- round 2: even more lines ----
add({
  kickoff:[['The ball is in the middle. We are ready!','הכדור במרכז. אנחנו מוכנים!'],['Eleven players against eleven. Let us enjoy it!','אחד עשר נגד אחד עשר. בואו ניהנה!'],['A sunny day, a full stadium, and a football match!','יום שמשי, אצטדיון מלא ומשחק כדורגל!']],
  half:[['The teams change sides now.','הקבוצות מחליפות צדדים עכשיו.'],['The coach has a lot to say at half time.','למאמן יש הרבה מה להגיד במחצית.']],
  full:[['The referee ends the game. Well played, both teams!','השופט מסיים את המשחק. שיחקו יפה, שתי הקבוצות!'],['It is all over. The players shake hands.','הכול נגמר. השחקנים לוחצים ידיים.']],
  win:[['What a team! They never gave up!','איזו קבוצה! הם לא ויתרו אף פעם!'],['A big win. The fans sing all the way home!','ניצחון גדול. האוהדים שרים כל הדרך הביתה!']],
  attack:[['A quick pass and they are through!','מסירה מהירה והם עוברים!'],['The winger is flying down the line!','הכנף עף בקו!'],['They are pushing everyone forward!','הם דוחפים את כולם קדימה!'],['A long run, and he looks up!','ריצה ארוכה, והוא מרים את הראש!'],['Danger near our box!','סכנה ליד הרחבה שלנו!'],['A dribble! Can anyone stop him?','כדרור! מישהו יעצור אותו?']],
  chance:[['The defender slips! This is our chance!','המגן מחליק! זו ההזדמנות שלנו!'],['A through ball! Our striker is running!','כדור עומק! החלוץ שלנו רץ!'],['We have a corner. Everyone in the box!','יש לנו קרן. כולם לרחבה!'],['The keeper is out! Shoot now!','השוער יצא! בעוט עכשיו!'],['Wow, what a chance. Think and answer!','וואו, איזו הזדמנות. תחשבו ותענו!']],
  goal:[['GOAL! {n} is a hero today!','גול! {n} הוא גיבור היום!'],['GOAL! It is a rocket from {n}!','גול! זה טיל של {n}!'],['GOAL! A smart finish by {n}!','גול! סיום חכם של {n}!'],['GOAL! {n} jumps for joy!','גול! {n} קופץ משמחה!'],['GOAL! One touch, and it is in! {n} is on fire!','גול! נגיעה אחת, וזה בפנים! {n} בוער!'],['GOAL! The team hugs {n}!','גול! הקבוצה מחבקת את {n}!']],
  against:[['A mistake at the back, and they score.','טעות בהגנה, והם כובשים.'],['They score. Let us stay positive!','הם כובשים. בואו נישאר חיוביים!'],['The keeper had no chance on that one.','לשוער לא היה סיכוי בזה.']],
  save:[['A great clearance from the defender!','ניקוי נהדר של המגן!'],['He puts his body in the way. Brave!','הוא שם את הגוף בדרך. אמיץ!'],['The ball goes out for a corner.','הכדור יוצא לקרן.'],['Excellent timing by our defender!','תזמון מצוין של המגן שלנו!']],
  miss:[['The keeper dives to the left and saves!','השוער קופץ שמאלה ומציל!'],['A strong shot, but the keeper holds on.','בעיטה חזקה, אבל השוער מחזיק.'],['He pushes it away! Amazing!','הוא דוחף את זה החוצה! מדהים!']],
  over:[['He kicked it too hard. Over the goal!','הוא בעט חזק מדי. מעל השער!'],['Oops! That one is for the fans behind the goal.','אופס! זה בשביל האוהדים מאחורי השער.']],
  wide:[['A bit to the right. So close!','קצת ימינה. כל כך קרוב!'],['It hits the side net. Not in!','זה פוגע ברשת הצדדית. לא בפנים!'],['Oh my! Just a few centimetres!','אוי ואבוי! רק כמה סנטימטרים!']],
  play:[['A throw-in for our team.','זריקת אאוט לקבוצה שלנו.'],['The referee says: play on!','השופט אומר: ממשיכים!'],['The defender passes it back to the keeper.','המגן מוסר חזרה לשוער.'],['Two players jump for the ball.','שני שחקנים קופצים לכדור.'],['A calm moment. The teams are thinking.','רגע רגוע. הקבוצות חושבות.'],['The captain shouts: stay together!','הקפטן צועק: להישאר ביחד!'],['A long pass to the other side.','מסירה ארוכה לצד השני.'],['They pass the ball around the middle.','הם מוסרים את הכדור באמצע.'],['Our midfielder wins the ball!','הקשר שלנו לוקח את הכדור!'],['The ball is wet and fast today.','הכדור רטוב ומהיר היום.'],['The coach is shouting from the side.','המאמן צועק מהצד.'],['A little trick with the foot. Nice!','תרגיל קטן עם הרגל. יפה!'],['The crowd claps for the team.','הקהל מוחא כפיים לקבוצה.'],['They are running out of time.','נגמר להם הזמן.'],['What a pitch! The grass is perfect.','איזה מגרש! הדשא מושלם.']],
  tired:[['The players are breathing hard now.','השחקנים נושמים חזק עכשיו.'],['A long game. The legs are getting heavy.','משחק ארוך. הרגליים נהיות כבדות.']],
  sub:[['A new face on the pitch. Welcome!','פרצוף חדש על המגרש. ברוך הבא!'],['The coach trusts the new player.','המאמן סומך על השחקן החדש.']],
  oppsub:[['They bring on a fresh player.','הם מכניסים שחקן רענן.']],
  injury:[['Everyone claps for the injured player.','כולם מוחאים כפיים לשחקן הפצוע.']],
  keepask:[['A dangerous shot! You decide where to dive!','בעיטה מסוכנת! אתם מחליטים לאן לקפוץ!']]
});
ann({
  kickoff:[['The match is about to start. Please find your seats.','המשחק עומד להתחיל. נא למצוא מקומות ישיבה.']],
  goal:[['That is a goal! The stadium is shaking!','זה גול! האצטדיון רועד!']],
  against:[['A goal for the visitors. Please keep supporting our team.','גול לאורחים. נא להמשיך לעודד את הקבוצה שלנו.']],
  half:[['The second half starts in a few minutes. The teams change sides.','המחצית השנייה מתחילה בעוד כמה דקות. הקבוצות מחליפות צדדים.']],
  full:[['Thank you, fans! You were wonderful today.','תודה, אוהדים! הייתם נפלאים היום.']],
  varchk:[['The video referee is looking at the screen.','שופט הווידאו מסתכל על המסך.']]
});
pund({
  goal:[['That goal comes from good practice.','הגול הזה בא מאימון טוב.'],['He waited for the right moment. Clever player.','הוא חיכה לרגע הנכון. שחקן חכם.'],['A team goal. Everybody helped.','גול של קבוצה. כולם עזרו.']],
  against:[['They must not drop their heads. Plenty of time left.','הם לא צריכים להוריד את הראש. נשאר הרבה זמן.'],['A small mistake, and it costs a goal.','טעות קטנה, וזה עולה בגול.']],
  save:[['Defending is also an art.','גם הגנה היא אמנות.'],['He was in the right place at the right time.','הוא היה במקום הנכון בזמן הנכון.']],
  miss:[['A good keeper gives the team confidence.','שוער טוב נותן לקבוצה ביטחון.'],['He hit it well, but not well enough.','הוא בעט טוב, אבל לא מספיק טוב.']],
  over:[['Breathe, and try again.','לנשום, ולנסות שוב.']],
  wide:[['Next time he will hit the target.','בפעם הבאה הוא יפגע במסגרת.']],
  play:[['The best teams are patient.','הקבוצות הכי טובות סבלניות.'],['Watch how they move without the ball.','תסתכלו איך הם זזים בלי כדור.'],['Football is a game of small details.','כדורגל הוא משחק של פרטים קטנים.']]
});
})();

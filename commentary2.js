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
})();

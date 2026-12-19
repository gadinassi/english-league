/* interviewmix.js v1: more variety for the post-match TV interview, and no repeats.
   Wraps interviewTalk (coachtalk.js): for each step of the interview (the first question a, the middle question b,
   the fans question c, the goodbye e) it picks from a bigger pool, skipping variants this player met in the last ~15 interviews.
   Seen ids are kept flat in p.ivSeen. Option format as in coachtalk.js: [english, hebrew, nextNode, kind(g good / x grammar slip / r silly), note]. */
(function(){
  const W='win',D='draw',L='loss';
  const G=(a,b,nx)=>[a,b,nx,'g'];
  // ids are stable: never rename them, only add
  const POOL={
    a:{
      win:[
        {id:'wa1',f:(O,a,b)=>({c:`${a}-${b} against ${O}! Was there a moment when you knew you would win?`,h:`${a}-${b} מול ${O}! היה רגע שבו ידעתם שתנצחו?`,o:[
          G("Yes, after our first goal.",'כן, אחרי השער הראשון שלנו.','b'),G("No, we never relax in football.",'לא, אנחנו אף פעם לא נרגעים בכדורגל.','b'),
          ["I know it from the begin.",'ידעתי את זה מההתחלה.','b','x',"Say \"from the beginning\" - \"begin\" is a verb."]]})},
        {id:'wa2',f:(O,a,b)=>({c:`Congratulations on beating ${O}! What was the plan today?`,h:`מזל טוב על הניצחון על ${O}! מה הייתה התוכנית היום?`,o:[
          G("We wanted to keep the ball.",'רצינו לשמור על הכדור.','b'),G("We played fast and attacked a lot.",'שיחקנו מהר והתקפנו הרבה.','b'),
          ["We had no plan, we just kicked.",'לא הייתה לנו תוכנית, פשוט בעטנו.','b','r',"Ha ha! Even a funny plan is a plan. Next time, try a real one!"]]})}],
      draw:[
        {id:'da1',f:(O,a,b)=>({c:`${a}-${b} against ${O}. Is one point a good result for you?`,h:`${a}-${b} מול ${O}. נקודה אחת זו תוצאה טובה בשבילכם?`,o:[
          G("It is fine, but we want three points.",'זה בסדר, אבל אנחנו רוצים שלוש נקודות.','b'),G("Yes, a point away is useful.",'כן, נקודה בחוץ שימושית.','b'),
          ["I think we deserve win.",'אני חושב שמגיע לנו ניצחון.','b','x',"Say \"we deserved a win\" - we need \"a\" before \"win\"."]]})},
        {id:'da2',f:(O,a,b)=>({c:`A fair draw with ${O}. Who was dangerous for them?`,h:`תיקו הוגן עם ${O}. מי היה מסוכן אצלם?`,o:[
          G("Their number ten was very fast.",'מספר עשר שלהם היה מהיר מאוד.','b'),G("Their attack was strong.",'ההתקפה שלהם הייתה חזקה.','b'),
          ["Nobody. We are the best!",'אף אחד. אנחנו הכי טובים!','b','r',"Confidence is great, but respect the other team too!"]]})}],
      loss:[
        {id:'la1',f:(O,a,b)=>({c:`${O} won ${b}-${a}. What is the first thing you will do tomorrow?`,h:`${O} ניצחה ${b}-${a}. מה הדבר הראשון שתעשו מחר?`,o:[
          G("We will watch the game again.",'נצפה במשחק שוב.','b'),G("We will rest and then train.",'ננוח ואז נתאמן.','b'),
          ["I will sleep all the week.",'אני אישן כל השבוע.','b','x',"Say \"all week\" or \"the whole week\" - not \"all the week\"."]]})},
        {id:'la2',f:(O,a,b)=>({c:`It was not your day against ${O}. Do you still believe in the team?`,h:`זה לא היה היום שלכם מול ${O}. אתם עדיין מאמינים בקבוצה?`,o:[
          G("Of course! We are a strong team.",'כמובן! אנחנו קבוצה חזקה.','b'),G("Yes, we will come back stronger.",'כן, נחזור חזקים יותר.','b'),
          ["No, we are the worst.",'לא, אנחנו הכי גרועים.','b','r',"Never say that! Every champion lost many times."]]})}]
    },
    b:{
      win:[
        {id:'wb1',f:()=>({c:"Which player surprised you today?",h:'איזה שחקן הפתיע אתכם היום?',o:[
          G("Our striker. He ran all game.",'החלוץ שלנו. הוא רץ כל המשחק.'),G("Our goalkeeper made big saves.",'השוער שלנו עשה הצלות גדולות.'),
          ["Everyone play very good.",'כולם שיחקו טוב מאוד.',null,'x',"Say \"everyone played very well\" - past tense, and \"well\" for how we play."]]})},
        {id:'wb2',f:()=>({c:"Did the fans help you today?",h:'האוהדים עזרו לכם היום?',o:[
          G("Yes, we heard them all game.",'כן, שמענו אותם כל המשחק.'),G("They gave us energy.",'הם נתנו לנו אנרגיה.'),
          ["I didn't hear nothing.",'לא שמעתי כלום.',null,'x',"Say \"I didn't hear anything\" - not two negatives."]]})},
        {id:'wb3',f:()=>({c:"What was the hardest part of the game?",h:'מה היה החלק הכי קשה במשחק?',o:[
          G("The first twenty minutes.",'עשרים הדקות הראשונות.'),G("Staying focused until the end.",'להישאר מרוכזים עד הסוף.'),
          ["The hardest is the sun.",'הכי קשה זו השמש.',null,'r',"Ha! The sun is a tough opponent, but not the toughest!"]]})},
        {id:'wb4',f:()=>({c:"You scored beautiful goals. What do you do in training?",h:'הבקעתם שערים יפים. מה אתם עושים באימונים?',o:[
          G("We practise shooting every day.",'אנחנו מתאמנים בבעיטות כל יום.'),G("We play small games together.",'אנחנו משחקים משחקונים ביחד.'),
          ["We are practice every day.",'אנחנו מתאמנים כל יום.',null,'x',"Say \"We practise every day\" - no \"are\" before a normal verb."]]})}],
      draw:[
        {id:'db1',f:()=>({c:"What was the best moment of the match?",h:'מה היה הרגע הכי טוב במשחק?',o:[
          G("Our goal in the second half.",'השער שלנו במחצית השנייה.'),G("A great save by our goalkeeper.",'הצלה מעולה של השוער שלנו.'),
          ["When the game finish.",'כשהמשחק נגמר.',null,'x',"Say \"when the game finished\" or \"when the game ended\" - past tense."]]})},
        {id:'db2',f:()=>({c:"Was the referee fair today?",h:'השופט היה הוגן היום?',o:[
          G("Yes, he made good decisions.",'כן, הוא קיבל החלטות טובות.'),G("I don't talk about the referee.",'אני לא מדבר על השופט.'),
          ["He is always against we.",'הוא תמיד נגדנו.',null,'x',"Say \"against us\" - after \"against\" we use \"us\", not \"we\"."]]})},
        {id:'db3',f:()=>({c:"What does the team need to improve?",h:'מה הקבוצה צריכה לשפר?',o:[
          G("Our passing in the middle.",'המסירות שלנו באמצע המגרש.'),G("Finishing our chances.",'לסיים את ההזדמנויות שלנו.'),
          ["Nothing, we play bad on purpose.",'כלום, שיחקנו רע בכוונה.',null,'r',"On purpose? Ha ha! Let's not tell the fans!"]]})}],
      loss:[
        {id:'lb1',f:()=>({c:"What will you tell the players in the dressing room?",h:'מה תגידו לשחקנים בחדר ההלבשה?',o:[
          G("That I am proud of their effort.",'שאני גאה במאמץ שלהם.'),G("That we will fix this together.",'שנתקן את זה ביחד.'),
          ["I will say them to go home.",'אגיד להם ללכת הביתה.',null,'x',"Say \"I will tell them\" - with \"say\" we don't use a person: \"say to them\"."]]})},
        {id:'lb2',f:()=>({c:"Was there something good in the game?",h:'היה משהו טוב במשחק?',o:[
          G("Yes, our young players were brave.",'כן, השחקנים הצעירים שלנו היו אמיצים.'),G("We created chances. That's a start.",'יצרנו הזדמנויות. זו התחלה.'),
          ["No, nothing. Zero.",'לא, כלום. אפס.',null,'r',"Come on, there is always one good thing! Look again."]]})},
        {id:'lb3',f:()=>({c:"Do you want to say something to the other team?",h:'אתם רוצים להגיד משהו לקבוצה השנייה?',o:[
          G("Congratulations. You played well.",'מזל טוב. שיחקתם טוב.'),G("Good luck in the next round.",'בהצלחה בסיבוב הבא.'),
          ["See you in the revenge!",'נתראה בנקמה!',null,'x',"Say \"see you in the rematch\" - \"revenge\" is too angry for sports."]]})}]
    },
    c:[
      {id:'c1',f:()=>({c:"The fans sang all game. What do you want to tell them?",h:'האוהדים שרו כל המשחק. מה תרצו להגיד להם?',o:[G("You are amazing. Thank you!",'אתם מדהימים. תודה!','e'),G("We play for you.",'אנחנו משחקים בשבילכם.','e'),
        ["Singing is not important.",'שירה זה לא חשוב.','e','r',"Oh no! Singing makes the stadium come alive!"]]})},
      {id:'c2',f:()=>({c:"Children are watching you on TV tonight. What is your message to them?",h:'ילדים צופים בכם בטלוויזיה הערב. מה המסר שלכם אליהם?',o:[G("Work hard and enjoy the game.",'תעבדו קשה ותיהנו מהמשחק.','e'),G("Never stop learning English!",'לעולם אל תפסיקו ללמוד אנגלית!','e'),
        ["Don't do homework.",'אל תכינו שיעורי בית.','e','r',"Ha! Careful, the coach checks the homework!"]]})}
    ],
    e:[["Thank you, and see you next time!",'תודה, ונתראה בפעם הבאה!'],["That's all from the pitch. Thank you!",'זה הכול מהמגרש. תודה!'],["Great talking to you. Good luck!",'היה נהדר לדבר איתכם. בהצלחה!'],["Thank you for your time. Goodbye!",'תודה על הזמן. להתראות!']]
  };
  function choose(p,list,max=15){
    const seen=p.ivSeen=Array.isArray(p.ivSeen)?p.ivSeen:[];
    const fresh=list.filter(v=>!seen.includes(v.id));
    let v;if(fresh.length)v=fresh[Math.floor(Math.random()*fresh.length)];
    else v=list.slice().sort((a,b)=>seen.lastIndexOf(a.id)-seen.lastIndexOf(b.id))[0];   // all seen lately: the one seen longest ago
    const i=seen.indexOf(v.id);if(i>=0)seen.splice(i,1);seen.push(v.id);if(seen.length>max*3)seen.splice(0,seen.length-max*3);
    return v}
  const orig=window.interviewTalk;
  if(typeof orig!=='function')return;
  window.interviewTalk=function(res,a,b,opp,x){
    const T=orig.apply(this,arguments),p=cur();if(!p||!T||!T.n)return T;
    try{
      const O='⁨'+String(opp||'them')+'⁩',key=res==='win'?W:res==='draw'?D:L,N=T.n;
      // the original node stays in the pool, so older questions still come up, but never twice in a row
      const mk=(node,id)=>({id,f:()=>node});
      const bNext=N.b&&N.b.o&&N.b.o[0]?N.b.o[0][2]:'c';
      const bg=(POOL.b[key]||[]).map(v=>({id:v.id,f:()=>{const n=v.f();n.o=n.o.map(o=>{const r=o.slice();r[2]=bNext;return r});return n}}));
      if(N.b)N.b=choose(p,[mk(N.b,'b0'+key[0])].concat(bg)).f();
      const ag=(POOL.a[key]||[]).map(v=>({id:v.id,f:()=>{const n=v.f(O,a,b);n.o=n.o.map(o=>{const r=o.slice();r[2]=N.a&&N.a.o&&N.a.o[0]?N.a.o[0][2]:'b';return r});return n}}));
      if(N.a)N.a=choose(p,[mk(N.a,'a0'+key[0])].concat(ag)).f();
      if(N.c)N.c=choose(p,[mk(N.c,'c0')].concat(POOL.c.map(v=>({id:v.id,f:v.f})))).f();
      if(N.e){const e=choose(p,POOL.e.map((t,i)=>({id:'e'+i,t})));N.e={c:e.t[0],h:e.t[1],end:'IV'}}
      save(p);
    }catch(err){console.warn('interviewmix',err)}
    return T};
})();

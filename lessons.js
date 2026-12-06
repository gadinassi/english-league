"use strict";
/* ============ TOPIC LESSONS: learn a grammar topic, then practise it ============
   Loaded after app.js. Each topic has a level per band (0 = grades 4-5, 1 = 6-7, 2 = 8-9) with
   explanation slides written for that age, and a practice pool.
   Slide: {t:title, p:[Hebrew paragraphs, may hold <b>], r:[[col1,col2],...] rule table, x:[English examples]}
   In examples, [brackets] mark the part to notice. Question: [prompt, [right, wrong...], why]. */
const TOPICS=[
/* ---------------- band 0: grades 4-5 ---------------- */
{id:'be',b:0,icon:'👋',en:'am / is / are',he:'הפועל "להיות"',slides:[
  {t:'מה זה am, is, are?',p:['בעברית אומרים "אני ילד" בלי מילה באמצע. באנגלית <b>חייבים</b> מילה באמצע: am, is או are.','שלושתן אומרות "להיות". בוחרים אותן לפי מי שמדברים עליו.'],
   x:['I [am] a boy.','She [is] happy.','We [are] friends.']},
  {t:'מתי משתמשים בכל אחת?',r:[['I','am'],['he / she / it','is'],['you / we / they','are']],p:['טריק: <b>I</b> הולך רק עם <b>am</b>. אחד (הוא, היא, זה) הולך עם <b>is</b>. כל השאר עם <b>are</b>.'],
   x:['The dog [is] big.','You [are] my friend.','The cats [are] black.']},
  {t:'שלילה: not',p:['כדי לומר "לא", מוסיפים <b>not</b> אחרי am / is / are.','בקיצור: is not = <b>isn\'t</b>, are not = <b>aren\'t</b>.'],
   x:['I [am not] tired.','He [isn\'t] at home.','They [aren\'t] sad.']}],
 q:[['I ___ ten years old.',['am','is','are'],'עם I תמיד am.'],
  ['She ___ my sister.',['is','am','are'],'she היא אחת, לכן is.'],
  ['We ___ in class.',['are','is','am'],'we זה כמה אנשים, לכן are.'],
  ['The cat ___ on the bed.',['is','are','am'],'the cat זה חתול אחד (it), לכן is.'],
  ['My friends ___ here.',['are','is','am'],'my friends הם כמה (they), לכן are.'],
  ['You ___ very nice.',['are','is','am'],'עם you תמיד are.'],
  ['It ___ cold today.',['is','are','am'],'עם it משתמשים ב-is.'],
  ['Tom and Dana ___ happy.',['are','is','am'],'שני אנשים = they, לכן are.'],
  ['He ___ not a teacher.',['is','are','am'],'he הולך עם is, ואז not.'],
  ['The apples ___ red.',['are','is','am'],'apples ברבים, לכן are.']]},
{id:'plural',b:0,icon:'🍎',en:'Plural: s / es / ies',he:'רבים: s, es, ies',slides:[
  {t:'אחד או הרבה?',p:['באנגלית, כשיש יותר מאחד, בדרך כלל מוסיפים <b>s</b> בסוף המילה.'],x:['one cat → two cat[s]','one book → three book[s]','one dog → many dog[s]']},
  {t:'מתי מוסיפים es?',p:['כשהמילה נגמרת ב- <b>s, x, sh, ch, o</b> מוסיפים <b>es</b>. כך קל יותר להגיד אותה.'],r:[['bus','bus[es]'],['box','box[es]'],['dish','dish[es]'],['watch','watch[es]'],['tomato','tomato[es]']],
   x:['one box → two box[es]','one bus → two bus[es]']},
  {t:'מתי y הופך ל- ies?',p:['כשהמילה נגמרת ב- <b>y</b> ולפניה אות שאינה a, e, i, o, u: מורידים את ה- y ומוסיפים <b>ies</b>.','אבל אם לפני ה- y יש a, e, o (כמו boy, day) מוסיפים רק s.'],r:[['baby','bab[ies]'],['city','cit[ies]'],['boy','boy[s]'],['day','day[s]']],
   x:['one baby → two bab[ies]','one toy → many toy[s]']}],
 q:[['one cat, two ___',['cats','cates','caties'],'מילה רגילה: מוסיפים s.'],
  ['one box, two ___',['boxes','boxs','boxies'],'box נגמרת ב- x, לכן es.'],
  ['one baby, two ___',['babies','babys','babyes'],'לפני y יש b, לכן y הופך ל- ies.'],
  ['one bus, two ___',['buses','buss','busies'],'bus נגמרת ב- s, לכן es.'],
  ['one boy, two ___',['boys','boies','boyes'],'לפני y יש o, לכן רק s.'],
  ['one dish, two ___',['dishes','dishs','dishies'],'dish נגמרת ב- sh, לכן es.'],
  ['one city, two ___',['cities','citys','cityes'],'לפני y יש t, לכן ies.'],
  ['one pen, two ___',['pens','penes','penies'],'מילה רגילה: מוסיפים s.'],
  ['one watch, two ___',['watches','watchs','watchies'],'watch נגמרת ב- ch, לכן es.'],
  ['one day, two ___',['days','daies','dayes'],'לפני y יש a, לכן רק s.']]},
{id:'ps0',b:0,icon:'⚽',en:'Present Simple: s / es / ies',he:'הווה פשוט: מוסיפים s',slides:[
  {t:'מה עושים כל יום?',p:['Present Simple מספר על דברים שקורים <b>תמיד</b> או <b>כל יום</b>.','עם I, you, we, they הפועל נשאר רגיל.'],x:['I [play] football.','We [eat] lunch at school.','They [like] pizza.']},
  {t:'he, she, it: מוסיפים s!',p:['כשמדברים על <b>אחד</b> (he, she, it, Dana, the dog) מוסיפים <b>s</b> לפועל.','זה החוק הכי חשוב בנושא!'],r:[['I play','He play[s]'],['I read','She read[s]'],['I run','The dog run[s]']],x:['Dana [likes] cats.','He [plays] tennis.']},
  {t:'es ו- ies',p:['פועל שנגמר ב- <b>s, sh, ch, x, o</b> מקבל <b>es</b>.','פועל שנגמר באות שאינה a, e, i, o, u ואחריה <b>y</b>: y הופך ל- <b>ies</b>.','ו- have הופך ל- <b>has</b>.'],r:[['go','go[es]'],['watch','watch[es]'],['wash','wash[es]'],['fly','fl[ies]'],['study','stud[ies]'],['play','play[s]'],['have','[has]']],
   x:['She [goes] to school.','He [watches] TV.','The bird [flies].']}],
 q:[['He ___ football every day.',['plays','play','playes'],'he = אחד, מוסיפים s. play נגמר ב- ay, לכן רק s.'],
  ['I ___ milk.',['drink','drinks','drinkes'],'עם I הפועל נשאר רגיל.'],
  ['She ___ to school by bus.',['goes','go','gos'],'go נגמר ב- o, לכן es.'],
  ['The bird ___ high.',['flies','flys','fly'],'fly: לפני y יש l, לכן ies.'],
  ['We ___ in Tel Aviv.',['live','lives','livies'],'we = כמה, הפועל רגיל.'],
  ['Dana ___ TV after school.',['watches','watchs','watch'],'watch נגמר ב- ch, לכן es.'],
  ['My dad ___ a big car.',['has','haves','have'],'have עם he/she הופך ל- has.'],
  ['They ___ English.',['study','studies','studys'],'they = כמה, הפועל רגיל.'],
  ['He ___ English every day.',['studies','studys','study'],'study: לפני y יש d, לכן ies.'],
  ['The cat ___ fish.',['likes','like','likies'],'the cat = it, מוסיפים s.']]},
{id:'aan',b:0,icon:'🅰️',en:'a / an',he:'a או an',slides:[
  {t:'מה זה a?',p:['<b>a</b> אומר "אחד" או "איזשהו". שמים אותו לפני מילה אחת (לא רבים).'],x:['[a] dog','[a] book','[a] car']},
  {t:'מתי an?',p:['אם המילה מתחילה ב<b>צליל</b> של a, e, i, o, u, אומרים <b>an</b>. כך קל יותר להגיד.'],r:[['a cat','[an] apple'],['a pen','[an] egg'],['a bird','[an] orange']],x:['[an] elephant','[an] umbrella']}],
 q:[['I have ___ apple.',['an','a'],'apple מתחיל ב- a, לכן an.'],
  ['She has ___ dog.',['a','an'],'dog מתחיל ב- d, לכן a.'],
  ['It is ___ egg.',['an','a'],'egg מתחיל ב- e, לכן an.'],
  ['He has ___ ball.',['a','an'],'ball מתחיל ב- b, לכן a.'],
  ['I see ___ elephant.',['an','a'],'elephant מתחיל ב- e, לכן an.'],
  ['This is ___ book.',['a','an'],'book מתחיל ב- b, לכן a.'],
  ['I want ___ orange.',['an','a'],'orange מתחיל ב- o, לכן an.'],
  ['She is ___ girl.',['a','an'],'girl מתחיל ב- g, לכן a.']]},
{id:'have0',b:0,icon:'🎒',en:'have / has',he:'יש לי: have, has',slides:[
  {t:'יש לי...',p:['כדי לומר "יש לי" אומרים <b>I have</b>.','עם I, you, we, they אומרים <b>have</b>.'],x:['I [have] a cat.','We [have] a big house.']},
  {t:'he, she, it: has',p:['כשמדברים על אחד (he, she, it, Dana) אומרים <b>has</b>.'],r:[['I / you / we / they','have'],['he / she / it','has']],x:['She [has] a red bag.','The dog [has] a ball.']}],
 q:[['I ___ a brother.',['have','has'],'עם I אומרים have.'],
  ['She ___ long hair.',['has','have'],'she = אחת, לכן has.'],
  ['They ___ a new car.',['have','has'],'they = כמה, לכן have.'],
  ['The cat ___ green eyes.',['has','have'],'the cat = it, לכן has.'],
  ['We ___ English today.',['have','has'],'we = כמה, לכן have.'],
  ['Tom ___ a bike.',['has','have'],'Tom = he, לכן has.'],
  ['You ___ a nice smile.',['have','has'],'עם you אומרים have.'],
  ['My mom ___ a phone.',['has','have'],'my mom = she, לכן has.']]},
{id:'this0',b:0,icon:'👉',en:'this / that / these / those',he:'זה, ההוא, אלה',slides:[
  {t:'קרוב או רחוק?',p:['<b>this</b> = זה, משהו אחד <b>קרוב</b> אליי.','<b>that</b> = ההוא, משהו אחד <b>רחוק</b>.'],x:['[This] is my pen. (ביד שלי)','[That] is a plane. (בשמיים)']},
  {t:'ואם יש הרבה?',r:[['קרוב','this → these'],['רחוק','that → those']],p:['<b>these</b> = אלה (קרובים). <b>those</b> = ההם (רחוקים).'],x:['[These] are my shoes.','[Those] are birds.']}],
 q:[['___ is my book. (ביד שלי)',['This','These','Those'],'אחד וקרוב: this.'],
  ['___ are my friends. (לידי)',['These','This','That'],'כמה וקרובים: these.'],
  ['___ is the moon. (רחוק)',['That','These','Those'],'אחד ורחוק: that.'],
  ['___ are stars. (רחוקים)',['Those','This','These'],'כמה ורחוקים: those.'],
  ['Look at ___ dog over there!',['that','these','this'],'over there = רחוק, ואחד: that.'],
  ['___ apples here are red.',['These','That','This'],'here = קרוב, apples ברבים: these.'],
  ['I like ___ shirt I am wearing.',['this','those','these'],'אחד וקרוב (עליי): this.'],
  ['___ houses far away are big.',['Those','These','This'],'far away = רחוק, ברבים: those.']]},
{id:'can0',b:0,icon:'💪',en:'can / can\'t',he:'יכול, לא יכול',slides:[
  {t:'can = יכול',p:['<b>can</b> אומר שמישהו יודע או יכול לעשות משהו.','אחרי can הפועל נשאר רגיל, <b>בלי s</b>, גם עם he ו- she!'],x:['I [can] swim.','She [can] sing.','A bird [can] fly.']},
  {t:'can\'t = לא יכול',p:['<b>can\'t</b> (cannot) אומר שלא יכולים.','שאלה: מתחילים ב- Can: <b>Can you</b> swim?'],x:['A fish [can\'t] walk.','[Can] you help me?']}],
 q:[['A fish can ___.',['swim','swims','swimming'],'אחרי can הפועל רגיל, בלי s.'],
  ['She can ___ very well.',['sing','sings','singing'],'גם עם she, אחרי can אין s.'],
  ['A dog ___ fly.',['can\'t','can','cans'],'כלב לא יכול לעוף: can\'t.'],
  ['___ you ride a bike?',['Can','Is','Do can'],'שאלה עם יכולת מתחילה ב- Can.'],
  ['I can ___ English.',['speak','speaks','to speak'],'אחרי can הפועל רגיל.'],
  ['Babies ___ drive a car.',['can\'t','can','cannots'],'תינוקות לא יכולים לנהוג: can\'t.'],
  ['He can ___ fast.',['run','runs','running'],'אחרי can אין s.'],
  ['A bird can ___.',['fly','flies','flys'],'אחרי can הפועל רגיל: fly.']]},
{id:'prep0',b:0,icon:'📦',en:'in / on / under',he:'איפה זה? in, on, under',slides:[
  {t:'איפה החתול?',r:[['in','בתוך'],['on','על'],['under','מתחת'],['next to','ליד'],['behind','מאחורי']],x:['The cat is [in] the box.','The cat is [on] the box.','The cat is [under] the box.']},
  {t:'עוד דוגמאות',p:['שואלים <b>Where is</b>...? = איפה...?'],x:['The book is [on] the table.','The ball is [under] the bed.','The dog is [next to] the door.']}],
 q:[['The fish is ___ the water. (בתוך)',['in','on','under'],'בתוך = in.'],
  ['The cup is ___ the table. (על)',['on','in','under'],'על = on.'],
  ['The cat is ___ the bed. (מתחת)',['under','on','in'],'מתחת = under.'],
  ['My bag is ___ the chair. (ליד)',['next to','in','under'],'ליד = next to.'],
  ['The ball is ___ the box. (בתוך)',['in','on','behind'],'בתוך = in.'],
  ['The boy is ___ the tree. (מאחורי)',['behind','in','on'],'מאחורי = behind.'],
  ['The picture is ___ the wall. (על)',['on','under','in'],'תמונה על הקיר: on.'],
  ['The shoes are ___ the bed. (מתחת)',['under','on','in'],'מתחת = under.']]},

/* ---------------- band 1: grades 6-7 ---------------- */
{id:'ps1',b:1,icon:'🔁',en:'Present Simple',he:'הווה פשוט: חיוב, שלילה ושאלה',slides:[
  {t:'מתי משתמשים?',p:['Present Simple מתאר <b>הרגלים</b>, דברים שקורים <b>באופן קבוע</b>, ועובדות.','מילים שרומזות עליו: <b>every day, always, usually, often, sometimes, never</b>.'],x:['I [always] walk to school.','Water [boils] at 100 degrees.']},
  {t:'he / she / it + s',p:['עם he, she, it מוסיפים לפועל <b>s</b>.','כללי האיות: s, sh, ch, x, o → <b>es</b>. עיצור + y → <b>ies</b>. have → <b>has</b>.'],r:[['work','work[s]'],['go','go[es]'],['fix','fix[es]'],['cry','cr[ies]'],['enjoy','enjoy[s]']],x:['She [usually] [gets] up at seven.','He [tries] his best.']},
  {t:'שלילה: don\'t / doesn\'t',p:['I, you, we, they → <b>don\'t</b> + פועל.','he, she, it → <b>doesn\'t</b> + פועל <b>בלי s</b> (ה- s כבר "עברה" ל- doesn\'t).'],x:['I [don\'t like] tea.','She [doesn\'t like] tea.','He [doesn\'t play] the piano.']},
  {t:'שאלה: Do / Does',p:['שאלה מתחילה ב- <b>Do</b> או <b>Does</b>, והפועל נשאר <b>בלי s</b>.','תשובה קצרה: Yes, I do. / No, she doesn\'t.'],r:[['Do','I / you / we / they'],['Does','he / she / it']],x:['[Do] you [play] chess?','[Does] he [live] here?','Where [does] she [work]?']}],
 q:[['She ___ to work by train.',['goes','go','going'],'she + go → goes.'],
  ['They ___ football on Fridays.',['play','plays','playing'],'they: הפועל בלי s.'],
  ['He ___ like coffee.',['doesn\'t','don\'t','isn\'t'],'שלילה עם he: doesn\'t.'],
  ['___ you speak French?',['Do','Does','Are'],'שאלה עם you: Do.'],
  ['___ your sister live in Haifa?',['Does','Do','Is'],'your sister = she, לכן Does.'],
  ['My brother ___ his homework every evening.',['does','do','dos'],'do + es → does.'],
  ['She doesn\'t ___ meat.',['eat','eats','eating'],'אחרי doesn\'t הפועל בלי s.'],
  ['The baby ___ at night.',['cries','crys','cry'],'עיצור + y → ies: cries.'],
  ['We ___ watch TV in the morning.',['don\'t','doesn\'t','aren\'t'],'שלילה עם we: don\'t.'],
  ['Does he ___ the guitar?',['play','plays','playing'],'אחרי Does הפועל בלי s.']]},
{id:'prog1',b:1,icon:'🏃',en:'Present Progressive',he:'הווה מתמשך: קורה עכשיו',slides:[
  {t:'קורה ממש עכשיו',p:['Present Progressive מתאר משהו שקורה <b>עכשיו</b>, ברגע זה.','מילים שרומזות: <b>now, right now, at the moment, Look!, Listen!</b>'],x:['I [am reading] now.','Look! It [is raining].']},
  {t:'איך בונים?',p:['am / is / are + פועל עם <b>ing</b>.'],r:[['I','am playing'],['he / she / it','is playing'],['you / we / they','are playing']],x:['She [is eating] lunch.','They [are swimming].']},
  {t:'איות של ing',p:['פועל שנגמר ב- e: מורידים את ה- e → make → <b>making</b>.','מילה קצרה עם עיצור-תנועה-עיצור: מכפילים את האות האחרונה → run → <b>running</b>, swim → <b>swimming</b>.','שלילה: is not / isn\'t playing. שאלה: <b>Is</b> she playing?'],r:[['write','writ[ing]'],['sit','sit[ting]'],['play','play[ing]']],x:['He [is writing] a letter.','[Are] you [listening]?']}],
 q:[['Look! The dog ___.',['is running','runs','run'],'Look! = עכשיו, לכן is + ing.'],
  ['I ___ my homework right now.',['am doing','do','is doing'],'I + am + doing.'],
  ['They ___ in the pool now.',['are swimming','are swiming','swim'],'swim → swimming (מכפילים m).'],
  ['She ___ a cake at the moment.',['is making','is makeing','makes'],'make → making (מורידים e).'],
  ['___ you listening to me?',['Are','Do','Is'],'שאלה בהווה מתמשך עם you: Are.'],
  ['He isn\'t ___ now.',['sleeping','sleep','sleeps'],'אחרי isn\'t בא פועל עם ing.'],
  ['We ___ TV at the moment.',['are watching','watch','is watching'],'we + are + watching.'],
  ['The baby ___ now.',['is sitting','is siting','sits'],'sit → sitting (מכפילים t).']]},
{id:'past1',b:1,icon:'⏪',en:'Past Simple',he:'עבר פשוט: ed ופעלים חריגים',slides:[
  {t:'מה קרה אתמול?',p:['Past Simple מספר על משהו שקרה ו<b>נגמר</b> בעבר.','מילים שרומזות: <b>yesterday, last week, ago, in 2020</b>.','בפועל רגיל מוסיפים <b>ed</b>, וזה אותו דבר לכל הגופים!'],x:['I [played] football yesterday.','She [visited] her grandma last week.']},
  {t:'כללי איות של ed',r:[['נגמר ב- e','like → like[d]'],['עיצור + y','study → stud[ied]'],['תנועה + y','play → play[ed]'],['קצר: עיצור-תנועה-עיצור','stop → stop[ped]']],x:['He [stopped] the car.','We [studied] for the test.']},
  {t:'פעלים חריגים',p:['לחלק מהפעלים יש צורת עבר מיוחדת, שצריך לזכור בעל פה.'],r:[['go','went'],['eat','ate'],['see','saw'],['have','had'],['buy','bought'],['come','came'],['write','wrote']],x:['We [went] to the beach.','I [ate] pizza.']},
  {t:'שלילה ושאלה: did',p:['שלילה: <b>didn\'t</b> + פועל רגיל (בלי ed).','שאלה: <b>Did</b> ... + פועל רגיל?'],x:['I [didn\'t go] to school.','[Did] you [see] the movie?']}],
 q:[['Yesterday I ___ my grandma.',['visited','visit','visits'],'yesterday = עבר, מוסיפים ed.'],
  ['She ___ to London last year.',['went','goed','go'],'go הוא חריג: went.'],
  ['We ___ for the test all night.',['studied','studyed','studys'],'עיצור + y → ied.'],
  ['He ___ the bus.',['stopped','stoped','stopt'],'stop → stopped (מכפילים p).'],
  ['I ___ a great movie last night.',['saw','seed','see'],'see הוא חריג: saw.'],
  ['They didn\'t ___ the game.',['win','won','wins'],'אחרי didn\'t הפועל רגיל.'],
  ['___ you eat breakfast?',['Did','Do','Were'],'שאלה בעבר: Did.'],
  ['She ___ a letter to her friend.',['wrote','writed','writes'],'write הוא חריג: wrote.'],
  ['We ___ football after school.',['played','plaied','plaid'],'תנועה + y: רק ed → played.'],
  ['Did he ___ a new phone?',['buy','bought','buys'],'אחרי Did הפועל רגיל.']]},
{id:'there1',b:1,icon:'🏠',en:'There is / There are',he:'יש: There is / There are',slides:[
  {t:'יש... (קיים)',p:['כדי לומר שמשהו <b>קיים</b> או <b>נמצא</b> במקום, אומרים There is / There are.','<b>There is</b> לדבר אחד. <b>There are</b> להרבה.'],x:['[There is] a cat in the garden.','[There are] three books on the desk.']},
  {t:'שלילה ושאלה',p:['שלילה: There <b>isn\'t</b> / There <b>aren\'t</b> any...','שאלה: <b>Is there</b>...? / <b>Are there</b>...?'],x:['[There aren\'t] any apples.','[Is there] a bank near here?','[Are there] any students in the class?']}],
 q:[['___ a big tree in the park.',['There is','There are','It is'],'עץ אחד: There is.'],
  ['___ many people here.',['There are','There is','They are'],'הרבה אנשים: There are.'],
  ['___ there any milk?',['Is','Are','Do'],'milk לא נספר כרבים, לכן Is there.'],
  ['___ there any chairs?',['Are','Is','Does'],'chairs ברבים: Are there.'],
  ['There ___ any eggs in the fridge.',['aren\'t','isn\'t','don\'t'],'eggs ברבים: aren\'t.'],
  ['There ___ a problem.',['is','are','be'],'בעיה אחת: is.'],
  ['There ___ two cats on the roof.',['are','is','am'],'שני חתולים: are.'],
  ['There ___ a pen on the desk.',['isn\'t','aren\'t','don\'t'],'עט אחד: isn\'t.']]},
{id:'comp1',b:1,icon:'📏',en:'Comparatives & Superlatives',he:'השוואה: er/est, more/most',slides:[
  {t:'יותר ו... הכי',p:['כדי להשוות שני דברים מוסיפים <b>er</b> + <b>than</b>.','כדי לומר "הכי" מוסיפים <b>the</b> + <b>est</b>.'],r:[['tall','tall[er] than','the tall[est]'],['fast','fast[er] than','the fast[est]']],x:['Tom is [taller than] Dan.','He is [the tallest] in the class.']},
  {t:'כללי איות',r:[['נגמר ב- e','nice → nic[er]'],['עיצור + y','happy → happ[ier]'],['קצר: עיצור-תנועה-עיצור','big → big[ger]']],x:['This test is [easier than] the last one.','An elephant is [bigger than] a dog.']},
  {t:'מילים ארוכות וחריגים',p:['למילים ארוכות (2-3 הברות ומעלה) לא מוסיפים er. אומרים <b>more</b> / <b>the most</b>.'],r:[['beautiful','more beautiful','the most beautiful'],['good','better','the best'],['bad','worse','the worst']],x:['This book is [more interesting than] that one.','She is [the best] player.']}],
 q:[['A car is ___ than a bike.',['faster','more fast','fastest'],'מילה קצרה: fast → faster.'],
  ['Mount Everest is ___ mountain in the world.',['the highest','higher','the most high'],'"הכי" עם מילה קצרה: the highest.'],
  ['This test is ___ than the last one.',['easier','easyer','more easy'],'easy: עיצור + y → easier.'],
  ['An elephant is ___ than a cat.',['bigger','biger','more big'],'big → bigger (מכפילים g).'],
  ['This movie is ___ than that one.',['more interesting','interestinger','most interesting'],'מילה ארוכה: more interesting.'],
  ['She is the ___ singer in the school.',['best','goodest','better'],'good → better → the best.'],
  ['Today is ___ than yesterday.',['worse','badder','worst'],'bad → worse.'],
  ['Summer is ___ than winter.',['hotter','hoter','more hot'],'hot → hotter (מכפילים t).']]},
{id:'poss1',b:1,icon:'🔑',en:'Possessives: my, your, \'s',he:'שייכות: של מי זה?',slides:[
  {t:'מילות שייכות',r:[['I','my'],['you','your'],['he','his'],['she','her'],['it','its'],['we','our'],['they','their']],x:['This is [my] bag.','[Their] house is big.']},
  {t:'השם של מישהו + \'s',p:['כדי לומר "של Dana" מוסיפים <b>\'s</b>: Dana\'s.','ברבים שכבר נגמרים ב- s מוסיפים רק גרש: the boys<b>\'</b> room.'],x:['[Dana\'s] cat is white.','My [brother\'s] name is Ben.','The [girls\'] room is pink.']}],
 q:[['This is Tom. ___ bike is red.',['His','Her','Their'],'Tom = he, לכן his.'],
  ['We love ___ teacher.',['our','us','we'],'we → our.'],
  ['This is ___ (Dana) phone.',['Dana\'s','Danas','Dana'],'שייכות לשם: \'s.'],
  ['The dog is eating ___ food.',['its','it\'s','his'],'שייכות של it: its (בלי גרש!).'],
  ['They lost ___ keys.',['their','there','they\'re'],'they → their.'],
  ['Is this ___ book, Sara?',['your','you','yours\'s'],'you → your.'],
  ['My ___ car is new. (של אבא שלי)',['father\'s','fathers','father'],'של אבא: father\'s.'],
  ['She can\'t find ___ bag.',['her','his','she'],'she → her.']]},
{id:'plural1',b:1,icon:'👣',en:'Plurals: rules & irregulars',he:'רבים: כללים וחריגים',slides:[
  {t:'חזרה: s, es, ies',r:[['רגיל','book → book[s]'],['s, sh, ch, x, o','box → box[es]'],['עיצור + y','city → cit[ies]'],['תנועה + y','key → key[s]']],x:['two [watches]','many [countries]']},
  {t:'f / fe → ves',p:['הרבה מילים שנגמרות ב- <b>f</b> או <b>fe</b> הופכות ל- <b>ves</b>.'],r:[['leaf','lea[ves]'],['knife','kni[ves]'],['wolf','wol[ves]'],['life','li[ves]']],x:['The [leaves] are falling.']},
  {t:'רבים חריגים',p:['את אלה פשוט זוכרים:'],r:[['man','men'],['woman','women'],['child','children'],['tooth','teeth'],['foot','feet'],['mouse','mice'],['sheep','sheep'],['fish','fish']],x:['Three [children] are playing.','I brush my [teeth].']}],
 q:[['one child, two ___',['children','childs','childrens'],'child → children (חריג).'],
  ['one knife, two ___',['knives','knifes','knifs'],'fe → ves: knives.'],
  ['one country, two ___',['countries','countrys','countryes'],'עיצור + y → ies.'],
  ['one tooth, two ___',['teeth','tooths','teeths'],'tooth → teeth (חריג).'],
  ['one key, two ___',['keys','keies','keyes'],'תנועה + y: רק s.'],
  ['one man, two ___',['men','mans','mens'],'man → men (חריג).'],
  ['one leaf, two ___',['leaves','leafs','leafes'],'f → ves: leaves.'],
  ['one mouse, two ___',['mice','mouses','mices'],'mouse → mice (חריג).'],
  ['one potato, two ___',['potatoes','potatos','potatoies'],'נגמר ב- o: es.'],
  ['one sheep, two ___',['sheep','sheeps','sheepes'],'sheep לא משתנה ברבים.']]},

/* ---------------- band 2: grades 8-9 ---------------- */
{id:'ps2',b:2,icon:'⚖️',en:'Present Simple vs Progressive',he:'הווה פשוט מול הווה מתמשך',slides:[
  {t:'קבוע מול עכשיו',r:[['Present Simple','הרגל, עובדה, לוח זמנים'],['Present Progressive','קורה עכשיו, מצב זמני']],x:['I [walk] to school every day. (הרגל)','Today I [am taking] the bus. (זמני)']},
  {t:'מילות זמן',r:[['Simple','always, usually, often, every..., on Mondays'],['Progressive','now, at the moment, this week, currently, Look!']],p:['שימו לב ל- s בגוף שלישי יחיד ב- Simple, ול- am/is/are + ing ב- Progressive.']},
  {t:'Stative verbs',p:['פעלים של מצב, רגש ומחשבה כמעט <b>לא</b> מופיעים ב- ing, גם כשמדובר בעכשיו.','<b>know, like, love, hate, want, need, believe, understand, belong</b>'],x:['I [know] the answer. (לא I am knowing)','She [wants] a drink now.']}],
 q:[['Listen! Someone ___ at the door.',['is knocking','knocks','knock'],'Listen! = עכשיו: Progressive.'],
  ['She usually ___ coffee in the morning.',['drinks','is drinking','drink'],'usually = הרגל: Simple.'],
  ['I ___ what you mean.',['understand','am understanding','understands'],'understand הוא stative verb, בלי ing.'],
  ['This week we ___ at my aunt\'s house.',['are staying','stay','stays'],'this week = מצב זמני: Progressive.'],
  ['Water ___ at 0°C.',['freezes','is freezing','freeze'],'עובדה מדעית: Simple.'],
  ['He ___ a new phone right now.',['wants','is wanting','want'],'want הוא stative verb.'],
  ['The train ___ at 8:15 every morning.',['leaves','is leaving','leave'],'לוח זמנים קבוע: Simple.'],
  ['Why ___ you laughing?',['are','do','does'],'laughing → Progressive: are.'],
  ['My mom ___ in a bank.',['works','is working','work'],'עבודה קבועה: Simple.'],
  ['Look! The kids ___ in the rain.',['are dancing','dance','dances'],'Look! = עכשיו.']]},
{id:'pastprog2',b:2,icon:'🎬',en:'Past Simple vs Past Progressive',he:'עבר פשוט מול עבר מתמשך',slides:[
  {t:'מה זה Past Progressive?',p:['was / were + ing: פעולה שהייתה <b>באמצע</b> בזמן מסוים בעבר.'],r:[['I / he / she / it','was playing'],['you / we / they','were playing']],x:['At 8 pm I [was watching] TV.','They [were sleeping] at midnight.']},
  {t:'פעולה ארוכה שנקטעה',p:['הפעולה הארוכה ברקע ב- <b>Past Progressive</b>, והפעולה הקצרה שקטעה אותה ב- <b>Past Simple</b>.','<b>when</b> לפני הפעולה הקצרה, <b>while</b> לפני הארוכה.'],x:['I [was walking] home when it [started] to rain.','While she [was cooking], the phone [rang].']}],
 q:[['I ___ TV when you called.',['was watching','watched','were watching'],'פעולה ארוכה שנקטעה: was + ing.'],
  ['While we ___ dinner, the lights went out.',['were having','had','was having'],'while + פעולה ארוכה: were + ing.'],
  ['She was reading when the dog ___.',['barked','was barking','barks'],'הפעולה הקצרה שקטעה: Past Simple.'],
  ['At 10 o\'clock last night they ___.',['were sleeping','slept','was sleeping'],'באמצע פעולה בזמן מסוים: were + ing.'],
  ['He ___ his leg when he was skiing.',['broke','was breaking','breaks'],'פעולה קצרה: Past Simple.'],
  ['What ___ you doing at 5 pm yesterday?',['were','was','did'],'you + were + ing.'],
  ['Yesterday I ___ to the cinema.',['went','was going','go'],'פעולה שלמה בעבר: Past Simple.'],
  ['The sun ___ when we woke up.',['was shining','shone','were shining'],'רקע: was + ing.']]},
{id:'perfect2',b:2,icon:'✅',en:'Present Perfect',he:'הווה מושלם: have/has + V3',slides:[
  {t:'עבר שקשור להווה',p:['Present Perfect מחבר בין העבר להווה: ניסיון, תוצאה שרואים עכשיו, או משהו שנמשך עד היום.','בנייה: <b>have / has + V3</b> (past participle).'],x:['I [have visited] Paris. (ניסיון)','She [has lost] her keys. (אין לה אותם עכשיו)']},
  {t:'V3: הצורה השלישית',r:[['go','went','gone'],['see','saw','seen'],['eat','ate','eaten'],['write','wrote','written'],['do','did','done'],['play','played','played']],p:['בפעלים רגילים V3 = ed, כמו בעבר.']},
  {t:'מילות מפתח',r:[['ever / never','Have you ever...? I have never...'],['already / yet','I have already eaten. Not yet.'],['just','He has just arrived.'],['for','for three years (משך)'],['since','since 2020 (נקודת התחלה)']],p:['עם זמן מוגדר בעבר (yesterday, last year) משתמשים ב- <b>Past Simple</b>, לא ב- Perfect.'],x:['I [have lived] here [since] 2018.','We [have known] him [for] ten years.']}],
 q:[['I have never ___ sushi.',['eaten','ate','eat'],'have + V3: eaten.'],
  ['She ___ her homework already.',['has done','have done','did'],'she + has + V3.'],
  ['We have lived here ___ 2015.',['since','for','ago'],'נקודת התחלה: since.'],
  ['They have been friends ___ five years.',['for','since','ago'],'משך זמן: for.'],
  ['___ you ever been to Eilat?',['Have','Did','Are'],'ניסיון: Have you ever...'],
  ['I ___ to London last year.',['went','have gone','have went'],'last year = זמן מוגדר: Past Simple.'],
  ['He has just ___ a letter.',['written','wrote','write'],'has + V3: written.'],
  ['Have you finished ___?',['yet','already','since'],'בשאלה בסוף המשפט: yet.'],
  ['My dad ___ his phone. He can\'t find it.',['has lost','lost his','have lost'],'תוצאה בהווה: has + V3.'],
  ['She has ___ that movie three times.',['seen','saw','see'],'has + V3: seen.']]},
{id:'future2',b:2,icon:'🔮',en:'Future: will vs going to',he:'עתיד: will מול going to',slides:[
  {t:'will',p:['<b>will</b> + פועל: החלטה <b>ברגע זה</b>, הבטחה, הצעה, או ניחוש לעתיד.'],x:['It\'s cold. I [will close] the window.','I think it [will rain] tomorrow.','I [won\'t] tell anyone. (will not)']},
  {t:'going to',p:['<b>am/is/are going to</b> + פועל: <b>תוכנית</b> שכבר החלטנו, או משהו שרואים שעומד לקרות.'],x:['We [are going to visit] Rome next summer. (תוכנית)','Look at those clouds! It [is going to rain].']},
  {t:'איך לבחור?',r:[['החלטתי עכשיו / הבטחה','will'],['תוכנית מוכנה מראש','going to'],['רואים סימן שזה יקרה','going to'],['דעה, ניחוש (I think...)','will']]}],
 q:[['The phone is ringing. I ___ answer it.',['will','am going to','going to'],'החלטה ברגע זה: will.'],
  ['We ___ visit grandma next weekend. We bought the tickets.',['are going to','will','go to'],'תוכנית מוכנה: going to.'],
  ['Look at that car! It ___ crash!',['is going to','will','goes to'],'רואים סימן: going to.'],
  ['I promise I ___ be late.',['won\'t','am not going','not will'],'הבטחה: will / won\'t.'],
  ['I think Israel ___ win the game.',['will','is going','are going to'],'ניחוש עם I think: will.'],
  ['She ___ study medicine. She decided last year.',['is going to','will','going to'],'החלטה מראש: going to.'],
  ['"I\'m thirsty." "I ___ get you some water."',['will','am going to','going'],'הצעה ספונטנית: will.'],
  ['They are going ___ a new house.',['to buy','buy','buying'],'going to + פועל.']]},
{id:'passive2',b:2,icon:'🔄',en:'Passive Voice',he:'סביל: be + V3',slides:[
  {t:'מה זה סביל?',p:['במשפט רגיל (פעיל) מי שעושה את הפעולה בהתחלה. בסביל, <b>מה שקרה לו</b> עובר להתחלה.','משתמשים כשלא חשוב או לא ידוע מי עשה.'],x:['Active: Shakespeare wrote this play.','Passive: This play [was written] by Shakespeare.']},
  {t:'בנייה',p:['<b>be</b> בזמן הנכון + <b>V3</b>. מי שעשה את הפעולה (אם צריך) בא אחרי <b>by</b>.'],r:[['Present','is / are + V3','English [is spoken] here.'],['Past','was / were + V3','The cake [was eaten].'],['Future','will be + V3','It [will be finished] soon.']]}],
 q:[['English ___ all over the world.',['is spoken','speaks','is speak'],'הווה סביל: is + V3.'],
  ['The pyramids ___ thousands of years ago.',['were built','built','are built'],'עבר, רבים: were + V3.'],
  ['This book was written ___ J.K. Rowling.',['by','from','with'],'מי שעשה בסביל: by.'],
  ['The letters ___ every morning.',['are delivered','is delivered','deliver'],'letters ברבים, הווה: are + V3.'],
  ['My bike ___ yesterday.',['was stolen','stole','is stolen'],'yesterday: was + V3.'],
  ['The results ___ tomorrow.',['will be announced','will announce','are announced'],'עתיד סביל: will be + V3.'],
  ['The window was ___ by the ball.',['broken','broke','break'],'was + V3: broken.'],
  ['Rice ___ in many countries.',['is grown','grows by','is grow'],'הווה סביל: is + V3.']]},
{id:'cond2',b:2,icon:'🔀',en:'Conditionals 0, 1, 2',he:'משפטי תנאי',slides:[
  {t:'תנאי 0: עובדות',p:['If + Present Simple, Present Simple. משהו שתמיד נכון.'],x:['If you heat ice, it [melts].']},
  {t:'תנאי 1: אפשרות אמיתית',p:['If + Present Simple, <b>will</b> + פועל. משהו שסביר שיקרה.','אחרי if <b>לא</b> שמים will!'],x:['If it [rains], we [will stay] home.','If you study, you [will pass].']},
  {t:'תנאי 2: דמיון',p:['If + Past Simple, <b>would</b> + פועל. משהו לא מציאותי או לא סביר.','עם be משתמשים ב- <b>were</b> לכל הגופים: If I were you...'],x:['If I [had] a million dollars, I [would buy] an island.','If I [were] you, I [would] ask the teacher.']}],
 q:[['If it rains tomorrow, we ___ at home.',['will stay','stay','would stayed'],'תנאי 1: will + פועל.'],
  ['If you heat water to 100°C, it ___.',['boils','will boiled','would boil'],'עובדה, תנאי 0: Present Simple.'],
  ['If I ___ rich, I would travel the world.',['were','am','will be'],'תנאי 2: If I were.'],
  ['If she ___ hard, she will pass the exam.',['studies','will study','studied'],'אחרי if בתנאי 1: Present Simple.'],
  ['If I had wings, I ___ fly.',['would','will','can'],'תנאי 2: would.'],
  ['If you don\'t hurry, you ___ the bus.',['will miss','miss','would missed'],'תנאי 1: will + פועל.'],
  ['If I were you, I ___ say sorry.',['would','will','am'],'עצה בתנאי 2: would.'],
  ['If he ___ the answer, he would tell us.',['knew','knows','will know'],'תנאי 2: Past Simple אחרי if.']]},
{id:'modals2',b:2,icon:'🚦',en:'Modals: must, should, have to',he:'פעלים מודאליים',slides:[
  {t:'חובה ועצה',r:[['must','חובה חזקה, חוק או החלטה של הדובר'],['have to / has to','חובה מבחוץ (חוק, כלל)'],['should','עצה: כדאי'],['can / could','יכולת, בקשה']],x:['You [must] wear a seatbelt.','She [has to] get up early.','You [should] drink more water.']},
  {t:'שלילה: ההבדל החשוב',r:[['mustn\'t','אסור!'],['don\'t have to','לא חייבים (אבל מותר)'],['shouldn\'t','לא כדאי']],p:['אחרי must, should, can הפועל תמיד <b>רגיל</b>, בלי to ובלי s.'],x:['You [mustn\'t] smoke here.','You [don\'t have to] come. It\'s optional.']}],
 q:[['You ___ smoke in the hospital. It\'s forbidden.',['mustn\'t','don\'t have to','should'],'אסור: mustn\'t.'],
  ['Tomorrow is Saturday. I ___ go to school.',['don\'t have to','mustn\'t','must'],'לא חייבים: don\'t have to.'],
  ['You look tired. You ___ go to bed.',['should','mustn\'t','have'],'עצה: should.'],
  ['She ___ wear a uniform at her school.',['has to','have to','must to'],'she + has to.'],
  ['You must ___ your homework.',['do','to do','does'],'אחרי must הפועל רגיל.'],
  ['You ___ eat so much sugar. It\'s bad for you.',['shouldn\'t','don\'t have to','can'],'עצה שלילית: shouldn\'t.'],
  ['He should ___ more careful.',['be','to be','is'],'אחרי should הפועל רגיל: be.'],
  ['Drivers ___ stop at a red light.',['must','should not','don\'t have to'],'חוק מחייב: must.']]},
];

/* ---------- state and screens ---------- */
// LS.topic = {view:'list'|'learn'|'quiz'|'done', band, id, s (slide), qs, i, answered, chosen, right, earned}
const tpKey=(id)=>id;
const topicById=id=>TOPICS.find(t=>t.id===id);
function exHtml(x){
  // "He play[s] football." -> highlighted part, each word speakable
  return String(x).split(/(\[[^\]]+\])/).map(part=>part.startsWith('[')?`<mark>${sayWords(part.slice(1,-1))}</mark>`:sayWords(part)).join('');
}
// Keep each English run inside a Hebrew sentence in one piece (e.g. "a, e, i, o, u")
function bidiP(html){return String(html).split(/(<[^>]+>)/).map(part=>part.startsWith('<')?part:part.replace(/[A-Za-z][A-Za-z0-9 ,\/'’.+\-]*[A-Za-z0-9.']|[A-Za-z]/g,m=>{const t=m.replace(/[ .]+$/,''),tail=m.slice(t.length);return `<bdi dir="ltr">${t}</bdi>${tail}`})).join('')}
const plainEx=x=>String(x).replace(/[\[\]]/g,'').replace(/\(.*?\)/g,'').trim();
function topicHome(){LS.lesson=null;LS.flash=null;LS.topic={view:'list',band:bandOf(cur().grade)};render();window.scrollTo(0,0)}
function renderTopicList(T){
  const p=cur(),done=p.topics||{};
  const list=TOPICS.filter(t=>t.b===T.band);
  return `<div class="section-title"><h2>שיעורים</h2><button class="btn small ghost" data-act="tp_exit">חזרה</button></div>
    <p class="muted" style="margin:0 0 10px">בוחרים נושא, קוראים הסבר קצר עם דוגמאות, ומתרגלים. כל שיעור שמסיימים מקבל ⭐ ונקודות.</p>
    <div class="recent" style="margin:0 0 12px">${[0,1,2].map(b=>`<button class="chip" aria-pressed="${T.band===b}" data-act="tp_band" data-b="${b}">${BAND_NAMES[b]} <span class="muted">(${['ד-ה','ו-ז','ח-ט'][b]})</span></button>`).join('')}</div>
    <div class="tplist">${list.map(t=>{const d=done[t.id];return `<button class="tpcard ${d?'done':''}" data-act="tp_open" data-id="${t.id}">
      <span class="tpicon">${t.icon}</span><span class="tptxt"><b dir="ltr">${esc(t.en)}</b><span>${esc(t.he)}</span></span>
      <span class="tpstat">${d?`⭐ ${d.best}/${d.of}`:`${t.slides.length} שקפים`}</span></button>`}).join('')}</div>`;
}
function renderTopicLearn(T){
  const t=topicById(T.id),sl=t.slides[T.s],last=T.s===t.slides.length-1;
  const table=sl.r?`<table class="tprule">${sl.r.map(row=>`<tr>${row.map((c,i)=>`<td ${/[A-Za-z]/.test(c)?'dir="ltr"':''}>${/[A-Za-z]/.test(c)?exHtml(c):esc(c)}</td>`).join('')}</tr>`).join('')}</table>`:'';
  const ex=sl.x?`<div class="tpex"><div class="muted" style="font-size:13px;margin-bottom:4px">דוגמאות</div>${sl.x.map(x=>{const he=(x.match(/\((.*?)\)/)||[])[1];const en=x.replace(/\s*\(.*?\)/,'');
    return `<div class="tpexrow"><button class="tpsay" data-act="tp_say" data-t="${esc(plainEx(en))}" aria-label="השמעה">${I.speaker}</button><span dir="ltr" class="en">${exHtml(en)}</span>${he?`<span class="muted tphe">${esc(he)}</span>`:''}</div>`}).join('')}</div>`:'';
  return `<div class="section-title"><h2><span dir="ltr">${esc(t.en)}</span></h2><button class="btn small ghost" data-act="tp_list">כל השיעורים</button></div>
    <div class="tpdots">${t.slides.map((_,i)=>`<span class="${i<=T.s?'on':''}"></span>`).join('')}<span class="tpdotq">✏️</span></div>
    <div class="box tpslide"><h3>${bidiP(esc(sl.t))}</h3>${(sl.p||[]).map(x=>`<p>${bidiP(x)}</p>`).join('')}${table}${ex}</div>
    <div class="actions"><button class="btn primary" data-act="${last?'tp_quiz':'tp_next'}">${last?'בואו נתרגל ✏️':'הבא ←'}</button>
      ${T.s>0?`<button class="btn ghost" data-act="tp_prev">→ הקודם</button>`:''}${!last?`<button class="btn ghost small" data-act="tp_quiz">דלגו לתרגול</button>`:''}</div>`;
}
function startTopicQuiz(T){
  const t=topicById(T.id);
  T.qs=shuffle(t.q).slice(0,8).map(([q,o,w])=>{const opts=shuffle(o.map((x,i)=>({x,ok:i===0})));return {q,opts:opts.map(z=>z.x),answer:opts.findIndex(z=>z.ok),w}});
  Object.assign(T,{view:'quiz',i:0,answered:false,chosen:null,right:0,earned:0,res:[]});render();window.scrollTo(0,0);
}
function renderTopicQuiz(T){
  const t=topicById(T.id),Q=T.qs[T.i];
  const prompt=esc(Q.q).replace('___','<span class="blank"></span>');
  const promptHtml=prompt.split(/(\([^)]*\))/).map(s=>s.startsWith('(')?`<span class="muted tphe" dir="rtl">${s}</span>`:`<span dir="ltr">${s}</span>`).join(' ');
  return `<div class="section-title"><h2>תרגול: <span dir="ltr">${esc(t.en)}</span></h2><span class="muted num">${T.i+1}/${T.qs.length}</span></div>
    <div class="progress" style="margin-bottom:10px">${T.qs.map((_,i)=>`<span class="${T.res[i]===true?'ok':T.res[i]===false?'no':i===T.i?'now':''}"></span>`).join('')}</div>
    <div class="box tpq"><div class="qsent en" style="text-align:center;margin:10px 0 16px">${promptHtml}</div>
      <div class="opts">${Q.opts.map((o,i)=>{let cls='';if(T.answered){if(i===Q.answer)cls='right';else if(i===T.chosen)cls='wrong'}
        return `<button class="opt ${cls}" data-act="tp_opt" data-i="${i}" ${T.answered?'disabled':''}><span class="k">${i+1}</span><span dir="ltr">${esc(o)}</span></button>`}).join('')}</div>
      ${T.answered?`<div class="tpwhy ${T.chosen===Q.answer?'ok':'bad'}"><b>${T.chosen===Q.answer?'נכון!':'לא בדיוק.'}</b> ${bidiP(esc(Q.w))}</div>
        <div class="actions"><button class="btn primary" data-act="tp_qnext">${T.i+1<T.qs.length?'הבא ←':'לסיכום'}</button></div>`:''}</div>`;
}
function finishTopic(T){
  const p=cur(),n=T.qs.length;p.topics=p.topics||{};const prev=p.topics[T.id];
  let bonus=T.right>=Math.ceil(n*.75)?30:0;if(bonus&&!(prev&&prev.best>=Math.ceil(n*.75)))bonus+=50; // first pass bonus
  if(bonus){addCoins(p,bonus);T.earned+=bonus}
  T.ticket=T.right>=6&&p.tickets<MAX_TICKETS;if(T.ticket)p.tickets++;
  p.topics[T.id]={best:Math.max(T.right,prev?prev.best:0),of:n,t:Date.now()};
  save(p);T.view='done';render();window.scrollTo(0,0);if(T.right===n)confetti();
}
function renderTopicDone(T){
  const t=topicById(T.id),n=T.qs.length,good=T.right>=Math.ceil(n*.75);
  return `<div class="box tpdone"><div style="font-size:48px">${T.right===n?'🏆':good?'⭐':'💪'}</div>
    <h2>${T.right===n?'מושלם!':good?'כל הכבוד!':'עוד קצת תרגול'}</h2>
    <p class="bigscore num">${T.right}/${n}</p>
    <p><b class="num">+${T.earned}</b> נקודות${T.ticket?' · 🎟️ כרטיס למשחק':''}</p>
    <p class="muted">${good?'סיימתם את השיעור על <span dir="ltr">'+esc(t.en)+'</span>.':'כדאי לקרוא שוב את ההסבר ולנסות עוד פעם. צריך '+Math.ceil(n*.75)+' נכונות כדי לקבל ⭐.'}</p>
    <div class="actions" style="justify-content:center"><button class="btn primary" data-act="tp_quiz">תרגול נוסף</button><button class="btn" data-act="tp_open" data-id="${t.id}">לקרוא שוב</button><button class="btn ghost" data-act="tp_list">כל השיעורים</button></div></div>`;
}
function renderTopic(){
  const T=LS.topic;
  if(T.view==='learn')return renderTopicLearn(T);
  if(T.view==='quiz')return renderTopicQuiz(T);
  if(T.view==='done')return renderTopicDone(T);
  return renderTopicList(T);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act^="tp_"]');if(!el)return;const T=LS.topic;
  const go=()=>{render();window.scrollTo(0,0)};
  switch(el.dataset.act){
    case 'tp_home':topicHome();break;
    case 'tp_exit':LS.topic=null;go();break;
    case 'tp_list':LS.topic={view:'list',band:T?T.band:bandOf(cur().grade)};go();break;
    case 'tp_band':T.band=+el.dataset.b;render();break;
    case 'tp_open':{const t=topicById(el.dataset.id);if(!t)break;LS.topic={view:'learn',band:t.b,id:t.id,s:0};Backend.ping('learn');go();break}
    case 'tp_next':T.s++;go();break;
    case 'tp_prev':T.s=Math.max(0,T.s-1);go();break;
    case 'tp_quiz':startTopicQuiz(T);break;
    case 'tp_say':speak(el.dataset.t);break;
    case 'tp_opt':{if(T.answered)break;const p=cur(),Q=T.qs[T.i],i=+el.dataset.i,ok=i===Q.answer;T.answered=true;T.chosen=i;T.res[T.i]=ok;
      p.answered++;touchDay(p);p.todayCount++;if(ok){T.right++;p.correct++;addCoins(p,10);T.earned+=10}save(p);render();
      if(ok&&canSpeak())speak(Q.q.replace(/\s*\(.*?\)/g,'').replace('___',Q.opts[Q.answer]));break}
    case 'tp_qnext':if(T.i+1<T.qs.length){T.i++;T.answered=false;T.chosen=null;go()}else finishTopic(T);break;
  }
});

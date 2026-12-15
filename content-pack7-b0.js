"use strict";
(window.P7=window.P7||{})[0]={
vocab:`snowman|איש שלג|1
elbow|מרפק|1
shoulder|כתף|1
bridge|גשר|1
helicopter|מסוק|1
turtle|צב|1
pancake|פנקייק|1
popcorn|פופקורן|1
keyboard|מקלדת|1
screen|מסך|1
costume|תחפושת|1
art|אמנות|1
music|מוזיקה|1
science|מדעים|2
blackboard|לוח|2
station|תחנה|2
airport|שדה תעופה|2
museum|מוזיאון|2
church|כנסייה|2
farmer|חקלאי|2
driver|נהג|2
waiter|מלצר|2
cucumber|מלפפון|2
onion|בצל|2
flour|קמח|2
bake|לאפות|2
boil|להרתיח|2
slice|פרוסה|2
lightning|ברק|2
snowy|מושלג|2
cough|שיעול|2
medicine|תרופה|2
hospital|בית חולים|2
password|סיסמה|3
website|אתר אינטרנט|3
battery|סוללה|3
printer|מדפסת|3
earthquake|רעידת אדמה|3
penguin|פינגווין|3
engineer|מהנדס|3
journalist|עיתונאי|3
scientist|מדען|3
firework|זיקוק|3
celebrate|לחגוג|3
elevator|מעלית|3
subway|רכבת תחתית|3
sneakers|נעלי ספורט|3
pajamas|פיג'מה|3
ambulance|אמבולנס|3
calendar|לוח שנה|1
trumpet|חצוצרה|2
cinnamon|קינמון|2
violin|כינור|2
raisin|צימוק|2
bubble|בועה|1
tunnel|מנהרה|2
harbor|נמל|2
ferry|מעבורת|2
motorcycle|אופנוע|2
walnut|אגוז מלך|2
tractor|טרקטור|2
stadium|אצטדיון|2
mosquito|יתוש|3
sausage|נקניקייה|2
noodles|אטריות|2
lantern|פנס נייר|3
peach|אפרסק|2
cherry|דובדבן|2
squirrel|סנאי|3
hedgehog|קיפוד|3`,
grammar:[
{s:'My brother ___ football every Saturday.',o:['play','plays','playing'],a:1,d:1,h:'עם my brother (he) מוסיפים s לפועל: plays.'},
{s:'Look! The baby ___ now.',o:['smiles','is smiling','smile'],a:1,d:2,h:'Look! ו-now מראים שזה קורה עכשיו: is smiling.'},
{s:'We ___ to the museum last week.',o:['go','goes','went'],a:2,d:2,h:'last week = בשבוע שעבר, ו-go הוא פועל חריג: went.'},
{s:'There ___ three books on the desk.',o:['is','are','am'],a:1,d:1,h:'three books הם רבים, לכן are.'},
{s:'There ___ a ruler in my bag.',o:['are','is','am'],a:1,d:1,h:'a ruler הוא יחיד, לכן is.'},
{s:'The film starts ___ eight o\'clock.',o:['on','in','at'],a:2,d:1,h:'לפני שעה מדויקת משתמשים ב-at.'},
{s:'My birthday is ___ Monday.',o:['on','at','in'],a:0,d:1,h:'לפני יום בשבוע משתמשים ב-on.'},
{s:'Leaves fall from the trees ___ autumn.',o:['on','in','at'],a:1,d:1,h:'לפני עונה משתמשים ב-in.'},
{s:'The ball is ___ the bag.',o:['in','between','of'],a:0,d:1,h:'in = בתוך.'},
{s:'The bank is ___ the pharmacy and the cinema.',o:['between','under','on'],a:0,d:2,h:'between = בין שני דברים.'},
{s:'The picture is ___ the wall.',o:['on','between','under'],a:0,d:2,h:'דבר שתלוי על משטח: on the wall.'},
{s:'How ___ sugar do you want?',o:['many','much','are'],a:1,d:2,h:'sugar אינו ניתן לספירה, לכן How much.'},
{s:'How ___ students are in your class?',o:['much','many','is'],a:1,d:2,h:'students ניתן לספירה, לכן How many.'},
{s:'Can I have ___ juice, please?',o:['some','a','an'],a:0,d:2,h:'לפני נוזל (לא ניתן לספירה) משתמשים ב-some.'},
{s:'There aren\'t ___ lemons in the bag.',o:['some','any','a'],a:1,d:2,h:'במשפט שלילי עם רבים משתמשים ב-any.'},
{s:'A rabbit is ___ than a turtle.',o:['fast','faster','fastest'],a:1,d:2,h:'משווים בין שניים: faster than.'},
{s:'This is the ___ cake in the shop.',o:['big','bigger','biggest'],a:2,d:2,h:'הכי גדולה בחנות: the biggest.'},
{s:'Look at ___ boots over there!',o:['this','those','that'],a:1,d:2,h:'boots ברבים ורחוקים, לכן those.'},
{s:'___ do you go to the beach? In summer.',o:['Where','Who','When'],a:2,d:1,h:'שואלים על זמן: When.'},
{s:'___ is the airport? Next to the bridge.',o:['Where','Who','What'],a:0,d:1,h:'שואלים על מקום: Where.'},
{s:'___ is that man? He is my uncle.',o:['Where','Who','When'],a:1,d:1,h:'שואלים על אדם: Who.'},
{s:'___ are you late? Because the bus was slow.',o:['Why','Who','Where'],a:0,d:1,h:'התשובה Because היא תשובה ל-Why.'},
{s:'I ___ my teeth every morning.',o:['brush','make','play'],a:0,d:1,h:'אומרים brush my teeth (מצחצחים שיניים).'},
{s:'Dad is going to ___ a cake for my birthday.',o:['do','bake','play'],a:1,d:2,h:'אופים עוגה: bake a cake.'},
{s:'Please ___ quietly.',o:['speaks','speaking','speak'],a:2,d:1,h:'בהוראה משתמשים בצורה הבסיסית של הפועל.'},
{s:'___ touch the hot kettle!',o:['Don\'t','Not','No'],a:0,d:1,h:'הוראת איסור: Don\'t + פועל.'},
{s:'This is ___ umbrella.',o:['a','an','two'],a:1,d:1,h:'לפני מילה שמתחילה בתנועה (umbrella) כותבים an.'},
{s:'I want ___ a pilot.',o:['be','to be','being'],a:1,d:2,h:'אחרי want משתמשים ב-to + פועל.'},
{s:'He likes ___ pictures.',o:['draw','draws','drawing'],a:2,d:2,h:'אחרי like אפשר להשתמש בפועל עם ing.'},
{s:'My dad can ___ very fast.',o:['drives','drive','driving'],a:1,d:1,h:'אחרי can משתמשים בפועל בצורה הבסיסית.'},
{s:'The dentist looks at my ___.',o:['tooth','teeths','teeth'],a:2,d:2,h:'הרבים של tooth הוא teeth.'},
{s:'I can see three ___ on the farm.',o:['mouses','mice','mouse'],a:1,d:3,h:'הרבים של mouse הוא mice.'},
{s:'My mother ___ breakfast at seven.',o:['cook','cooks','cooking'],a:1,d:1,h:'עם my mother (she) מוסיפים s לפועל: cooks.'},
{s:'The farmer ___ not here today.',o:['do','are','is'],a:2,d:1,h:'עם the farmer (he) משתמשים ב-is.'},
{s:'We ___ at the market yesterday.',o:['was','were','are'],a:1,d:2,h:'yesterday = אתמול, ועבר של we are הוא were.'},
{s:'He ___ a cold last week.',o:['has','have','had'],a:2,d:2,h:'last week = עבר, ועבר של have הוא had.'},
{s:'___ your sister like pancakes?',o:['Do','Does','Is'],a:1,d:2,h:'שאלה עם your sister (she): Does + פועל בסיסי.'},
{s:'They ___ like cold weather.',o:['doesn\'t','isn\'t','don\'t'],a:2,d:2,h:'עם they שלילה של פועל רגיל היא don\'t.'},
{s:'She is afraid ___ thunder.',o:['of','at','on'],a:0,d:3,h:'אומרים afraid of (מפחד מ...).'},
{s:'We go to the airport ___ taxi.',o:['on','by','in the'],a:1,d:2,h:'אומרים by taxi (במונית).'}
],
reading:[
{t:'Winter Morning',p:'It is a cold winter morning. Dan looks out of the window. It is snowy and windy. He puts on his boots, his scarf and his gloves. Then he runs outside. He makes a big snowman in the garden. His sister Mia gives the snowman a carrot nose.',
q:[{q:'What is the weather like?',o:['hot and sunny','snowy and windy','rainy and warm'],a:1,d:1},{q:'What does Dan make in the garden?',o:['a snowman','a kite','a cake'],a:0,d:1},{q:'Who gives the snowman a carrot nose?',o:['Dan','Mia','Mum'],a:1,d:2}]},
{t:'The Farmer',p:'Mr Gal is a farmer. He gets up at five o\'clock every day. First, he gives food to the cows and the chickens. Then he picks tomatoes and cucumbers. He sells them at the market on Fridays. In the evening, he is tired, but he is happy.',
q:[{q:'What time does Mr Gal get up?',o:['At five','At seven','At nine'],a:0,d:1},{q:'What does he pick?',o:['apples and bread','tomatoes and cucumbers','eggs and milk'],a:1,d:2},{q:'When does he sell things at the market?',o:['On Fridays','On Mondays','Every evening'],a:0,d:2}]},
{t:'Our Class Trip',p:'Last Tuesday, our class went to the museum. We went there by bus. The bus left at nine o\'clock. In the museum, we saw old coins and big bones. A guide told us stories about them. We ate our sandwiches in the park. We came back to school at two.',
q:[{q:'How did the class go to the museum?',o:['By train','On foot','By bus'],a:2,d:1},{q:'What did the children see in the museum?',o:['old coins and big bones','paintings of cats','toy cars'],a:0,d:2},{q:'Where did they eat their sandwiches?',o:['In the museum','In the park','On the bus'],a:1,d:2}]},
{t:'My New Tablet',p:'For my birthday, I got a new tablet. It has a big screen and a good camera. I take photos of my dog with it. I also play games and watch short videos. My dad says I can use it for one hour a day. I always turn it off before dinner.',
q:[{q:'Why did the writer get a tablet?',o:['For a birthday','For a holiday','For school'],a:0,d:1},{q:'What does the writer take photos of?',o:['the garden','a dog','friends'],a:1,d:1},{q:'How long can the writer use the tablet each day?',o:['two hours','one hour','all day'],a:1,d:2}]},
{t:'Pancakes for Dad',p:'It is Dad\'s birthday, and Lior wants to make pancakes. He puts flour, milk and two eggs in a bowl. He mixes them well. Mum heats the pan, because it is hot. Lior makes six pancakes. He puts some sugar and a banana on top. Dad says, "These are great!"',
q:[{q:'Why does Lior make pancakes?',o:['It is Dad\'s birthday','It is Purim','Mum is tired'],a:0,d:1},{q:'Who heats the pan?',o:['Lior','Dad','Mum'],a:2,d:2},{q:'How many pancakes does Lior make?',o:['two','six','ten'],a:1,d:2}]},
{t:'A Rainy Day',p:'Today it is rainy, so Tali cannot play outside. She sits on the sofa with her cat. First, she reads a book about dolphins. Then she draws a picture of the sea. Her brother is in his room and he plays the piano. At night, the rain stops and she sees a rainbow.',
q:[{q:'Why can Tali not play outside?',o:['It is rainy','She is sick','It is night'],a:0,d:1},{q:'What is Tali\'s book about?',o:['cats','dolphins','the piano'],a:1,d:2},{q:'What does Tali\'s brother do?',o:['He draws','He reads','He plays the piano'],a:2,d:2}]}
],
sentences:`Put on your scarf, it is cold.|לבש את הצעיף, קר.|1
My new boots are very big.|המגפיים החדשים שלי גדולים מאוד.|1
The monkey is eating a banana.|הקוף אוכל בננה.|1
I like music and art at school.|אני אוהב מוזיקה ואמנות בבית הספר.|1
Where is my backpack?|איפה התרמיל שלי?|1
We can see a big bridge from here.|אפשר לראות מכאן גשר גדול.|2
The taxi is waiting outside.|המונית מחכה בחוץ.|2
My cousin is a waiter in a small cafe.|בן הדוד שלי הוא מלצר בבית קפה קטן.|2
The museum opens at ten o'clock.|המוזיאון נפתח בעשר.|2
I need flour and sugar for the cake.|אני צריך קמח וסוכר בשביל העוגה.|2
Please slice the lemon.|בבקשה פרוס את הלימון.|2
Mum is baking bread in the oven.|אמא אופה לחם בתנור.|2
There was thunder and lightning last night.|אתמול בלילה היו רעם וברק.|2
Autumn is my favorite season.|סתיו הוא העונה האהובה עלי.|2
I have a cough and a headache.|יש לי שיעול וכאב ראש.|2
The dentist checks my teeth.|רופא השיניים בודק לי את השיניים.|2
The bus station is near the market.|תחנת האוטובוס קרובה לשוק.|2
My flight leaves from the airport at noon.|הטיסה שלי יוצאת משדה התעופה בצהריים.|3
Do not forget your password.|אל תשכח את הסיסמה שלך.|2
The battery in my camera is empty.|הסוללה במצלמה שלי ריקה.|3
My mother is an engineer.|אמא שלי היא מהנדסת.|2
The penguin lives in a very cold place.|הפינגווין חי במקום קר מאוד.|3
We take the elevator to the sixth floor.|אנחנו עולים במעלית לקומה השישית.|3
The ambulance came very quickly.|האמבולנס הגיע מהר מאוד.|3
We watch fireworks and celebrate together.|אנחנו צופים בזיקוקים וחוגגים יחד.|3
I wear pajamas at night.|אני לובש פיג'מה בלילה.|2
Can you help me with this puzzle?|אתה יכול לעזור לי עם הפאזל הזה?|1
The balloon is red and yellow.|הבלון אדום וצהוב.|1
She wants to be a scientist when she grows up.|היא רוצה להיות מדענית כשתגדל.|3
He is a bus driver, and he drives carefully.|הוא נהג אוטובוס, והוא נוהג בזהירות.|3`,
opposites:`early|late|1
open|close|1
inside|outside|1
buy|sell|1
begin|finish|2
asleep|awake|2
empty|full|1
clean|dirty|1
laugh|cry|2
wet|dry|1
arrive|leave|2
strong|weak|2
cheap|expensive|2
safe|dangerous|3
true|false|2
tight|loose|3
north|south|2
east|west|2
rise|fall|3
win|lose|2`,
categories:[
{he:'בגדי חורף',w:['scarf','gloves','boots','sweater','jacket','cap']},
{he:'חלקי גוף',w:['elbow','knee','shoulder','neck','ankle','wrist']},
{he:'כלי תחבורה',w:['taxi','truck','helicopter','subway','ambulance','scooter']},
{he:'מקצועות',w:['farmer','dentist','waiter','engineer','journalist','scientist']},
{he:'מוצרי אפייה',w:['flour','sugar','salt','butter','yeast','cocoa']},
{he:'תופעות מזג אוויר',w:['thunder','lightning','rainbow','fog','storm','hail']},
{he:'חיות מרחבי העולם',w:['kangaroo','penguin','dolphin','camel','zebra','giraffe']},
{he:'ציוד מחשב',w:['keyboard','screen','printer','mouse','speaker','tablet']}
]
};

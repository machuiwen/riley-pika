/* Each line is Chinese | English. A chapter has three two-way decisions.
   Artwork indexes refer to the scene atlas. Choices are saved as 0 or 1. */
const BOOKS = (() => {
const page = (art, line) => ({art, line});
const fork = (art, line, a, b) => ({art, line, choices:[a,b]});
const result = (art, a, b) => ({art, variants:[a,b]});
const game = (art,line,items,order,win,hint) => ({art,line,game:{items,order,win,hint}});
const end = (art, a, b) => ({art, variants:[a,b], final:true});
return [
{
 id:'dino',title:'消失的恐龙蛋|The Missing Dinosaur Egg',place:'恐龙谷|Dino Valley',gift:'蛋壳小帽|Eggshell Hat',
 memory:'还记得戴蛋壳帽的小恐龙吗？|Remember the baby in the eggshell hat?',
 talk:'如果你只看见脚印，没看见小恐龙，怎么猜出它往哪边走了呢？|If all we had were tracks, how could we tell which way the dinosaur went?',
 facts:[
 '恐龙蛋|Dinosaur eggs|恐龙会下蛋。小恐龙在蛋里慢慢长大，等到要出来了，就从里面顶破蛋壳。|Dinosaurs laid eggs. A baby grew inside its egg and broke out when it was ready.',
 '脚印化石|Fossil tracks|恐龙在软泥上踩出脚印，细沙又盖住了脚印。过了很久很久，泥沙可能变成岩石，把脚印保存下来。|Sand can cover a muddy footprint. Over a very long time the layers may harden into rock, preserving the track.',
 '恐龙和鸟|Dinosaurs and birds|大约六千六百万年前，一颗小行星撞上了地球。除了鸟类，其他恐龙都灭绝了。一种动物灭绝了，就是说，地球上再也没有这种动物了。|About 66 million years ago an asteroid hit Earth. Skies darkened and many kinds of life died out. One group of dinosaurs survived. They were birds.'
 ],
 spots:[
 [70,72,'蛋壳|Shell','蛋壳上有小斑点呢。猜猜看，是谁把蛋壳弄破了？|Blue spots on white. Something pushed the shell open from inside!'],
 [50,74,'小脚印|Tracks','伸出三根手指，学小恐龙走三步吧。|Spread your fingers. Walk three little dino steps in the air.'],
 [65,48,'岩石|Rock','石头把很久以前的脚印留了下来。试着在软泥上按个手印吧。|A rock can keep a step from long ago. Your hand can leave a print in soft clay too.'],
 [68,43,'小恐龙|Hatchling','嘘，壳壳在打嗝呢。它才刚从蛋里钻出来！|Hiccup! Pip has only just hatched.'],
 [68,53,'恐龙妈妈|Mama','好长的脖子呀！有些恐龙能吃到树梢上的嫩叶。|What a neck! Some long-necked dinosaurs could reach leaves high in trees.'],
 [76,75,'大叶子|Big leaf','叶子漂走啦！你能看出溪水往哪边流吗？|Watch the leaf float. Which way is the stream flowing?'],
 [48,80,'拓印|Rubbing','纸下面凸起来的地方，更容易涂上颜色。这样把花纹印到纸上，叫作拓印。|The raised bits under the paper pick up the most color.'],
 [53,40,'皮卡的歌|Pika’s song','汪，呜——你也来给小恐龙唱一句晚安歌吧！|Woof, ooo! Can you sing your own dinosaur lullaby?'],
 [57,48,'卷尾巴|Curly tail','皮卡的尾巴像一面会摇的小旗子。学学皮卡，走三步，等一等。|A little waving flag! Walk three steps like Pika, then wait.']
 ],
 pages:[
 page(0,'咔啦！溪溪刚翻开恐龙绘本，就和皮卡一起掉进了书里。咦，窝里的恐龙蛋呢？怎么只剩下一小片蛋壳了？|Crack! Riley opened her dinosaur book. In tumbled Riley and Pika! The big spotted egg was gone. Only a piece of shell was left.'),
 fork(0,'“我可没吃那颗蛋！”皮卡说完，把嘴巴闭得紧紧的。窝边有一串小脚印，草丛里传来沙沙声。先查哪条线索呢？|“I didn’t eat it!” Pika clamped his mouth shut. Tiny tracks by the nest. A rustle in the ferns. Which clue first?','🐾 看看脚印|Follow tracks','🌿 听听动静|Listen in'),
 result([1,5],'溪溪把手放在脚印旁边。“瞧，比我的手还小呢！”一串小脚印，弯弯曲曲地通向小溪。|Riley held her hand beside a print. “Smaller than my hand!” The tracks led to the stream beside a long squiggly line.','皮卡竖起耳朵。沙沙，沙沙……扑通！一片大叶子滑进小溪，露出了藏在叶子下面的小脚印。|Pika pricked up his ears. Rustle, roll, splash! A big leaf tumbled into the stream and uncovered a row of tracks.'),
 game(1,'哎呀，皮卡也在泥地上踩了几脚！咱们要找的脚印有三个尖尖角。找出两个这样的脚印吧！|Pika added his own tracks. What a mix-up! Find the two prints with three toes.',['paw','track','leaf','track'],[1,3],'找到啦！脚趾尖都朝着那边的石洞。|One, two! The toes point to a cave.','看看脚印的前面，数一数。哪两个都有三个尖尖角？|Count the tips. Look for three points.'),
 page(2,'石壁上也有一个大脚印！溪溪举起放大镜。“看，这是脚印化石。它已经在这里待了很久很久啦！”|Another footprint, right in the wall! Riley looked closely. Sand had covered an old muddy print. In time it became a fossil.'),
 fork(2,'“石头里的脚印……会走出来吗？”皮卡往后缩了缩。咱们怎么帮他弄清楚呢？|“Could a footprint walk out of a rock?” Pika shuffled back. How can we find out?','🔍 比一比脚印|Compare','🎨 印到纸上|Make a rubbing'),
 result([2,6],'溪溪指了指地上湿漉漉的小脚印，又摸了摸石壁上硬邦邦的大脚印。“这个早就变成石头啦！”皮卡松了口气。|One print was damp. The other was hard and dry. “This visitor came long ago!” Pika breathed out.','溪溪把纸铺在石头上，用蜡笔轻轻一擦。嘿，纸上出现了一个大脚印！石头上的那个，一步也没动。|Riley laid paper on the rock and rubbed it with a crayon. A print appeared on the paper! The old one stayed put.'),
 game(2,'来玩个游戏吧！先在泥地上踩个脚印，再盖上沙子。过了很久很久，泥沙才可能变成岩石。|Let’s make a fossil track. Step in mud, cover it with sand, then give it time to turn to rock.',['🪨','track','🏖️'],[1,2,0],'脚印就这样留在了石头里。这可比过一百次生日还要久呢！|It takes a very long time. Much longer than a hundred birthdays!','先点脚印，再点沙滩，最后点石头。|Print first, then sand, then rock.'),
 page(3,'“啾！”叶子后面探出一个小脑袋，还戴着一顶蛋壳帽！原来，小恐龙自己钻出了蛋壳。溪溪给它取了个名字，叫壳壳。|“Peep!” An eggshell hat popped out of the ferns. The egg had hatched! Riley named the baby Pip.'),
 fork(3,'壳壳想妈妈了。皮卡趴下来，让小家伙靠着自己。怎么帮壳壳找到妈妈呢？|Pip missed Mama. Pika lay down so Pip could lean on him. How shall we get Pip home?','🎵 唱歌叫妈妈|Sing for Mama','🐕 带壳壳回窝|Lead Pip home'),
 result([7,8],'“呜——啾啾！”溪溪唱一句，壳壳跟着唱一句。山谷那头传来一声轻轻的“呜——”。妈妈来接小歌手啦！|“Ooo, peep peep!” Riley sang and Pip echoed. A soft “Ooo” floated across the valley. Mama had come for her little singer!','皮卡把卷卷的尾巴翘起来，当作一面小旗子。他走三步，等一等。壳壳跟着小旗子回到窝里，一头扑进妈妈怀里。|Pika held his curly tail up like a flag. Three steps, then wait. Pip followed the flag all the way into Mama’s arms.'),
 end(4,'溪溪合上绘本，窗外也传来一声“啾”。很多种恐龙都灭绝了，鸟儿这一支却一直活到了今天。“晚安，小歌手。”|The book closed. A bird sang their song outside. Many kinds of dinosaurs died out long ago, but birds are still here. Good night, little singer.','许多种恐龙都灭绝了，鸟儿这一支还在呢。溪溪刚合上绘本，一只小鸟就跟着皮卡走了三步。“又来一个小跟班！”|Back home a bird took three steps after Pika. Many kinds of dinosaurs died out, but birds survived. “Another follower!” Pika fell asleep smiling.')
 ]
},
{
 id:'sea',title:'深海里的发光怪兽|The Glowing Sea Monster',place:'深海湾|Glow Bay',gift:'星光鱿鱼|Starlight Squid',
 memory:'还记得会用光说晚安的小鱿鱼闪闪吗？|Our squid friend said good night in lights!',
 talk:'要是不能说话，你会怎样用手电筒打招呼？把光照在墙上，试试看吧。|How would you say hello with a light instead of words? Try it together.',
 facts:[
 '深海|The deep sea|海水会吸收阳光。到了很深的地方，白天也像黑夜一样暗。海里越深，水压就越大。|Water absorbs sunlight. Far down, even daytime is dark. The pressure is very high too.',
 '生物发光|Bioluminescence|有些生物体内的物质发生化学反应，就能发出光来。还有些动物能请住在体内的发光细菌帮忙。|Some animals make light through a chemical reaction. Some have glowing bacteria that help them.',
 '鱿鱼|Squid|鱿鱼有八条腕，还有两条更长的触腕。它把水往一个方向喷，身体就朝相反的方向游。|A squid has eight arms and two long tentacles. It can squirt out water to zoom the other way.'
 ],
 spots:[
 [52,24,'潜水艇|Submarine','海水从四面八方挤过来，潜水艇结实的船身能顶住这股力量。|The strong hull holds back the squeeze of the water.'],
 [76,30,'光点|Lights','轻轻搅动海水，有些小小的浮游生物就会亮起来。|Some plankton light up when the water moves.'],
 [74,23,'发光点|Light organs','有些鱿鱼会让肚皮发光。下面的鱼往上看，就很难看清鱿鱼的影子了。|Light on a squid’s belly can hide its shadow from fish below.'],
 [63,62,'水母|Jellyfish','水母没有骨头，身体里大部分都是水。|Jellyfish have no bones. They’re mostly water.']
 ],
 pages:[
 page(0,'小黄潜水艇收到了一封没有字的信。黑黑的海水里，几个蓝色的小光点一闪一闪。谁在给我们写信呀？|The little yellow sub got a strange letter. No words, just blinking blue dots in the water. Who sent it?'),
 fork(0,'一群小鱼从船窗前游过。下面好黑呀！皮卡把爪子搭在溪溪手上。“溪溪船长，咱们怎么走？”|The fish scattered. It was so dark below! Pika put his paw on Riley’s hand. “Which way, Captain?”','🐟 跟着小鱼游|Follow fish','🔦 开灯照一照|Use a light'),
 result(1,'越往下游，小鱼的银鳞就越暗。溪溪抬头一看，厚厚的海水里，只透下来一点点阳光。|The fish swam down. Their silvery scales faded. So little sunlight made it through all that water.','船灯一亮，哇，粉红色的珊瑚！溪溪关掉灯，珊瑚就看不清了。奇怪，那几个蓝点怎么还亮着？|The lamp lit up pink coral. Riley switched it off. The water had blocked the sunlight. The coral vanished, but the blue dots stayed!'),
 game(1,'蓝点在跟我们打招呼呢！一起回信吧。点一下蓝色，点两下黄色，再点一下蓝色。|A signal! Help Riley reply. Tap blue once, yellow twice, then blue once.',['🔵','🟡'],[0,1,1,0],'快看，岩石后面露出一双金色的小眼睛。它收到回信啦！|Message received! Two golden eyes peek out from the rocks.','蓝，黄，黄，蓝。慢慢来。|Blue, yellow, yellow, blue. Take your time.'),
 page(1,'一条发光的长胳膊伸了出来。又一条，又一条……“怪兽？”皮卡小声嘀咕，悄悄藏好了饼干。|A glowing arm reached out. Then another, and another. “A monster!” whispered Pika, hiding his biscuit.'),
 fork(1,'那双金色的小眼睛眨了眨，又躲了起来。咦，它是不是也有点怕我们？怎么让它放心呢？|Those two little eyes were trembling too. Could it be scared of us?','👋 挥挥手|Wave hello','💡 把灯调暗|Dim the lamp'),
 result(2,'溪溪挥挥手，那些长胳膊也跟着挥了起来。“你好，我叫闪闪！”原来，打招呼的是一只紫色的小鱿鱼。|Riley waved. A row of arms waved back. A purple squid! Twinkle was practicing how to say hello.','船灯暗了下来，一只紫色的小鱿鱼慢慢游到窗前。“我叫闪闪。刚才的灯好亮呀，我都睁不开眼睛了！”|The dim window turned into a mirror. A little squid saw its reflection and giggled. It had been hiding from itself!'),
 game(2,'闪闪自己就能发光，这叫生物发光。这里还有两只会发光的小鱿鱼。你能把它们找出来吗？|Twinkle makes its own light. That’s bioluminescence. Find two squid friends that can glow like Twinkle.',['🦑','🪨','🦀','🦑'],[0,3],'两只都找到了！瞧，远处也有蓝光一闪一闪的。|Two little lights! More lights answer from far away.','找一找，哪两个和闪闪长得一样？|Look for the squid just like Twinkle.'),
 page(2,'“会不会是我的家人？我们游散了！”闪闪吸进一口水，用力一喷，嗖地倒着游了出去。皮卡赶紧掉转船头。|Twinkle had lost its family. It took in water, squirted it out and shot backward. Pika hurried to turn the sub around.'),
 fork(2,'前面有一条水母小路，还有一条静悄悄的海沟。去哪儿找闪闪的家人呢？|Jellyfish lit one path. A quiet trench lay the other way. Where shall we look?','🪼 走水母小路|Jellyfish trail','🫧 去海沟看看|Quiet trench'),
 result(3,'水母一上一下，像一把把小伞。咦，怎么有一把小伞伸出了长胳膊？“妈妈！”闪闪一下子扑了过去。|Jellies bobbed like tiny umbrellas. The last umbrella spread out ten arms and tentacles. Twinkle’s mama!','海沟里静悄悄的。忽然，蓝、黄、黄、蓝！是熟悉的信号。闪闪找到了家人，大家围成一圈，跳起了舞。|It was dark in the trench. Riley waited. Blue, yellow, yellow, blue! Little squid gathered all around Twinkle.'),
 end(3,'闪闪和妈妈在水母伞下跳起了晚安舞。小黄潜水艇浮上海面时，皮卡睡着了，小爪子还在跟着跳呢。|The family danced a good-night dance like floating umbrellas. Back at the surface, Pika’s paws danced in his sleep.','回家的路上，船窗外亮起了一颗又一颗蓝色的小星星。“是闪闪寄来的晚安信呀。”溪溪轻声说。|One blue star after another lit their way home. “A good-night letter from Twinkle,” said Riley.')
 ]
},
{
 id:'body',title:'掉进人体里的小探险家|A Tiny Trip Inside',place:'身体岛|Body Island',gift:'扑通小心心|Little Heart',
 memory:'还记得那辆送氧气的小红车吗？|Remember the red oxygen delivery crew?',
 talk:'把手轻轻放在胸口，感受一下心跳。再原地走一会儿，停下来摸一摸。心跳有什么变化？|Feel your heartbeat while sitting. March a little and feel it again. What changed?',
 facts:[
 '消化|Digestion|牙齿把食物嚼碎，胃把食物搅成糊糊。消化液帮忙分解食物，小肠负责吸收大部分营养。|Teeth chew food and the stomach churns it. Digestive juices break it down. The small intestine absorbs many nutrients.',
 '红细胞|Red blood cells|血液里的红细胞像小小的送货员。它们在肺里接到氧气，再把氧气送到身体各处。|Red blood cells are little couriers. They pick up oxygen in the lungs and take it around your body.',
 '心脏和肺|Heart and lungs|心脏像一个用肌肉做成的泵。它把血液送到肺里。血液带着氧气回到心脏，再由心脏送往全身。|The heart is a muscular pump. It sends blood to the lungs, then pumps the returning oxygen-rich blood around the body.'
 ],
 spots:[
 [64,74,'苹果|Apple','咔嚓，咔嚓！消化从嘴巴里就开始了。牙齿和口水都会帮忙。|Crunch, crunch. Digestion starts in your mouth with teeth and saliva.'],
 [68,55,'小肠绒毛|Villi','小肠里面有许多像手指一样的小突起。这样一来，小肠就有更多地方可以吸收营养了。|These finger-like bumps give the small intestine more space to absorb nutrients.'],
 [68,28,'红细胞|Red cell','红细胞中间薄，边缘厚，像一块中间凹下去的小圆饼。|A red blood cell is thinner in the middle, like a tiny dimpled pancake.'],
 [67,49,'心脏|Heart','就算你睡着了，心脏也在不停地跳。|Even while you sleep, your heart keeps working.']
 ],
 pages:[
 page(0,'咕噜——“谁在打雷？”皮卡摸了摸肚子。人体立体书里蹦出一艘泡泡船。溪溪和皮卡坐上船，跟着一小块苹果滑进了胃里。|“Was that thunder?” Pika felt his tummy. A bubble ship popped out of a body book. Down they slid after a bite of apple.'),
 fork(0,'胃像个会揉面的大口袋。苹果块翻了个跟头，旁边还冒出一个小泡泡。咱们跟着谁呀？|The stomach squeezed like a bag kneading dough. Round went the apple, breaking into bits. What shall we follow?','🍎 跟着苹果块|Apple bits','🫧 跟着小泡泡|Bubbles'),
 result(0,'苹果块在胃里滚来滚去，和消化液混在一起，变成了糊糊。皮卡叹了口气。“唉，我的点心变成汤了！”|The apple mixed with digestive juices until it was mush. “My snack turned into soup!” sighed Pika.','咕噜噜，咕噜噜！原来是胃里的气体和液体在动。皮卡也学着咕噜了一声，逗得溪溪直笑。|Bubbles bumped along. Gurgle! Gas and liquid made that noise. Pika tried a gurgle of his own. Riley giggled.'),
 game(0,'苹果先被牙齿嚼碎，再到胃里搅一搅，接着进入弯弯曲曲的小肠。按顺序点一点吧！|Trace the apple’s trip. Chew with teeth, mix in the stomach, then enter the winding small intestine.',['🌀','🦷','🥣'],[1,2,0],'到小肠啦！瞧，好多“小手指”在向我们招手呢！|Look! A forest of tiny fingers is waving.','先点牙齿，再点代表胃的小碗，最后点像小肠一样弯弯绕绕的图案。|Tap the tooth, bowl, then swirl.'),
 page(1,'这些“小手指”叫绒毛，能帮小肠吸收营养。苹果消化后，有些营养物质会穿过小肠壁，进入血液。|The fingers were tiny bumps called villi. Some nutrients from the apple slipped through the wall of the small intestine and into the blood.'),
 fork(1,'看，一颗小金点钻进血液里了！咚咚，咚咚……哪儿来的鼓声？咱们先去找什么呢？|A golden speck slipped through. A drum thumped nearby. Which shall we chase?','✨ 追小金点|Follow the speck','🥁 听听鼓声|Find the drum'),
 result(2,'小金点是苹果里的一种糖。它正随着血液往前漂呢。一辆辆小红车从旁边驶过，忙着给身体送氧气。|The golden speck was a tiny bit of sugar. It floated in the blood beside little red couriers carrying oxygen.','咚咚！打鼓的原来是心脏。心脏每跳一下，就把血液往前推。一辆辆小红车也跟着出发啦！|Thump! Each beat pushed blood along. The drum was the heart, a little pump. Red couriers rode the flow.'),
 game(2,'这些小红车叫红细胞。给它们装上氧气吧！先点红色的小圆点，再点蓝色的氧气泡泡。这样做两次哦。|The couriers are red blood cells. Tap red, then a blue oxygen bubble. Do it twice.',['🔵','🔴'],[1,0,1,0],'装好啦！这些氧气来自我们吸进肺里的空气。|All loaded! Oxygen comes from air we breathe into our lungs.','点一下红色，再点一下蓝色。重复一次就好啦！|Red, blue, red, blue.'),
 page(2,'心脏一跳，带着氧气的血液就往全身流去。“我也想帮忙送氧气！”皮卡把爪子举得高高的。|Blood passed through the heart and out to the body. “Can I help with a delivery?” Pika held his paw high.'),
 fork(2,'叮咚，两张订单一起到了！脚趾要跳舞，大脑要想故事。咱们先去哪儿送氧气？|Two orders came in. Toes wanted to dance. A brain wanted to dream up a story. Which delivery first?','🦶 送到脚上|To the toes','🧠 送到大脑|To the brain'),
 result(3,'脚上的肌肉收到氧气啦！溪溪的十个脚趾一起扭了扭。啪嗒！泡泡船跳出了立体书。|Oxygen reached the foot muscles. All ten toes wiggled. Pop! Their ship hopped out of the book.','大脑收到氧气啦！溪溪想出了一位长着翅膀的爱心小邮差。它扇动翅膀，把溪溪和皮卡送回了书桌旁。|Oxygen reached the brain. Riley imagined a heart-shaped mail carrier with wings. It fluttered them back to their desk.'),
 end(3,'溪溪把小脚伸进被窝，皮卡也把爪子塞了进去。小脚和爪子都休息了，心脏还在轻轻打鼓。咚咚，咚咚……|Riley tucked in her toes. Pika tucked in his paws. Their feet rested while their hearts kept a gentle beat.','溪溪把小邮差画在书签上。夜里，小邮差飞进她的梦里，送来一张小纸条。上面画着一颗小小的爱心。|Riley drew the mail carrier on a bookmark. In her dream it delivered a tiny note with a heart on it.')
 ]
},
{
 id:'moon',title:'月球背面的神秘脚印|Moon Tracks',place:'月亮湾|Moon Bay',gift:'月球小车|Moon Rover',
 memory:'月球小车又印了几个小爪印呢？|How many paw prints has our rover made?',
 talk:'用手电筒当太阳，用小球当月球。给小球贴个小圆点，再慢慢转动小球。小圆点什么时候亮，什么时候暗？|Use a ball for the Moon and a flashlight for the Sun. When does the far side get light?',
 facts:[
 '月球背面|The far side|月球自己转一圈的时间，正好够它绕地球转一圈。所以，我们在地球上看到的月球，几乎总是同一面。背面也有阳光。|The Moon turns once as it travels once around Earth. We see nearly the same side all the time. The far side gets sunlight too.',
 '引力|Gravity|月球表面的引力大约是地球表面的六分之一。如果起跳的速度一样，在月球上能跳得更高，也会在空中停留更久。|Gravity at the Moon’s surface is about one sixth as strong as on Earth. The same push can send you higher and you come down more slowly.',
 '太阳系|Solar system|太阳有八颗行星围着它转，地球就是其中一颗。月球绕着地球转，是地球的天然卫星。我们看到的月光，是月球反射的阳光。|Earth is one of eight planets orbiting the Sun. The Moon is Earth’s natural satellite. Moonlight is reflected sunlight.'
 ],
 spots:[
 [67,75,'月尘|Moon dust','月球上没有像地球上这样的风雨，月尘里的脚印能留很久很久。|Without wind or rain to wash them away, tracks last a long time.'],
 [50,68,'太空靴|Boots','月球也有引力，所以跳起来还会落回月面。|The Moon has gravity too. Jump up and you still come down.'],
 [83,32,'太阳能板|Solar panel','小车顶上的太阳能板能把阳光变成电。|The rover’s solar panel turns sunlight into electricity.'],
 [83,30,'地球|Earth','火箭绕过月球，我们又能看见蓝色的地球啦！|Beyond the Moon’s edge, blue Earth comes into view again.']
 ],
 pages:[
 page(0,'着陆舱轻轻落在月球背面。舱门一开，溪溪就看见一串小爪印。“咦？我才刚出来呀！”皮卡低头看了看自己的爪子。|Their lander settled on the far side of the Moon. Paw prints led away from the door. “But I just got here!” said Pika.'),
 fork(0,'爪印旁边还有一道细细的线。溪溪想凑近瞧瞧，皮卡想跳起来看看。先试谁的办法呢？|A fine line ran beside the prints. Riley bent low. Pika wanted a higher view. What should they do?','🔎 低头仔细看|Look closely','🐇 跳起来看|Bounce up'),
 result(1,'每个爪印里都有个小圆点，缺的那一角也一模一样。“像是用同一枚印章盖出来的！”溪溪说。|Every print had the very same nick in one toe. “Someone has a foot like a stamp!” said Riley.','皮卡轻轻一蹦，跳得好高，过了好一会儿才落下来。“我看见啦！爪印拐到大石头后面去了！”|Pika bounced high and drifted down slowly. “I saw the trail turn behind that big rock!”'),
 game(1,'在月球上，引力比在地球上小。帮皮卡跳两次吧！点小靴子，跳起来。点月亮，落回去。|The Moon pulls less strongly than Earth. Help Pika bounce twice. Tap the boot to jump and the Moon to land.',['🌙','🥾'],[1,0,1,0],'跳得再高，皮卡也落回来了。原来，月球也在拉着他呢！|Up and down. We still land. The Moon pulls us too!','点靴子，点月亮。再来一次！|Boot, Moon, then repeat.'),
 page(1,'“月球背面怎么这么亮？”溪溪抬头看了看。原来，月球背面也能晒到太阳，也有白天和黑夜。|“Why is it so bright here?” The far side faces away from Earth. It still has daytime and nighttime.'),
 fork(1,'大石头后面闪过一道金光。咱们从哪边绕过去？|Gold flashed behind a boulder. Which way around?','☀️ 走有阳光的那边|Sunny path','🌑 走有影子的那边|Shady path'),
 result(2,'一辆黄色小车眨了眨眼。“我的太阳能板歪了，快没电了！”溪溪轻轻扶正小板子，让它对着太阳。|Sunlight caught a panel. A yellow rover blinked. “My solar panel slipped. I nearly ran out of power!”','大石头的影子里，小车的轮子越转越慢。“我快没电啦！”溪溪和皮卡一起把小车推到了阳光下。|Six wheels turned slowly in the shade. A little rover was trying to reach the sunshine beyond the rock.'),
 game(2,'帮小车充电吧！先点太阳，再点蓝色的太阳能板，最后点电池。|Let’s power the rover. Find the Sun, its blue panel and then the battery.',['🔋','☀️','🟦'],[1,2,0],'滴！太阳能板把阳光变成了电，小车又能跑啦！|Beep! The panel turned sunlight into electricity.','先点太阳，再点蓝色方块，最后点电池。|Sun, blue square, battery.'),
 page(2,'轮子一转，地上就多了一个爪印！原来，轮胎上的花纹像狗爪子。“你也想当柴犬呀？”皮卡挺起了胸膛。|The wheel turned. Another paw print! A paw was stamped on the tire. “Want to be a Shiba too?” Pika puffed out his chest.'),
 fork(2,'小车想在月尘上画一幅画，送给地球上的朋友。画什么好呢？|The rover wanted to send Earth a picture. What should it draw in the dust?','❤️ 画一颗爱心|A heart','🌼 画一朵花|A flower'),
 result(3,'小车拐了两个弯，爪印连成一颗大爱心。咔嚓！溪溪拍了张照片。火箭绕过月球，蓝色的地球露出了脸。|Two big curves made a heart of paw prints. The rocket rose over the Moon’s edge. Blue Earth came into view.','小车绕了五个圈，画出一朵跟溪溪帽子上一样的花。火箭越飞越高，那朵月亮花越来越小。|Five loops drew a daisy like the one on Riley’s hat. As the rocket rose, the moon flower grew smaller and smaller.'),
 end(3,'月球绕着地球转，地球绕着太阳转。回到家，溪溪把爱心照片贴在床头，抱着皮卡说了声“晚安”。|The Moon goes around Earth. Earth goes around the Sun. At home Riley put the heart photo by her bed and hugged Pika good night.','地球带着月球一起绕着太阳旅行。那天晚上，溪溪梦见自己开了一家花店，店里只卖一种花，叫月亮花。|Earth takes the Moon along on its trip around the Sun. In her dream Riley opened a shop selling only moon flowers.')
 ]
},
{
 id:'forest',title:'森林里看不见的朋友|The Invisible Friend',place:'蘑菇林|Mushroom Wood',gift:'蘑菇花园|Mushroom Garden',
 memory:'猜猜那片会走路的叶子到哪儿了？|Where did that walking leaf end up?',
 talk:'如果你变得跟蚂蚁一样小，一片叶子能做成什么？|If you were as tiny as an ant, what could you make from a leaf?',
 facts:[
 '昆虫|Insects|蚂蚁是昆虫。昆虫长大后，身体分成头、胸、腹三部分，胸部长着六条腿。蜘蛛有八条腿，不属于昆虫。|Ants are insects. Adult insects have six legs and three main body parts. Spiders have eight legs and belong to a different group.',
 '真菌|Fungi|许多真菌有细细的菌丝，藏在土里或木头里。有些真菌还会长出蘑菇。野蘑菇只用眼睛看，不采也不吃。|A mushroom is part of a fungus. Many fungi grow fine threads in soil or wood. Look at wild mushrooms and leave them there.',
 '好邻居|Living together|切叶蚁把叶子搬回家，咬碎了用来种真菌。真菌长大了，又能给蚂蚁提供食物。森林里有许多这样互相帮助的好邻居。|Leafcutter ants use leaves to grow a fungus for food. Many living things in a forest depend on one another.'
 ],
 spots:[
 [72,55,'会走的叶子|Walking leaf','叶子底下露出了几条小细腿。你能用手指学学它走路的样子吗？|Tiny legs peek out below. Can you walk your fingers like that?'],
 [70,74,'切叶蚁|Leafcutter','蚂蚁能用触角闻气味，沿着同伴留下的气味小路走。|Ants smell with their antennae and follow scent trails left by other ants.'],
 [68,50,'菌丝|Fungal threads','这些白色的细丝是真菌的一部分，能帮真菌吸收营养。|The white threads are part of the fungus. They take in nutrients.'],
 [68,57,'萤火虫|Fireflies','萤火虫也是昆虫。它们能用一闪一闪的光传递消息。|Fireflies are insects too. They send signals with flashes of light.']
 ],
 pages:[
 page(0,'太阳快下山了，森林里一丝风也没有。地上那片金黄的叶子，却踮起脚尖，自己走了起来！|The sun was setting. Not a breath of wind stirred the forest. But a golden leaf lifted a foot and tiptoed away!'),
 fork(0,'“难道是隐形怪兽？”皮卡想叫一声，又怕把叶子吓跑。咱们怎么弄清楚呢？|“An invisible monster?” Pika held back a bark. How shall we find out?','🔍 看看叶子底下|Peek underneath','🍂 悄悄跟上去|Follow quietly'),
 result(1,'溪溪拿放大镜一照，六条细腿跑得飞快。原来是一只小蚂蚁，扛着一片比自己还大的叶子！|Six thin legs hurried under the magnifying glass. An ant was carrying a leaf bigger than itself.','叶子爬上了树枝，前面还有好多片！皮卡趴下来一看，每片叶子底下，都有一只忙着赶路的小蚂蚁。|The leaf turned onto a branch. A whole parade of leaves! Pika lay flat and spotted the busy ants underneath.'),
 game(1,'蚂蚁有六条腿，是昆虫。帮它找两位也有六条腿的昆虫朋友吧！|An ant has six legs. It’s an insect. Find two more insects with six legs.',['🐞','🐌','🦋','🕷️'],[0,2],'瓢虫和蝴蝶都有六条腿。蜘蛛有八条！|Ladybugs and butterflies have six legs. A spider has eight!','找找红色的瓢虫，还有长着大翅膀的蝴蝶。|Try the red ladybug, then the butterfly with big wings.'),
 page(1,'“这么多叶子，今晚吃沙拉吗？”皮卡眼睛一亮。小蚂蚁摇摇触角。“我们要把叶子送给一位住在地下的朋友。”|“Is that salad for dinner?” Pika perked up. An ant waved her antennae. “We’re growing dinner with an invisible friend.”'),
 fork(1,'蚂蚁钻进树根下的洞里。溪溪用神奇的放大镜一照，连地下的小房间都看清了！先看哪间？|The ants slipped under a root. Riley took out her magical shrinking lens. Where should they look?','🌱 看看小菜园|The garden','🏠 看看储藏室|The pantry'),
 result(2,'菜园里没有胡萝卜，只有一团团毛茸茸的白丝。小蚂蚁把叶子咬成碎片，铺在细丝下面。|There were no carrots in this garden. Just fluffy white threads. The ants tucked bits of leaf beneath them.','储藏室里只剩一点叶子渣。溪溪顺着一路的碎叶子看过去，发现了一座长满白色细丝的地下花园。|Not one leaf was in the pantry. Riley followed the crumbs to an underground garden full of white threads.'),
 game(2,'原来，它们是切叶蚁！帮它们打理花园吧。先搬来叶子，再把叶子剪碎，最后点一下小蘑菇，看看长出了什么。|Help the leafcutters grow dinner. Bring leaves, snip them up, then grow a fungus.',['🍄','🍃','✂️'],[1,2,0],'瞧，碎叶子上长出了更多白色的细丝！|White threads spread. Dinner for the ants!','先点叶子，再点剪刀，最后点蘑菇。|Leaf, scissors, mushroom.'),
 page(2,'“原来，藏起来的朋友是真菌！”溪溪说。那些白丝叫菌丝。切叶蚁照顾真菌，真菌又给切叶蚁提供食物。|“The friend is a fungus!” The ants care for it. It feeds the ants. No wonder it was hard to see under the leaves.'),
 fork(2,'天黑了，最后一只小蚂蚁还扛着叶子，在路口转来转去。它迷路了。咱们请谁来帮忙呢？|It was dark outside. The last ant had lost the path beneath her leaf. Who could help?','✨ 请萤火虫照路|Ask fireflies','🐜 请蚂蚁伙伴带路|Find the ants'),
 result(3,'萤火虫一只接一只地亮了起来，一条金色的小路直通树根下。小蚂蚁踮着脚尖，把最后一片叶子送回了家。|One by one, fireflies lit a golden path to the roots. The little ant danced her last leaf home.','蚂蚁伙伴们沿路留下了气味。小蚂蚁动动触角，闻到了熟悉的味道。它顺着这条看不见的小路回到了家。|Riley found the parade. The ants left a trail of scent. Wiggling her antennae, the little ant followed the invisible path home.'),
 end(3,'小树屋的灯亮了。溪溪朝窗外眨眨眼，萤火虫也闪了一下。“晚安，森林里的小灯。”|A treehouse window glowed. Riley winked at the fireflies. A light winked back. Good night, little forest lanterns.','皮卡动了动鼻子。“我也认得一条看不见的路！”沿着晚饭的香味，溪溪和皮卡回到了暖乎乎的小树屋。|Pika sniffed. “I know an invisible path too!” The smell of dinner led them back to the treehouse and a cozy sleep.')
 ]
},
{
 id:'volcano',title:'火山下面住着谁|Under the Volcano',place:'火山岛|Volcano Isle',gift:'泡泡浮石|Bubbly Pumice',
 memory:'皮卡还是觉得那块浮石像面包呢。|Pika still thinks pumice looks like bread.',
 talk:'面包和海绵里也有小孔。它们和浮石上的小孔像不像？家里还有什么东西也有小孔？|Find something full of tiny holes at home. Does bread or a sponge remind you of pumice?',
 facts:[
 '地球内部|Inside Earth|地球最外面是薄薄的地壳，往里是厚厚的地幔，再往里是地核。地幔大部分是固体岩石，却能非常缓慢地流动。|Earth has a thin crust, a thick mantle and a core. Most of the mantle is solid rock that can flow very slowly.',
 '岩浆和熔岩|Magma and lava|熔化的岩石在地下时叫岩浆，到了地面就叫熔岩。熔岩冷却后会变成岩石。|Melted rock underground is magma. At the surface it is called lava. Cooled lava becomes solid rock.',
 '浮石|Pumice|有些熔岩里有许多气泡。熔岩很快冷却时，气泡留下一个个小孔，就可能形成浮石。有些浮石能在水面上漂一阵子。|Gas bubbles can leave many holes as frothy lava cools quickly into pumice. Some pieces float on water for a while.'
 ],
 spots:[
 [82,32,'火山云|Volcanic cloud','火山会放出水蒸气等气体。有时，火山上方的云里还有细小的火山灰。|Volcanoes release gases including water vapor. A plume may carry fine ash too.'],
 [78,46,'地球模型|Earth model','地球最外面薄薄的一层叫地壳。我们就生活在地壳上。|We live on the thin outer shell, the crust.'],
 [72,72,'岩浆里的气泡|Gas bubbles','岩浆里有气体。岩浆往上升，周围的压力变小，气泡就能越变越大。|Magma contains gas. As it rises, pressure drops and bubbles can grow.'],
 [51,46,'浮石|Pumice','有些浮石的小孔里藏着空气，所以能在水面上漂一阵子。|Trapped air in the holes can help this rock float.']
 ],
 pages:[
 page(0,'隔着大海，紫色的火山吐出一团粉红色的云。观测站的喇叭里传来一阵低低的呼噜声。山底下睡着一条龙吗？|Across the sea a purple volcano puffed out a pink cloud. A rumble came over the observatory speaker. Was a dragon snoring under the mountain?'),
 fork(0,'溪溪和皮卡待在远离火山的观测站里。桌上有两件工具，先用哪一件来找线索呢？|“We’re safe here.” Riley stayed far away at the observatory. Which tool should she try first?','🔭 用望远镜看|Telescope','🎧 戴上耳机听|Headphones'),
 result(0,'山顶的云散了一团，又冒出一团。“一团，两团……这条龙是在吹泡泡吗？”皮卡仰着头问。|One puff faded. Another rose. “One, two… Is the dragon blowing bubbles?” wondered Pika.','耳机里传来一阵咕噜声。皮卡摘下耳机。咕噜！这回是他的肚子在响。“哎呀，我肚子里也有一条龙！”|A low gurgle filled the headphones. Pika held them to his belly. “Listen! A little dragon lives in here too.”'),
 game(1,'咱们把地球模型从外往里拼起来吧。先拼褐色的地壳，再拼橙色的地幔，最后拼黄色的地核。|Build the model from outside in. Brown crust, orange mantle, yellow core.',['🟡','🟤','🟠'],[1,2,0],'地壳薄薄的，地幔却厚得很！地幔里大部分是固体岩石。|What a thick mantle! Most of it is solid rock.','先点褐色，再点橙色，最后点黄色。|Brown, orange, then yellow.'),
 page(1,'地下有些地方热得能让岩石熔化。熔化的岩石在地下时叫岩浆。“咦，岩浆里还有泡泡！”皮卡凑近了模型。|“In some places it gets hot enough to melt rock.” Riley pointed at the model. Melted rock underground is magma. Pika wanted to see the bubbles.'),
 fork(1,'溪溪和皮卡闭上眼睛，想象自己坐着泡泡船，飞进了火山模型里。先去哪儿呢？|They imagined a bubble ship inside the model. Chase a bubble or listen beside the crystals?','🫧 追着气泡走|Chase bubbles','💎 去水晶旁边|Find crystals'),
 result(2,'一颗小气泡跟着岩浆往上走，越变越大。噗！又冒出一串气泡。皮卡的两只耳朵也跟着竖了起来。|A gas bubble rose with the magma and grew. Pop! It pushed the magma upward. Pika’s ears went up too.','到了紫水晶旁边，呼噜声更清楚了。咕噜，咕噜，岩浆里冒出一串气泡。“原来是泡泡在开音乐会！”|By the crystal wall the sound was clearer. Bubbles rose in the magma. “A bubble concert!” said Riley.'),
 game(2,'这里用火苗代表滚烫的岩浆。岩浆从火山口冒出来，冷却后变成岩石。按顺序点一点这三幅图吧！|Follow the melted rock. Tap hot magma, the volcano where it comes out, then the cool rock.',['🌋','🪨','🔥'],[2,0,1],'岩浆冒出地面，就叫熔岩。熔岩冷却后，会变成岩石。|At the surface magma is called lava. It cools into rock.','先点火苗，再点火山，最后点石头。|Flame, volcano, rock.'),
 page(2,'溪溪睁开眼睛，自己还在观测站里。谜底揭开啦！原来，岩浆和气体在地下流动，也能让火山发出呼噜声。|No snoring dragon. Moving magma and gas can make a volcano rumble. The bubble ship brought them back to the observatory.'),
 fork(3,'桌上有块凉凉的浮石，上面全是小孔。皮卡凑过去闻了闻。“好像面包呀！”怎么研究这块石头呢？|A cool rock full of holes sat on the desk. “Bread?” Pika sniffed. How shall we investigate?','💧 放进水里试试|Float it','🔍 用放大镜看小孔|Look at holes'),
 result(3,'溪溪把浮石放进水盆里。咦，它浮起来了！原来，小孔里藏着空气。皮卡用爪子轻轻一推，石头小船开走啦！|Riley put this piece of pumice in a bowl. It floated! Air hid in its holes. Pika nudged the tiny stone boat away.','放大镜下，小孔有大有小。熔岩很快冷却，里面的气泡就留下了这些小洞。皮卡数着数着，打了个大哈欠。|Some holes were big. Some were tiny. When lava cooled quickly, gas bubbles left little rooms behind. Pika yawned as he counted.'),
 end(3,'回到家，溪溪画了一艘浮石小船。那天夜里，她梦见小船载着一条打哈欠的云朵龙，慢慢驶进了晚霞里。|At home Riley drew a pumice boat. In her dream, it carried a sleepy cloud dragon home to the sunset.','皮卡枕着面包形的小枕头睡着了。呼噜噜，呼噜噜……“原来我家也有一座小火山。”溪溪笑了。|Pika fell asleep on a bread-shaped pillow. Rumble, rumble! “We have a tiny volcano at home,” Riley whispered.')
 ]
}
];
})();

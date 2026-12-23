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
 talk:'要是只有脚印，没有看见恐龙，怎么知道它往哪儿走了？|If all we had were tracks, how could we tell which way the dinosaur went?',
 facts:[
 '恐龙蛋|Dinosaur eggs|恐龙会下蛋。小恐龙在蛋里长大，准备好了就从里面顶开蛋壳。|Dinosaurs laid eggs. A baby grew inside its egg and broke out when it was ready.',
 '脚印化石|Fossil tracks|泥地上的脚印被细沙盖住。过了很久很久，泥沙可能变成岩石，留下脚印化石。|Sand can cover a muddy footprint. Over a very long time the layers may harden into rock, preserving the track.',
 '恐龙和鸟|Dinosaurs and birds|大约六千六百万年前，一颗小行星撞上地球。天空变暗，许多动物和植物消失了。有一支恐龙活了下来，就是鸟类。|About 66 million years ago an asteroid hit Earth. Skies darkened and many kinds of life died out. One group of dinosaurs survived. They were birds.'
 ],
 spots:[
 [70,72,'蛋壳|Shell','蓝点点，白底子。蛋壳是从里面顶开的！|Blue spots on white. Something pushed the shell open from inside!'],
 [50,74,'小脚印|Tracks','把手指张开，学小恐龙在空中走三步吧。|Spread your fingers. Walk three little dino steps in the air.'],
 [65,48,'岩石|Rock','一块石头能留住很久以前的一步。用手在软泥上也能按出印子。|A rock can keep a step from long ago. Your hand can leave a print in soft clay too.'],
 [68,43,'小恐龙|Hatchling','嘘，壳壳在打嗝。它才刚从蛋里钻出来呢！|Hiccup! Pip has only just hatched.'],
 [68,53,'恐龙妈妈|Mama','好长的脖子！有些长颈恐龙能吃到树上很高的叶子。|What a neck! Some long-necked dinosaurs could reach leaves high in trees.'],
 [76,75,'大叶子|Big leaf','叶子在水上漂，能带我们找到水流的方向。|Watch the leaf float. Which way is the stream flowing?'],
 [48,80,'拓印|Rubbing','摸摸纸下面，凸起的地方最容易涂上颜色。|The raised bits under the paper pick up the most color.'],
 [53,40,'Pika 的歌|Pika’s song','汪，呜——！你能用自己的声音，也唱一句恐龙的晚安歌吗？|Woof, ooo! Can you sing your own dinosaur lullaby?'],
 [57,48,'卷尾巴|Curly tail','一条会摇的小旗子！学学 Pika，走三步，再等一等。|A little waving flag! Walk three steps like Pika, then wait.']
 ],
 pages:[
 page(0,'咔啦！溪溪翻开恐龙绘本，和 Pika 掉进了书里。窝里的大花蛋不见了，只剩半片壳！|Crack! Riley opened her dinosaur book. In tumbled Riley and Pika! The big spotted egg was gone. Only a piece of shell was left.'),
 fork(0,'“我没吃！”Pika 把嘴巴闭得紧紧的。窝边有小脚印，草丛里有沙沙声。先查哪边？|“I didn’t eat it!” Pika clamped his mouth shut. Tiny tracks by the nest. A rustle in the ferns. Which clue first?','🐾 看脚印|Follow tracks','🌿 听草丛|Listen in'),
 result([1,5],'溪溪把手放在脚印旁。“比我的手还小！”小脚印一路往小溪走，旁边还有一道拖痕。|Riley held her hand beside a print. “Smaller than my hand!” The tracks led to the stream beside a long squiggly line.','Pika 竖起耳朵。沙沙，咕噜，扑通！一片大叶子滚进小溪，露出一排小脚印。|Pika pricked up his ears. Rustle, roll, splash! A big leaf tumbled into the stream and uncovered a row of tracks.'),
 game(1,'Pika 也踩了几脚，真淘气！找出两枚有三根脚趾的脚印吧。|Pika added his own tracks. What a mix-up! Find the two prints with three toes.',['paw','track','leaf','track'],[1,3],'一、二！脚趾尖指着石洞。|One, two! The toes point to a cave.','数数脚趾尖，找三个尖尖的。|Count the tips. Look for three points.'),
 page(2,'石壁上也有脚印！溪溪拿出放大镜。很久以前的泥脚印，被沙子盖住，慢慢变成了化石。|Another footprint, right in the wall! Riley looked closely. Sand had covered an old muddy print. In time it became a fossil.'),
 fork(2,'“石头里的脚印会走出来吗？”Pika 往后缩了缩。要怎么弄清楚呢？|“Could a footprint walk out of a rock?” Pika shuffled back. How can we find out?','🔍 比一比|Compare','🎨 拓个印|Make a rubbing'),
 result([2,6],'溪溪比了比。泥脚印湿湿的，石头脚印又硬又干。“这是很久以前的客人！”Pika 松了口气。|One print was damp. The other was hard and dry. “This visitor came long ago!” Pika breathed out.','溪溪把纸贴在石头上，用蜡笔轻轻擦。大脚印跑到纸上啦！石头上的那个还在原地。|Riley laid paper on the rock and rubbed it with a crayon. A print appeared on the paper! The old one stayed put.'),
 game(2,'我们也做一枚脚印化石吧。先踩软泥，再盖上沙，最后等它变成石头。|Let’s make a fossil track. Step in mud, cover it with sand, then give it time to turn to rock.',['🪨','track','🏖️'],[1,2,0],'要等很久很久，比一百次生日还要久！|It takes a very long time. Much longer than a hundred birthdays!','先找脚印，再找沙，最后是石头。|Print first, then sand, then rock.'),
 page(3,'“啾！”一顶蛋壳帽从叶子后面冒出来。蛋没有丢，宝宝孵出来啦！溪溪给它起名叫壳壳。|“Peep!” An eggshell hat popped out of the ferns. The egg had hatched! Riley named the baby Pip.'),
 fork(3,'壳壳想妈妈了。Pika 趴下来，让小家伙靠着他。我们怎么帮它回窝？|Pip missed Mama. Pika lay down so Pip could lean on him. How shall we get Pip home?','🎵 唱歌呼唤|Sing for Mama','🐕 带路回家|Lead Pip home'),
 result([7,8],'“呜——啾啾！”溪溪唱一句，壳壳跟一句。山谷那头响起一声温柔的“呜——”。妈妈来接小歌手了！|“Ooo, peep peep!” Riley sang and Pip echoed. A soft “Ooo” floated across the valley. Mama had come for her little singer!','Pika 翘起卷尾巴当小旗，走三步，等一等。壳壳跟着小旗回到窝，扑进妈妈怀里。|Pika held his curly tail up like a flag. Three steps, then wait. Pip followed the flag all the way into Mama’s arms.'),
 end(4,'合上书，窗外的小鸟也唱起了那支歌。很多恐龙早已灭绝，鸟儿这一支却活到了今天。晚安，小歌手。|The book closed. A bird sang their song outside. Many kinds of dinosaurs died out long ago, but birds are still here. Good night, little singer.','回到家，一只小鸟跟着 Pika 走了三步。许多恐龙早已灭绝，鸟儿这一支还在呢。“又来一个小跟班！”Pika 笑着睡着了。|Back home a bird took three steps after Pika. Many kinds of dinosaurs died out, but birds survived. “Another follower!” Pika fell asleep smiling.')
 ]
},
{
 id:'sea',title:'深海里的发光怪兽|The Glowing Sea Monster',place:'深海湾|Glow Bay',gift:'星光鱿鱼|Starlight Squid',
 memory:'那只鱿鱼还会用光说晚安呢！|Our squid friend said good night in lights!',
 talk:'如果不能说话，你会怎样用小手电打招呼？一起试试吧。|How would you say hello with a light instead of words? Try it together.',
 facts:[
 '深海|The deep sea|海水会吸收阳光。到了很深的地方，白天也像黑夜一样。深处的水压也很大。|Water absorbs sunlight. Far down, even daytime is dark. The pressure is very high too.',
 '生物发光|Bioluminescence|有些动物能让体内的物质发生反应，自己发出光来。有些还请发光细菌帮忙。|Some animals make light through a chemical reaction. Some have glowing bacteria that help them.',
 '鱿鱼|Squid|鱿鱼有八条腕和两条长长的触腕。它能把水喷出去，让自己朝反方向游。|A squid has eight arms and two long tentacles. It can squirt out water to zoom the other way.'
 ],
 spots:[
 [52,24,'潜水艇|Submarine','结实的船壳挡住外面海水的挤压。|The strong hull holds back the squeeze of the water.'],
 [76,30,'光点|Lights','有些浮游生物被水一搅动，就会亮起来。|Some plankton light up when the water moves.'],
 [74,23,'发光点|Light organs','有些鱿鱼肚皮上的光，能让下面的鱼看不清它的影子。|Light on a squid’s belly can hide its shadow from fish below.'],
 [63,62,'水母|Jellyfish','水母没有骨头，身体里大部分都是水。|Jellyfish have no bones. They’re mostly water.']
 ],
 pages:[
 page(0,'小黄潜水艇收到一封奇怪的信。信上没有字，只有水里一闪一闪的蓝点。是谁发来的？|The little yellow sub got a strange letter. No words, just blinking blue dots in the water. Who sent it?'),
 fork(0,'鱼群突然散开了。下面好黑呀！Pika 把爪子搭在溪溪手上。“船长，怎么走？”|The fish scattered. It was so dark below! Pika put his paw on Riley’s hand. “Which way, Captain?”','🐟 跟着鱼群|Follow fish','🔦 照照海底|Use a light'),
 result(1,'小鱼往下游，银色的鳞片越来越暗。原来，阳光穿过厚厚的海水，能到这里的只剩一点点。|The fish swam down. Their silvery scales faded. So little sunlight made it through all that water.','灯光照出粉色的珊瑚。溪溪关灯一看，珊瑚不见了。海水挡住了上面的阳光，可蓝点还亮着！|The lamp lit up pink coral. Riley switched it off. The water had blocked the sunlight. The coral vanished, but the blue dots stayed!'),
 game(1,'蓝点在发信号。帮溪溪回个信，点一下蓝色，两下黄色，再点一下蓝色。|A signal! Help Riley reply. Tap blue once, yellow twice, then blue once.',['🔵','🟡'],[0,1,1,0],'收到了！岩石后面有一双金色的小眼睛。|Message received! Two golden eyes peek out from the rocks.','蓝，黄，黄，蓝。慢慢来。|Blue, yellow, yellow, blue. Take your time.'),
 page(1,'一条发光的长胳膊伸出来。接着是第二条、第三条……“怪兽！”Pika 小声说，悄悄把饼干藏好。|A glowing arm reached out. Then another, and another. “A monster!” whispered Pika, hiding his biscuit.'),
 fork(1,'那双眼睛也在发抖。咦，它会不会也怕我们？|Those two little eyes were trembling too. Could it be scared of us?','👋 挥挥手|Wave hello','💡 调暗灯|Dim the lamp'),
 result(2,'溪溪轻轻挥手，一排小腕也跟着摇起来。是一只紫鱿鱼！它叫闪闪，刚才在跟着大家学打招呼。|Riley waved. A row of arms waved back. A purple squid! Twinkle was practicing how to say hello.','灯暗了，船窗变成一面镜子。小鱿鱼看见自己的倒影，笑了。原来它一直在躲自己的影子！|The dim window turned into a mirror. A little squid saw its reflection and giggled. It had been hiding from itself!'),
 game(2,'闪闪的身体会自己发光。这叫生物发光。帮它找出两只也能自己发光的小伙伴。|Twinkle makes its own light. That’s bioluminescence. Find two squid friends that can glow like Twinkle.',['🦑','🪨','🦀','🦑'],[0,3],'两盏小灯都亮了！远处也有光在回答。|Two little lights! More lights answer from far away.','找找和闪闪一样的鱿鱼。|Look for the squid just like Twinkle.'),
 page(2,'闪闪找不到家人了。它吸进一口水，往外一喷，嗖地倒着游了出去。Pika 赶紧给船掉头。|Twinkle had lost its family. It took in water, squirted it out and shot backward. Pika hurried to turn the sub around.'),
 fork(2,'一边是水母小路，一边是安静的海沟。去哪里找闪闪的家人？|Jellyfish lit one path. A quiet trench lay the other way. Where shall we look?','🪼 水母小路|Jellyfish trail','🫧 安静海沟|Quiet trench'),
 result(3,'水母一上一下，像一把把小伞。最远的那把“小伞”展开十条长短不一的腕。闪闪的妈妈来啦！|Jellies bobbed like tiny umbrellas. The last umbrella spread out ten arms and tentacles. Twinkle’s mama!','海沟里一片漆黑。溪溪等了又等。蓝，黄，黄，蓝！好多小鱿鱼排成一串，把闪闪围在中间。|It was dark in the trench. Riley waited. Blue, yellow, yellow, blue! Little squid gathered all around Twinkle.'),
 end(3,'大家撑起水母小伞似的舞裙，跳了一支晚安舞。回到海面，Pika 也在梦里摇起小脚。|The family danced a good-night dance like floating umbrellas. Back at the surface, Pika’s paws danced in his sleep.','回家的路上，窗外亮起一颗又一颗蓝星星。“这是闪闪寄来的晚安信。”溪溪说。|One blue star after another lit their way home. “A good-night letter from Twinkle,” said Riley.')
 ]
},
{
 id:'body',title:'掉进人体里的小探险家|A Tiny Trip Inside',place:'身体岛|Body Island',gift:'扑通小心心|Little Heart',
 memory:'还记得那辆送氧气的小红车吗？|Remember the red oxygen delivery crew?',
 talk:'把手轻轻放在胸口。坐着听一会儿，原地走一走再听，有什么不同？|Feel your heartbeat while sitting. March a little and feel it again. What changed?',
 facts:[
 '消化|Digestion|牙齿把食物嚼小，胃把它搅拌。消化液帮忙分解食物，小肠吸收许多营养。|Teeth chew food and the stomach churns it. Digestive juices break it down. The small intestine absorbs many nutrients.',
 '红细胞|Red blood cells|血液里的红细胞像小小的送货员。它们在肺里接到氧气，把氧气送到身体各处。|Red blood cells are little couriers. They pick up oxygen in the lungs and take it around your body.',
 '心脏和肺|Heart and lungs|心脏是一个肌肉做的泵。它推动血液去肺里，再把带回氧气的血液送到全身。|The heart is a muscular pump. It sends blood to the lungs, then pumps the returning oxygen-rich blood around the body.'
 ],
 spots:[
 [64,74,'苹果|Apple','咔嚓咔嚓，消化从嘴巴里就开始了！牙齿和口水都来帮忙。|Crunch, crunch. Digestion starts in your mouth with teeth and saliva.'],
 [68,55,'小肠绒毛|Villi','这些小突起像一根根小手指，让小肠有更多地方吸收营养。|These finger-like bumps give the small intestine more space to absorb nutrients.'],
 [68,28,'红细胞|Red cell','红细胞中间薄，边上厚，像一块没有洞的小圆饼。|A red blood cell is thinner in the middle, like a tiny dimpled pancake.'],
 [67,49,'心脏|Heart','睡着的时候，心脏也会不停地工作。|Even while you sleep, your heart keeps working.']
 ],
 pages:[
 page(0,'“咕噜——谁在打雷？”Pika 摸摸肚子。人体立体书蹦出一艘泡泡船，带他们跟着一口苹果滑了下去。|“Was that thunder?” Pika felt his tummy. A bubble ship popped out of a body book. Down they slid after a bite of apple.'),
 fork(0,'胃像个会揉面的大口袋。苹果转呀转，变成了小碎块。要跟着哪一个？|The stomach squeezed like a bag kneading dough. Round went the apple, breaking into bits. What shall we follow?','🍎 苹果块|Apple bits','🫧 小泡泡|Bubbles'),
 result(0,'苹果块被揉来揉去，和消化液拌成了糊糊。“啊，我的点心变成汤了！”Pika 直叹气。|The apple mixed with digestive juices until it was mush. “My snack turned into soup!” sighed Pika.','泡泡拍着胃壁，咕噜噜。原来是气体和液体在动！Pika 也学了一声，逗得溪溪直笑。|Bubbles bumped along. Gurgle! Gas and liquid made that noise. Pika tried a gurgle of his own. Riley giggled.'),
 game(0,'跟着苹果旅行吧。先用牙齿嚼，再到胃里搅一搅，最后进弯弯的小肠。|Trace the apple’s trip. Chew with teeth, mix in the stomach, then enter the winding small intestine.',['🌀','🦷','🥣'],[1,2,0],'前面有好多小手指在招手！|Look! A forest of tiny fingers is waving.','先点牙齿，再点碗，最后点卷卷。|Tap the tooth, bowl, then swirl.'),
 page(1,'“小手指”是小肠里的绒毛。苹果变成了很小很小的营养，一些营养穿过肠壁，搭上血液的小船。|The fingers were tiny bumps called villi. Some nutrients from the apple slipped through the wall of the small intestine and into the blood.'),
 fork(1,'一粒金色小点钻过去了。旁边还有咚咚的鼓声。我们去追谁？|A golden speck slipped through. A drum thumped nearby. Which shall we chase?','✨ 追小金点|Follow the speck','🥁 听鼓声|Find the drum'),
 result(2,'小金点是糖的一种，它搭着血液往前漂。旁边一辆辆小红车正给身体送氧气。|The golden speck was a tiny bit of sugar. It floated in the blood beside little red couriers carrying oxygen.','咚咚！每响一下，血液就被往前推。是心脏这台小泵在打鼓。小红车也跟着向前跑。|Thump! Each beat pushed blood along. The drum was the heart, a little pump. Red couriers rode the flow.'),
 game(2,'小红车叫红细胞。帮两辆车找到氧气吧，点一下红车，再点一个蓝泡泡，来两次。|The couriers are red blood cells. Tap red, then a blue oxygen bubble. Do it twice.',['🔵','🔴'],[1,0,1,0],'装好啦！氧气来自我们吸进肺里的空气。|All loaded! Oxygen comes from air we breathe into our lungs.','红、蓝，红、蓝。|Red, blue, red, blue.'),
 page(2,'血液流过心脏，又流向全身。“我也想帮忙送一次！”Pika 把爪子举得高高的。|Blood passed through the heart and out to the body. “Can I help with a delivery?” Pika held his paw high.'),
 fork(2,'两张小订单同时到了。脚趾要跳舞，脑袋要想故事。先陪谁送一程？|Two orders came in. Toes wanted to dance. A brain wanted to dream up a story. Which delivery first?','🦶 去脚趾|To the toes','🧠 去大脑|To the brain'),
 result(3,'氧气送到脚边的肌肉啦。溪溪的十根脚趾一齐动起来，啪嗒！泡泡船跳出了立体书。|Oxygen reached the foot muscles. All ten toes wiggled. Pop! Their ship hopped out of the book.','氧气送到大脑啦。溪溪想出一个长着翅膀的心形小邮差，扑扇扑扇，把他们送回了书桌。|Oxygen reached the brain. Riley imagined a heart-shaped mail carrier with wings. It fluttered them back to their desk.'),
 end(3,'溪溪把脚伸进小被窝。Pika 也把爪子塞进去。两双小脚休息了，心脏还在轻轻打着鼓。|Riley tucked in her toes. Pika tucked in his paws. Their feet rested while their hearts kept a gentle beat.','溪溪把小邮差画在书签上。夜里，它在梦中送来一张小纸条，上面画着一颗爱心。|Riley drew the mail carrier on a bookmark. In her dream it delivered a tiny note with a heart on it.')
 ]
},
{
 id:'moon',title:'月球背面的神秘脚印|Moon Tracks',place:'月亮湾|Moon Bay',gift:'月球小车|Moon Rover',
 memory:'月球小车又印了几个小爪印呢？|How many paw prints has our rover made?',
 talk:'用一个球当月球，手电筒当太阳。转动小球，背面什么时候会亮起来？|Use a ball for the Moon and a flashlight for the Sun. When does the far side get light?',
 facts:[
 '月球背面|The far side|月球一边绕着地球转，一边自己转。两件事花的时间一样长，所以从地球上总是看到差不多同一面。背面也能晒到太阳。|The Moon turns once as it travels once around Earth. We see nearly the same side all the time. The far side gets sunlight too.',
 '引力|Gravity|月球表面的引力大约是地球表面的六分之一。同样用力起跳，在月球上能跳得更高，落下也更慢。|Gravity at the Moon’s surface is about one sixth as strong as on Earth. The same push can send you higher and you come down more slowly.',
 '太阳系|Solar system|地球是绕着太阳转的八颗行星之一。月球是地球的天然卫星。我们看见的月光是反射来的阳光。|Earth is one of eight planets orbiting the Sun. The Moon is Earth’s natural satellite. Moonlight is reflected sunlight.'
 ],
 spots:[
 [67,75,'月尘|Moon dust','月球上没有风雨来冲掉脚印，它们能留很久。|Without wind or rain to wash them away, tracks last a long time.'],
 [50,68,'太空靴|Boots','月球表面也有引力，所以跳起来还会落回去。|The Moon has gravity too. Jump up and you still come down.'],
 [83,32,'太阳能板|Solar panel','小车的太阳能板能把阳光变成电。|The rover’s solar panel turns sunlight into electricity.'],
 [83,30,'地球|Earth','飞过月球边缘，蓝色的地球又能看见啦。|Beyond the Moon’s edge, blue Earth comes into view again.']
 ],
 pages:[
 page(0,'月球背面，着陆舱轻轻落地。舱门一开，一串小爪印通向远方。“我才刚下船呀！”Pika 说。|Their lander settled on the far side of the Moon. Paw prints led away from the door. “But I just got here!” said Pika.'),
 fork(0,'脚印旁边有一道细线。溪溪弯下腰，Pika 却想跳高看看。听谁的？|A fine line ran beside the prints. Riley bent low. Pika wanted a higher view. What should they do?','🔎 低头找|Look closely','🐇 跳高看|Bounce up'),
 result(1,'每一枚印子都一模一样，连缺了一角的小圆点都一样。“有只脚长得像印章！”溪溪说。|Every print had the very same nick in one toe. “Someone has a foot like a stamp!” said Riley.','Pika 轻轻一蹦，飘得好高，慢悠悠才落下。“我看见啦，脚印拐到了大石头后面！”|Pika bounced high and drifted down slowly. “I saw the trail turn behind that big rock!”'),
 game(1,'月球的引力比地球小。帮 Pika 跳两次吧。点小靴子起跳，点月亮落地。|The Moon pulls less strongly than Earth. Help Pika bounce twice. Tap the boot to jump and the Moon to land.',['🌙','🥾'],[1,0,1,0],'一跳一落，还是会落地。月球也在拉着我们！|Up and down. We still land. The Moon pulls us too!','靴子、月亮，再来一次。|Boot, Moon, then repeat.'),
 page(1,'“月球背面为什么这么亮？”溪溪问。背面只是从地球上看不到的那一面，它也有白天和黑夜。|“Why is it so bright here?” The far side faces away from Earth. It still has daytime and nighttime.'),
 fork(1,'石头后面闪过一道金光。要从哪边绕过去？|Gold flashed behind a boulder. Which way around?','☀️ 走亮处|Sunny path','🌑 绕背阴|Shady path'),
 result(2,'阳光照着一块小板子。一辆黄色小车眨眨眼。“我的太阳能板歪啦，差一点就没电了。”|Sunlight caught a panel. A yellow rover blinked. “My solar panel slipped. I nearly ran out of power!”','影子里有六个轮子在慢慢转。溪溪跟过去，发现一辆被石头挡住阳光的小车，正费力找太阳。|Six wheels turned slowly in the shade. A little rover was trying to reach the sunshine beyond the rock.'),
 game(2,'小车该补充能量了。先找到太阳，再点蓝色板子，最后点电池。|Let’s power the rover. Find the Sun, its blue panel and then the battery.',['🔋','☀️','🟦'],[1,2,0],'滴！太阳能板把阳光变成了电。|Beep! The panel turned sunlight into electricity.','先点太阳，再点蓝色方块，最后点电池。|Sun, blue square, battery.'),
 page(2,'轮子转了一圈，又一个爪印！原来轮胎上刻着小狗爪。“你也想当柴犬？”Pika 挺起胸膛。|The wheel turned. Another paw print! A paw was stamped on the tire. “Want to be a Shiba too?” Pika puffed out his chest.'),
 fork(2,'小车想送给地球一个图案。让它在月尘里画什么？|The rover wanted to send Earth a picture. What should it draw in the dust?','❤️ 一颗心|A heart','🌼 一朵花|A flower'),
 result(3,'小车绕了两个弯，爪印连成一颗大爱心。火箭飞过月球边缘，蓝色的地球露出了脸。|Two big curves made a heart of paw prints. The rocket rose over the Moon’s edge. Blue Earth came into view.','小车绕了五个小圈，画出和溪溪帽子上一样的花。火箭升起来，月亮花越来越小。|Five loops drew a daisy like the one on Riley’s hat. As the rocket rose, the moon flower grew smaller and smaller.'),
 end(3,'月球绕地球，地球绕太阳。回到家，溪溪把爱心照片贴到床头，抱着 Pika 说晚安。|The Moon goes around Earth. Earth goes around the Sun. At home Riley put the heart photo by her bed and hugged Pika good night.','地球带着月球一起绕太阳旅行。溪溪在梦里开了一家花店，只卖一种花，月亮花。|Earth takes the Moon along on its trip around the Sun. In her dream Riley opened a shop selling only moon flowers.')
 ]
},
{
 id:'forest',title:'森林里看不见的朋友|The Invisible Friend',place:'蘑菇林|Mushroom Wood',gift:'蘑菇花园|Mushroom Garden',
 memory:'猜猜那片会走路的叶子到哪儿了？|Where did that walking leaf end up?',
 talk:'如果你变得跟蚂蚁一样小，一片叶子能做成什么？|If you were as tiny as an ant, what could you make from a leaf?',
 facts:[
 '昆虫|Insects|蚂蚁是昆虫。成年昆虫有六条腿，身体分成头、胸、腹三部分。蜘蛛有八条腿，属于另一类。|Ants are insects. Adult insects have six legs and three main body parts. Spiders have eight legs and belong to a different group.',
 '真菌|Fungi|蘑菇是真菌长出来的一部分。许多真菌还有很细的菌丝，藏在土里或木头里。野蘑菇只看不吃。|A mushroom is part of a fungus. Many fungi grow fine threads in soil or wood. Look at wild mushrooms and leave them there.',
 '好邻居|Living together|切叶蚁把叶片带回巢里，用来种真菌。真菌为蚂蚁提供食物。森林里还有许多生物会互相帮助。|Leafcutter ants use leaves to grow a fungus for food. Many living things in a forest depend on one another.'
 ],
 spots:[
 [72,55,'会走的叶子|Walking leaf','叶子下面露出小细腿。你能用手指学它走路吗？|Tiny legs peek out below. Can you walk your fingers like that?'],
 [70,74,'切叶蚁|Leafcutter','蚂蚁用触角闻气味，沿着同伴留下的气味小路走。|Ants smell with their antennae and follow scent trails left by other ants.'],
 [68,50,'菌丝|Fungal threads','这些细细白白的丝是真菌的一部分，能帮它吸收营养。|The white threads are part of the fungus. They take in nutrients.'],
 [68,57,'萤火虫|Fireflies','萤火虫也是昆虫。它们用一闪一闪的光来传递消息。|Fireflies are insects too. They send signals with flashes of light.']
 ],
 pages:[
 page(0,'太阳快下山了，森林里一丝风也没有。一片金叶子却抬起一只脚，踮着脚尖走了！|The sun was setting. Not a breath of wind stirred the forest. But a golden leaf lifted a foot and tiptoed away!'),
 fork(0,'“隐形怪兽？”Pika 想叫，又怕把叶子吓跑。我们怎么找出是谁？|“An invisible monster?” Pika held back a bark. How shall we find out?','🔍 看叶子下|Peek underneath','🍂 悄悄跟上|Follow quietly'),
 result(1,'放大镜下面，六条细腿走得飞快。原来是一只小蚂蚁，扛着比自己还大的叶子。|Six thin legs hurried under the magnifying glass. An ant was carrying a leaf bigger than itself.','叶子拐上树枝，前面还有好多片！Pika 趴下来才看清，下面是一队忙碌的蚂蚁。|The leaf turned onto a branch. A whole parade of leaves! Pika lay flat and spotted the busy ants underneath.'),
 game(1,'蚂蚁有六条腿，是昆虫。帮它找两位也有六条腿的昆虫朋友。|An ant has six legs. It’s an insect. Find two more insects with six legs.',['🐞','🐌','🦋','🕷️'],[0,2],'瓢虫和蝴蝶都有六条腿。蜘蛛有八条！|Ladybugs and butterflies have six legs. A spider has eight!','先找红色的瓢虫，再找有大翅膀的蝴蝶。|Try the red ladybug, then the butterfly with big wings.'),
 page(1,'“这么多叶子，今晚吃沙拉？”Pika 眼睛亮了。小蚂蚁摆摆触角。“是给看不见的朋友种饭呢。”|“Is that salad for dinner?” Pika perked up. An ant waved her antennae. “We’re growing dinner with an invisible friend.”'),
 fork(1,'蚂蚁钻进树根下。溪溪拿出能变小的探险镜。先去看哪里？|The ants slipped under a root. Riley took out her magical shrinking lens. Where should they look?','🌱 看菜园|The garden','🏠 看储藏室|The pantry'),
 result(2,'菜园里没有胡萝卜，只有白绒绒的细丝。小蚂蚁把叶子剪碎，铺在细丝下面。|There were no carrots in this garden. Just fluffy white threads. The ants tucked bits of leaf beneath them.','储藏室里一片叶子也没有。溪溪跟着碎屑，找到一座长满白色细丝的地下花园。|Not one leaf was in the pantry. Riley followed the crumbs to an underground garden full of white threads.'),
 game(2,'帮切叶蚁种晚饭吧。先搬叶子，再剪碎，最后种出真菌。|Help the leafcutters grow dinner. Bring leaves, snip them up, then grow a fungus.',['🍄','🍃','✂️'],[1,2,0],'白色菌丝长开啦。小蚂蚁有饭吃了！|White threads spread. Dinner for the ants!','叶子、剪刀、蘑菇。|Leaf, scissors, mushroom.'),
 page(2,'“原来朋友是真菌！”溪溪说。蚂蚁照顾真菌，真菌给蚂蚁食物。细丝躲在叶子下面，难怪看不见。|“The friend is a fungus!” The ants care for it. It feeds the ants. No wonder it was hard to see under the leaves.'),
 fork(2,'外面天黑了。最后一只小蚂蚁扛着叶子，找不到路。谁能来帮帮它？|It was dark outside. The last ant had lost the path beneath her leaf. Who could help?','✨ 请萤火虫|Ask fireflies','🐜 找蚂蚁队|Find the ants'),
 result(3,'萤火虫一只接一只亮起。金色小路一直通到树根下。小蚂蚁跳着舞，把最后一片叶子送回了家。|One by one, fireflies lit a golden path to the roots. The little ant danced her last leaf home.','溪溪找到蚂蚁队。小伙伴们一路留下气味。小蚂蚁动动触角，顺着看不见的路回到了家。|Riley found the parade. The ants left a trail of scent. Wiggling her antennae, the little ant followed the invisible path home.'),
 end(3,'小树屋的窗灯亮了。溪溪朝萤火虫眨眨眼，窗外也闪了一下。晚安，森林的小灯。|A treehouse window glowed. Riley winked at the fireflies. A light winked back. Good night, little forest lanterns.','Pika 闻闻空气。“我也认得一条看不见的路！”顺着晚饭的香味，他们回到小树屋，暖暖地睡着了。|Pika sniffed. “I know an invisible path too!” The smell of dinner led them back to the treehouse and a cozy sleep.')
 ]
},
{
 id:'volcano',title:'火山下面住着谁|Under the Volcano',place:'火山岛|Volcano Isle',gift:'泡泡浮石|Bubbly Pumice',
 memory:'Pika 还是觉得浮石长得像面包。|Pika still thinks pumice looks like bread.',
 talk:'找一找家里有小孔的东西。面包和海绵里的小孔像不像浮石？|Find something full of tiny holes at home. Does bread or a sponge remind you of pumice?',
 facts:[
 '地球内部|Inside Earth|地球外面是薄薄的地壳，往里是厚厚的地幔，再往里是地核。地幔大多是固体岩石，能非常缓慢地流动。|Earth has a thin crust, a thick mantle and a core. Most of the mantle is solid rock that can flow very slowly.',
 '岩浆和熔岩|Magma and lava|地下熔化的岩石叫岩浆。它流出地面就叫熔岩。熔岩冷却后会变成坚硬的岩石。|Melted rock underground is magma. At the surface it is called lava. Cooled lava becomes solid rock.',
 '浮石|Pumice|有的熔岩里有许多气泡。它很快冷却，留下好多小孔，形成浮石。有些浮石能在水上漂一阵。|Gas bubbles can leave many holes as frothy lava cools quickly into pumice. Some pieces float on water for a while.'
 ],
 spots:[
 [82,32,'火山云|Volcanic cloud','火山会放出水蒸气等气体。有时云里还有细小的火山灰。|Volcanoes release gases including water vapor. A plume may carry fine ash too.'],
 [78,46,'地球模型|Earth model','最外面那层薄薄的壳，就是我们生活的地方。|We live on the thin outer shell, the crust.'],
 [72,72,'岩浆泡泡|Gas bubbles','岩浆里有气体。岩浆往上走，压力变小，气泡就能变大。|Magma contains gas. As it rises, pressure drops and bubbles can grow.'],
 [51,46,'浮石|Pumice','有些小孔里困着空气，石头就有机会漂在水上。|Trapped air in the holes can help this rock float.']
 ],
 pages:[
 page(0,'隔着大海，紫色火山呼出一团粉云。“呼噜噜……”观测站的喇叭响了。山底下住着一只打呼噜的龙吗？|Across the sea a purple volcano puffed out a pink cloud. A rumble came over the observatory speaker. Was a dragon snoring under the mountain?'),
 fork(0,'“在这里看最安全。”溪溪留在远远的观测站，拿出两件工具。先用哪个？|“We’re safe here.” Riley stayed far away at the observatory. Which tool should she try first?','🔭 望远镜|Telescope','🎧 戴耳机|Headphones'),
 result(0,'山顶一团云散开，又冒出一团。Pika 数了数，“一、二……这条龙是不是在吹泡泡？”|One puff faded. Another rose. “One, two… Is the dragon blowing bubbles?” wondered Pika.','耳机里传来低低的咕噜声。Pika 把耳机贴在肚子上。“听！我这里也住了一条小龙。”|A low gurgle filled the headphones. Pika held them to his belly. “Listen! A little dragon lives in here too.”'),
 game(1,'把地球模型从外往里拼好吧。先是薄薄的褐色地壳，再是橙色地幔，最后是黄色地核。|Build the model from outside in. Brown crust, orange mantle, yellow core.',['🟡','🟤','🟠'],[1,2,0],'地幔好厚！它大部分是固体岩石。|What a thick mantle! Most of it is solid rock.','先褐色，再橙色，最后黄色。|Brown, orange, then yellow.'),
 page(1,'“有些地方热得能让岩石熔化。”溪溪指着模型。地下熔化的岩石叫岩浆。Pika 想看看那些泡泡。|“In some places it gets hot enough to melt rock.” Riley pointed at the model. Melted rock underground is magma. Pika wanted to see the bubbles.'),
 fork(1,'两人坐进模型里的想象泡泡船。去追一颗泡泡，还是去紫水晶旁听听看？|They imagined a bubble ship inside the model. Chase a bubble or listen beside the crystals?','🫧 追泡泡|Chase bubbles','💎 看水晶|Find crystals'),
 result(2,'小气泡跟着岩浆往上走，越变越大。噗！它把上面的岩浆顶了起来。Pika 的耳朵也跟着竖起来。|A gas bubble rose with the magma and grew. Pop! It pushed the magma upward. Pika’s ears went up too.','水晶墙边，咕噜声更清楚了。溪溪听见一串气泡在岩浆里冒出来。“原来是泡泡音乐会！”|By the crystal wall the sound was clearer. Bubbles rose in the magma. “A bubble concert!” said Riley.'),
 game(2,'跟着岩浆走一趟。点山下的火红岩浆，再点火山口，最后找冷却的石头。|Follow the melted rock. Tap hot magma, the volcano where it comes out, then the cool rock.',['🌋','🪨','🔥'],[2,0,1],'岩浆来到地面就叫熔岩。冷却后，它变成了岩石。|At the surface magma is called lava. It cools into rock.','火苗、火山、石头。|Flame, volcano, rock.'),
 page(2,'没有打呼噜的龙。岩浆和气体在动，火山也会发出声音。泡泡船带着他们回到了观测站。|No snoring dragon. Moving magma and gas can make a volcano rumble. The bubble ship brought them back to the observatory.'),
 fork(3,'桌上有块凉凉的浮石，满是小孔。Pika 闻了闻，“像面包！”我们研究一下吧。|A cool rock full of holes sat on the desk. “Bread?” Pika sniffed. How shall we investigate?','💧 试试漂浮|Float it','🔍 看看小孔|Look at holes'),
 result(3,'溪溪把这块浮石放进水盆。它居然浮着！小孔里藏着空气。Pika 推了推，石头小船开走啦。|Riley put this piece of pumice in a bowl. It floated! Air hid in its holes. Pika nudged the tiny stone boat away.','放大镜里，小孔有大有小。熔岩很快冷下来，气泡留下了一个个小房间。Pika 数着数着打了个哈欠。|Some holes were big. Some were tiny. When lava cooled quickly, gas bubbles left little rooms behind. Pika yawned as he counted.'),
 end(3,'回家后，溪溪画了一艘浮石船。梦里，小船把一条困困的云朵龙送回了晚霞里。|At home Riley drew a pumice boat. In her dream, it carried a sleepy cloud dragon home to the sunset.','Pika 枕着像面包一样的小枕头睡着了。呼噜噜！溪溪笑了，“原来我家也有一座小火山。”|Pika fell asleep on a bread-shaped pillow. Rumble, rumble! “We have a tiny volcano at home,” Riley whispered.')
 ]
}
];
})();

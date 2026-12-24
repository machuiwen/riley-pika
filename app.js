'use strict';
const $=s=>document.querySelector(s), world=$('#world'), modal=$('#modal');
const storageKey='riley-pika-v1';
const defaults={lang:'zh',rate:.9,voice:true,sound:true,fx:true,motion:true,saves:{},finished:{},last:null,remember:null,extra:false,family:false};
let state={...defaults},storageOK=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{storageOK=false}
let book=null,run=null,gameStep=0,feedback='',timer,challenge,objectUrls=[],screen='map',speaking=false,noticeGiven=false;
const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{storageOK=false;toast(t('关掉页面后，这次的进度就不会保留了。|Progress lasts until this page closes.'))}};
const t=s=>(s||'').split('|')[state.lang==='en'?1:0]||s;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const dual=s=>state.lang==='bi'?esc(s.split('|')[0])+'<small>'+esc(s.split('|')[1])+'</small>':esc(t(s));
const iconPaths={
 play:'<path fill="currentColor" stroke-width="2.6" d="M7 4.5Q6 4 6 5.6v12.8q0 1.6 1 1l11.5-6.6q1.3-.8 0-1.6Z"/>',
 pause:'<path stroke-width="5" d="M8 5v14M16 5v14"/>',
 sound:'<path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8q4 4 0 8M19 4.5q7 7.5 0 15"/>',
 muted:'<path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3z"/><path d="m16 9 6 6m-6 0 6-6"/>',
 settings:'<path d="M9.4 3 10 1.8h4l.6 2.4 2.3 1.2 2.5-.6 2 3.4-1.8 2v3.6l1.8 2-2 3.4-2.5-.6-2.3 1.2-.6 2.4h-4l-.6-2.4-2.3-1.2-2.5.6-2-3.4 1.8-2v-3.6l-1.8-2 2-3.4 2.5.6 2.3-1.2z"/><circle cx="12" cy="12" r="3.4"/>',
 full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 map:'<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3Z" fill="#a1dfc1"/><path d="M8 3v15m8-12v15"/><path d="m4 12 3-2m4 0 2 2m4 1 2-2" stroke="#d67330"/>',
 replay:'<path d="M4 10a8.5 8.5 0 1 1 1.8 8M3 4v6h6"/>',
 previous:'<path d="M15 5l-7 7 7 7"/>',
 next:'<path d="m9 5 7 7-7 7" stroke-width="4"/>',
 check:'<path d="m4 12 5 5L20 6" stroke-width="3.5"/>',
 star:'<path fill="#ffce43" stroke="#fff4be" d="M12 1q1 8 10 10-9 1-10 12Q10 13 2 11 10 9 12 1Z"/>',
 book:'<path fill="#41bdad" stroke="#184e68" d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1z"/><path fill="#fff6ce" stroke="#184e68" stroke-width="1.4" d="M3 3q5-1 9 2 4-3 9-2v14q-5-1.5-9 1.5Q8 16 3 17Z"/><path d="M12 5v13"/><path d="M6 7h3m-3 3h2m7-3h3m-3 3h2" stroke="#d38c40" stroke-width="1.4"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
 paw:'<g fill="currentColor" stroke="none"><ellipse cx="4" cy="10" rx="2.3" ry="3.2"/><ellipse cx="9" cy="6" rx="2.3" ry="3.4"/><ellipse cx="15" cy="6" rx="2.3" ry="3.4"/><ellipse cx="20" cy="10" rx="2.3" ry="3.2"/><path d="M5 18q7-14 14 0c2 6-5 2-7 2s-9 4-7-2"/></g>',
 track:'<path fill="currentColor" stroke="none" d="M12 1C9 3 10 8 9 10Q3 4 1 5Q1 9 7 15C6 22 12 24 16 20Q18 19 17 15Q23 9 23 5Q20 4 15 10C14 8 15 3 12 1"/>',
 leaf:'<path fill="#86bc5d" stroke="#43864f" d="M3 18Q1 5 21 3Q20 23 3 18Z"/><path stroke="#43864f" d="m2 21 14-13"/>',
 chat:'<path d="M4 17C-4 5 17-3 21 9q3 11-12 10l-5 2z"/><path d="M8 11h.01M12 11h.01M16 11h.01" stroke-width="3"/>'
};
const icon=(name,cls='')=>'<svg class="ico '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconPaths[name]+'</svg>';
function button(action,content,label,cls='circle',attrs=''){
 return '<button type="button" class="'+cls+'" data-do="'+action+'" aria-label="'+esc(t(label))+'" title="'+esc(t(label))+'" '+attrs+'>'+content+'</button>'
}
const circle=(action,name,label,extra='')=>button(action,icon(name),label,'circle '+extra);
const pill=(action,content,label,cls='')=>button(action,content+esc(t(label)),label,'pill '+cls);
function toast(s){const n=$('#notice');n.textContent=s;n.hidden=false;clearTimeout(timer);timer=setTimeout(()=>n.hidden=true,3400)}
const gift=i=>'<span aria-hidden="true" class="gift" style="background-position:'+(i%3*50)+'% '+(i>2?100:0)+'%"></span>';
function langButton(){return button('languages',icon('globe')+'<b>'+({zh:'中文',en:'EN',bi:'双语'})[state.lang]+'</b>','切换语言|Language','circle lang')}
const sounds=()=>circle('sound',state.sound?'sound':'muted',state.sound?'关闭声音|Mute':'打开声音|Unmute');
const expand=()=>circle('full','full','全屏|Full screen','expand');
function sparkle(count=18){
 return '<div class="sparkles" aria-hidden="true">'+Array.from({length:count},(_,i)=>'<i style="left:'+((i*31+6)%94)+'%;top:'+((i*47+7)%96)+'%;animation-delay:-'+(i%9)*.64+'s;--size:'+(8+(i%4)*4)+'px"></i>').join('')+'</div>'
}
function preferences(){
 document.documentElement.lang=state.lang==='en'?'en':'zh-CN';
 document.body.className=(state.motion?'':'still ')+(state.lang==='bi'?' bilingual ':'')+' '+screen;
}
function audio(){Sound.ambient(book?.id||'map',state.sound&&state.fx&&!modal.open&&!document.hidden)}
function stop(){Studio.voice.stop();speaking=false;$('.reading')?.classList.remove('reading');$('.speaker')?.classList.remove('talking')}
function phrases(s){
 const pair=s.split('|'),langs=state.lang==='bi'?[0,1]:[state.lang==='en'?1:0];
 return langs.flatMap(j=>((pair[j]||pair[0]).match(/[^。！？.!?]+[。！？.!?]*[”’」"]*/gu)||[pair[j]]).map(p=>({phrase:p.trim(),lang:j?'en-US':'zh-CN'}))).filter(p=>p.phrase)
}
function say(s,force=false,useCaptions=false,then,prompt){
 stop();if(!state.sound||(!state.voice&&!force))return;
 const main=phrases(s).map((line,index)=>({...line,index}));
 const questions=prompt?phrases(prompt).map(line=>({...line,index:-1})):[];
 // The recorded Mandarin question belongs to its page. In bilingual mode play
 // each language once, keeping caption indexes tied to the visible text.
 const lines=['zh-CN','en-US'].flatMap(lang=>[...main,...questions].filter(line=>line.lang===lang));
 const nodes=useCaptions?Array.from((modal.open?modal:world).querySelectorAll('.subtitle span')):[];
 speaking=true;$('.speaker')?.classList.add('talking');
 Studio.voice.read(lines,{rate:state.rate,highlight:idx=>{const i=lines[idx]?.index??-1;nodes.forEach((n,j)=>n.classList.toggle('reading',i===j));if(nodes[i]){const a=nodes[i].closest('.subtitle');if(a.scrollHeight>a.clientHeight)a.scrollTop=nodes[i].offsetTop-4}},
 done:()=>{speaking=false;$('.speaker')?.classList.remove('talking');then?.()},
 missing:()=>{if(!noticeGiven){noticeGiven=true;toast(t('设备上没有可用的朗读语音，先跟着字幕看吧。|Local voice unavailable. Following captions instead.'))}}})
}
function closeDialog(){
 stop();modal.close();modal.innerHTML='';objectUrls.forEach(u=>URL.revokeObjectURL(u));objectUrls=[];
}
function pop(title,content,cls=''){
 closeDialog();Sound.silence();
 modal.className=cls;modal.innerHTML='<div class="window"><header><h2 id="dtitle">'+esc(t(title))+'</h2>'+circle('close','close','关闭|Close')+'</header>'+content+'</div>';
 modal.showModal();modal.scrollTop=0;
}
const MAP=[[17.5,45,25,38.6,'#209764'],[15.4,82,24.5,59,'#267acc'],[82.5,82.4,75,80,'#db5661'],[49.5,42.7,75,38.3,'#8356bd'],[48.7,81.2,75,58.6,'#448934'],[82,44.5,24.5,80,'#db6a29']];
function home(){
 closeDialog();screen='map';book=run=null;preferences();
 const last=BOOKS.find(b=>b.id===state.last && state.saves[b.id]), prior=BOOKS.find(b=>b.id===state.remember);
 const message=last?('继续 · '+last.place.split('|')[0]+'|Continue · '+last.place.split('|')[1]):prior?prior.memory:'溪溪，今晚去哪儿探险？|Where to tonight, Riley?';
 const brand=state.lang==='en'?'Riley & <em>Pika</em>’s Adventures':'溪溪和 <em>Pika</em> 的奇妙探险';
 world.innerHTML=`<section class="ocean"><div class="atlas"><picture><source media="(max-aspect-ratio: 9/10)" srcset="assets/portrait.webp"><img class="mapart" src="assets/map.webp" alt=""></picture>${sparkle(24)}
 ${BOOKS.map((b,i)=>{const [x,y,mx,my,c]=MAP[i],active=state.saves[b.id];
 return button('visit-'+b.id,'<span class="islandLabel"><i>'+icon(active?'play':state.finished[b.id]?'check':'play')+'</i><span>'+esc(t(b.title))+'</span></span>',b.title,'island','style="--x:'+x+'%;--y:'+y+'%;--mx:'+mx+'%;--my:'+my+'%;--c:'+c+'"')}).join('')}</div>
 <header class="maphead"><div class="brand"><h1>${brand}</h1><div>${state.lang==='en'?'溪溪和 Pika 的奇妙探险':'Riley &amp; Pika’s Adventures'}</div></div>
 <nav>${langButton()}${sounds()}${expand()}${circle('settings','settings','家长模式|Grown-ups')}</nav></header>
 <div class="dock">${button(last?'visit-'+last.id:'greet','<img src="assets/heroes.webp" alt=""><span class="bubble">'+(last?icon('play'):'')+esc(t(message))+'</span>',message,'buddies')}
 ${pill('journal',icon('book'),'我的图鉴|My journal','journalBtn')}</div></section>`;
 world.dataset.message=message; if(navigator.userActivation?.hasBeenActive)audio();
}
function validSave(s,b){
 return s&&Number.isInteger(s.page)&&s.page>=0&&s.page<b.pages.length&&Array.isArray(s.picks)&&s.picks.length===b.pages.slice(0,s.page).filter(x=>x.choices).length&&s.picks.every(x=>x===0||x===1);
}
function visit(id,restart=false){
 closeDialog();book=BOOKS.find(b=>b.id===id);const stored=state.saves[id];
 run=(!restart&&validSave(stored,book))?stored:{page:0,picks:[]};
 gameStep=0;feedback='';screen='reader';
 const game=current().game;
 if(game&&Array.isArray(run.steps)){
 if(game.order.length===2&&run.steps[0]===game.order[1])game.order.reverse();
 if(run.steps.length<=game.order.length&&run.steps.every((v,i)=>v===game.order[i]))gameStep=run.steps.length;
 if(gameStep===game.order.length)feedback=game.win;
 }renderPage()
}
function current(){const n=book.pages[run.page];return Array.isArray(n.art)?{...n,art:n.art[run.picks.at(-1)]}:n}
function lineFor(node){return node.variants?node.variants[run.picks.at(-1)]:node.line}
function capture(){
 state.saves[book.id]=run;state.last=book.id;persist()
}
function step(dir,option){
 const at=current();
 if(dir>0){
  if(at.choices&&option===undefined)return;
  if(at.game&&gameStep<at.game.order.length)return;
  if(at.final){complete();return}
  if(at.choices)run.picks.push(option);
  run.page++;
 }else{
  if(!run.page)return;
  run.page--;if(current().choices)run.picks.pop()
 }
 gameStep=0;delete run.steps;feedback='';Sound.chime('page');renderPage();
}
function choiceButton(label,i,action='pick'){
 const [emoji,...txt]=label.split(' ');
 return button(action+'-'+i,'<i>'+emoji+'</i><span>'+dual(txt.join(' '))+'</span>',txt.join(' '),'option opt'+i)
}
function subtitles(line){
 const parts=phrases(line);
 return '<div class="subtitle" aria-live="polite">'+parts.map(({phrase,lang},i)=>(i&&lang!==parts[i-1].lang?'<br>':'')+'<span lang="'+lang+'">'+esc(phrase)+'</span>'+(lang==='en-US'?' ':'')).join('')+'</div>'
}
function readPage(force=false){
 const n=current(),s=feedback||lineFor(n);
 let prompt;
 if(!feedback&&n.choices){
   const [a,b]=n.choices.map(x=>x.slice(x.indexOf(' ')+1).split('|'));
   prompt=a[0]+'，还是'+b[0]+'？|'+a[1]+', or '+b[1]+'?';
 }
 say(s,force,true,undefined,prompt)
}
function renderPage(speak=true){
 closeDialog();screen='reader';preferences();capture();audio();
 const n=current(),img=Studio.images.scene(book.id,n.art),[x,y,name]=book.spots[n.art];
 const done=n.game&&gameStep>=n.game.order.length,canNext=!n.choices&&(!n.game||done);
 const message=feedback||lineFor(n);
 const tag=run.page+1+' / '+book.pages.length;
 world.innerHTML=`<section class="readerShell">
 <div class="scene" style="--poster:url('${img}')"><div class="frame"><img class="art" src="${img}" alt="${esc(t(book.title)+' · '+t(name))}">
 ${button('spot',icon('star'),name,'spot','style="left:'+x+'%;top:'+y+'%"')}</div>${sparkle(10)}
 <header class="readerhead"><nav>${circle('map','map','冒险地图|Map')}<div class="storytag">${esc(t(book.title))}<small>${tag}</small></div></nav>
 <nav>${langButton()}${sounds()}${expand()}${circle('pause','pause','暂停|Pause')}</nav></header>
 ${n.game&&!done?gameBoard(n.game):''}
 </div>
 <div class="paper">
 <div class="rail"><i style="width:${100*(run.page+1)/book.pages.length}%"></i></div>
 <div class="words"><div class="readBtns">${run.page?circle('prev','previous','上一页|Back a page'):''}${circle('speak',state.sound?'sound':'muted','再听一遍|Read again','speaker')}</div>
 ${subtitles(message)}
 ${canNext?button('next',n.final?icon('book'):icon('next'),n.final?'收下纪念品|Collect souvenir':'下一页|Next page','circle turn'):''}</div>
 ${n.choices?'<div class="options">'+n.choices.map((s,i)=>choiceButton(s,i)).join('')+'</div>':''}
 </div></section>`;
 fitScene();if(speak)readPage();
 const next=book.pages[run.page+1];if(next)for(const art of [].concat(next.art))if(art!==n.art)new Image().src=Studio.images.scene(book.id,art)
}
function fitScene(){
 const s=$('.scene'),f=$('.frame');if(!s||!f)return;
 const w=s.clientWidth,h=s.clientHeight,ratio=16/9;
 const scaled=Math.min(Math.max(w/ratio,h),Math.min(w/ratio,h)*(w<h?1.28:1.19));
 const fw=Math.round(Math.max(scaled*ratio,Math.min(w,scaled*ratio*1.1))),fh=Math.round(scaled);
 f.style.width=fw+'px';f.style.height=fh+'px';
 const z=$('.spot'),[x,y]=book.spots[current().art];
 z.style.left=Math.min((fw+w)/2-26,Math.max((fw-w)/2+26,x*fw/100))+'px';
 z.hidden=!!$('.game');z.style.top=Math.min((fh+h)/2-28,Math.max((fh-h)/2+64,y*fh/100))+'px'
}
function gameBoard(g){
 const names={track:'三趾脚印|Three toes',paw:'狗爪印|Paw print',leaf:'叶子|Leaf'};
 return '<div class="game"><div class="gameRow">'+g.items.map((item,i)=>button('item-'+i,iconPaths[item]?icon(item):item,names[item]||item,'tile '+(g.order.slice(0,gameStep).includes(i)&&!g.order.slice(gameStep).includes(i)?'used':''))).join('')+'</div><div class="dots">'+g.order.map((_,i)=>'<i class="'+(i<gameStep?'lit':'')+'"></i>').join('')+'</div></div>'
}
function tapGame(i){
 const g=current().game;
 if(!g||gameStep>=g.order.length)return;
 // Identical finds may be collected in either order. Rhythm games can repeat a button.
 const two=g.order.length===2;
 if(two&&gameStep===0&&i===g.order[1])g.order.reverse();
 if(i!==g.order[gameStep]){
  Sound.chime('hint');feedback=g.hint;
  const correct=$('[data-do="item-'+g.order[gameStep]+'"]');correct?.classList.add('suggest');
  $('.subtitle').outerHTML=subtitles(feedback);fitScene();say(feedback,false,true);return
 }
 stop();gameStep++;run.steps=g.order.slice(0,gameStep);capture();Sound.note([523,659,784,988][gameStep-1],.48);
 if(gameStep===g.order.length){feedback=g.win;Sound.chime('win');renderPage()}
 else{feedback='';$('.game').outerHTML=gameBoard(g);$('.subtitle').outerHTML=subtitles(lineFor(current()));fitScene()}
}


function complete(){
 stop();screen='end';const id=book.id;
 state.finished[id]={picks:[...run.picks],ending:run.picks.at(-1)};
 state.remember=id;delete state.saves[id];state.last=Object.keys(state.saves).at(-1)||null;persist();
 Sound.chime('win');ending()
}
function ending(){
 closeDialog();screen='end';preferences();audio();
 const i=BOOKS.indexOf(book),pic=Studio.images.scene(book.id,book.pages.at(-1).art);
 world.innerHTML=`<section class="ending" style="background-image:linear-gradient(#003d5650,#01283b99),url('${pic}')"><div class="keepsake">
 ${gift(i)}<h1>${dual(book.gift)}</h1><p>${dual('收进我的图鉴啦！|Saved in my journal!')}</p>
 <div class="actions">${pill('journal',icon('book'),'看图鉴|Journal','gold')}${pill('map',icon('map'),'回到地图|Map')}</div>
 <div class="actions">${pill('again',icon('replay'),'再玩一次|Play again','subtle')}${pill('talk',icon('chat'),'一起聊聊|Let’s talk','subtle')}</div>
 <div class="actions">${state.extra?pill('bonus',icon('star'),'晚安小剧场|Bedtime tale','mint'):''}${state.family?pill('familyView',icon('play'),'家人说晚安|Family time','mint'):''}</div>
 </div></section>`;say(book.gift.split('|')[0]+'，收进图鉴啦！|'+book.gift.split('|')[1]+', saved in your journal!')
}
function journal(){
 pop('我的科学图鉴|My science journal','<div class="shelf">'+BOOKS.map((b,i)=>{
  const unlocked=state.finished[b.id];
  return button((unlocked?'entry-':'locked-')+i,gift(i)+'<strong>'+dual(unlocked?b.gift:b.place)+'</strong>'+(unlocked?'':icon('lock')),unlocked?b.gift:b.place,'specimen '+(unlocked?'':'locked'))
 }).join('')+'</div><p class="hint">'+t('点开纪念品，听听它的故事。|Tap a souvenir to hear its story.')+'</p>','journal')
}
function entry(i,k=0){
 const b=BOOKS[i],field=b.facts[k].split('|'),fact=field.slice(2).join('|'),name=field.slice(0,2).join('|');
 const memory=state.finished[b.id]?.picks||[];
 const labels=b.pages.filter(n=>n.choices).map((n,j)=>t(n.choices[memory[j]]||n.choices[0]));
 pop(b.gift,'<div class="entry">'+gift(i)+'<div class="tabs">'+b.facts.map((f,j)=>button('fact-'+i+'-'+j,esc(t(f.split('|').slice(0,2).join('|'))),f.split('|').slice(0,2).join('|'),'menuBtn '+(j===k?'selected':''))).join('')+'</div>'+subtitles(fact)+'<p class="path">'+labels.map(esc).join(' · ')+'</p><div class="actions">'+pill('journal',icon('book'),'图鉴|Journal')+pill('fact-'+i+'-'+k,icon('sound'),'听一听|Listen','gold')+pill('visit-'+b.id,icon('map'),'去探险|Visit')+'</div></div>','journal');
 if(state.sound)say(fact,true,true)
}
function languages(){
 pop('故事语言|Story language','<div class="menu">'+[['zh','中文'],['en','English'],['bi','中英双语 · Both']].map(([mode,label])=>button('lang-'+mode,label+(mode===state.lang?icon('check'):''),label,'menuBtn '+(mode===state.lang?'selected':''))).join('')+'</div>')
}
function pauseMenu(){
 pop('休息一下|Take a break','<div class="pausepic"><img src="assets/heroes.webp" alt=""></div><div class="menu">'+pill('close',icon('play'),'继续故事|Continue','gold')+pill('again',icon('replay'),'从头开始|Start over')+pill('map',icon('map'),'回到地图|Map')+pill('settings',icon('settings'),'家长模式|Grown-ups')+'</div>')
}
function gate(){
 const a=5+Math.floor(Math.random()*5),b=4+Math.floor(Math.random()*5);challenge=a+b;
 const values=[challenge,challenge+2,challenge-1];values.unshift(...values.splice(Math.floor(Math.random()*3)));
 pop('家长模式|Grown-ups','<p class="hint">'+t('请大人帮忙算一算。|Ask a grown-up to solve this')+'</p><h2 class="math">'+a+' ＋ '+b+' = ?</h2><div class="actions">'+values.map(v=>button('answer-'+v,v,String(v),'circle')).join('')+'</div>')
}
function parents(){
 const toggle=(key,label)=>'<div class="setting"><span>'+t(label)+'</span>'+button('toggle-'+key,state[key]?t('开|On'):t('关|Off'),label,'switch '+(state[key]?'selected':''),'aria-pressed="'+state[key]+'"')+'</div>';
 const missing=[['zh-CN','中文'],['en-US','English']].filter(([lang])=>!Studio.voice.voiceFor(lang)).map(x=>x[1]);
 pop('家长模式|Grown-ups','<div class="settings">'+toggle('voice','自动朗读|Auto narration')+
 '<div class="setting"><span>'+t('朗读速度|Reading speed')+'</span><div class="tabs">'+[.75,.9,1,1.2].map(r=>button('rate-'+r,r+'×',r+'×','menuBtn '+(state.rate===r?'selected':''))).join('')+'</div></div>'+
 (missing.length?'<p class="hint">'+t('缺少以下语言的朗读语音，请在设备的语音设置里下载。|Install missing device voices in system speech settings.')+' '+missing.join(' / ')+'</p>':'')+
 toggle('fx','环境声和音效|Ambience and sounds')+toggle('motion','画面动画|Animation')+toggle('extra','故事结束后显示晚安小剧场|Extra bedtime tale')+
 '<p class="hint">'+t('晚安小剧场会在本机把已审核的片段组合成小故事。读完后，可以和孩子聊一聊。|The extra tale combines reviewed passages on this device. Take a break to talk together after a story.')+'</p>'+
 '<div class="actions">'+pill('family',icon('paw'),'家庭照片、录音和视频|Family media')+pill('sample',icon('sound'),'试听|Test voice','gold')+'</div>'+
 '<p class="hint">'+t('故事进度和家庭素材只保存在这台设备的当前浏览器里。清除网站数据也会删除这些内容。|Progress and media stay in this browser. Clearing site data removes them.')+'</p></div>','wide')
}
async function family(edit){
 const rows=[['image','照片|Photo','image/png,image/jpeg,image/webp'],['audio','录音|Voice','audio/*'],['video','视频|Video','video/*']];
 pop('家人说晚安|Family good night','<div id="family"></div>','wide');
 const holder=$('#family');
 try{
  const files=await Promise.all(rows.map(([k])=>Family.file(k)));
  if(!holder.isConnected)return;
  state.family=files.some(Boolean);persist();
  holder.innerHTML=(edit?'<p class="hint">'+t('照片、录音和视频各可保存一份，每份不超过 24 MB。文件只保存在本机，故事结束后可以打开。|One per type, up to 24 MB each. Local only. Available after a story.')+'</p>':'')+rows.map(([k,label,accept],i)=>{
   let media='';
   if(files[i]){
    const u=URL.createObjectURL(files[i]);objectUrls.push(u);
    media=k==='image'?'<img alt="'+t(label)+'" src="'+u+'">':'<'+k+' playsinline controls src="'+u+'"></'+k+'>';
   }
   return '<div class="media">'+media+(edit?'<label class="menuBtn">'+t(label)+' ＋<input type="file" data-kind="'+k+'" accept="'+accept+'"></label>'+(media?pill('remove-'+k,icon('close'),'移除|Remove','subtle'):''):'')+'</div>'
  }).join('')+(edit?'<div class="actions">'+pill('parents',icon('settings'),'返回设置|Settings')+'</div>':'')
 }catch{holder.textContent=t('当前窗口无法保存家庭素材。请尝试在普通浏览窗口中打开。|Storage is unavailable. Try a regular browser window.')}
}
let little;
async function bonus(){
 try{
  little=await Studio.bedtime(book.id,run.picks.at(-1));
  pop('晚安小剧场|A bedtime tale','<div class="symbol">'+little.symbol+'</div>'+subtitles(little.line)+'<div class="options">'+little.answers.map((s,i)=>choiceButton(s,i,'coda')).join('')+'</div>','wide');say(little.line,false,true)
 }catch{toast(t('暂时打不开这段晚安小剧场。|That extra tale is unavailable.'))}
}
function resume(){
 closeDialog();audio();if(screen==='reader')readPage();
}
function redraw(){closeDialog();if(screen==='map')home();else if(screen==='reader')renderPage();else ending()}
async function full(){
 try{const el=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else await (el.requestFullscreen||el.webkitRequestFullscreen).call(el)}
 catch{toast(t('在 Safari 的“分享”菜单中选择“添加到主屏幕”，再从主屏幕打开，试试全屏浏览。|In Safari, use Share and Add to Home Screen for a full-screen view.'))}
}
document.addEventListener('click',async e=>{
 const target=e.target.closest('button[data-do]');if(!target)return;
 const [action,arg,param]=target.dataset.do.split('-');
 if(state.sound&&!modal.open)audio();
 switch(action){
 case 'map':home();break;
 case 'greet':Sound.chime('peek');say(world.dataset.message,true);target.classList.remove('bob');void target.offsetWidth;target.classList.add('bob');break;
 case 'visit':visit(arg);break;
 case 'next':step(1);break;
 case 'prev':step(-1);break;
 case 'pick':step(1,Number(arg));break;
 case 'item':tapGame(Number(arg));break;
 case 'again':visit(book.id,true);break;
 case 'speak':if(!state.sound){state.sound=true;persist();renderPage(false)}readPage(true);break;
 case 'pause':pauseMenu();break;
 case 'spot':{const [,,name,text]=book.spots[current().art];Sound.chime('peek');pop(name,subtitles(text)+'<div class="actions">'+pill('close',icon('play'),'继续|Continue','gold')+'</div>');say(text,false,true);break}
 case 'close':resume();break;
 case 'sound':state.sound=!state.sound;persist();if(!state.sound)Sound.silence();redraw();if(state.sound)Sound.chime();break;
 case 'full':full();break;
 case 'languages':languages();break;
 case 'lang':state.lang=arg;persist();redraw();break;
 case 'journal':journal();break;
 case 'entry':entry(+arg);break;
 case 'fact':entry(+arg,+param);break;
 case 'locked':{const b=BOOKS[+arg];pop(b.place,'<p class="hint">'+t('读完故事，就能收藏这里的发现。|Finish the story to keep your discoveries.')+'</p><div class="actions">'+pill('visit-'+b.id,icon('play'),b.title,'gold')+'</div>');break}
 case 'settings':gate();break;
 case 'parents':parents();break;
 case 'answer':if(+arg===challenge){challenge=null;parents()}else gate();break;
 case 'toggle':state[arg]=!state[arg];persist();preferences();parents();break;
 case 'rate':state.rate=+arg;persist();parents();break;
 case 'sample':if(!state.sound){state.sound=true;persist();const old=world.querySelector('[data-do=sound]');if(old)old.outerHTML=sounds()}say('晚安，溪溪。明天一起去探险吧！|Good night, Riley. Let’s explore together tomorrow!',true);break;
 case 'family':family(true);break;
 case 'familyView':family(false);break;
 case 'remove':pop('要移除这份素材吗？|Remove this file?','<div class="actions">'+pill('family',icon('close'),'保留|Keep')+pill('delete-'+arg,icon('check'),'确认移除|Remove')+'</div>');break;
 case 'delete':try{await Family.file(arg,null);family(true)}catch{toast(t('移除失败|Could not remove file'))}break;
 case 'talk':pop('一起聊聊|Let’s talk',subtitles(book.talk));say(book.talk,false,true);break;
 case 'bonus':bonus();break;
 case 'coda':pop('晚安，溪溪|Good night, Riley',subtitles(little.ends[+arg])+'<div class="actions">'+pill('map',icon('map'),'回到地图|Map','gold')+'</div>');say(little.ends[+arg],false,true);break
 }
});
document.addEventListener('change',async e=>{
 const k=e.target.dataset.kind,f=e.target.files?.[0];if(k&&f){try{await Family.file(k,f);family(true)}catch{toast(t('无法保存。请选择支持的照片、录音或视频，每份不超过 24 MB。|Choose a supported file under 24 MB.'))}}
});
modal.addEventListener('cancel',e=>{e.preventDefault();resume()});
modal.addEventListener('click',e=>{if(e.target===modal)resume()});
window.addEventListener('resize',fitScene);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stop();Sound.silence();modal.querySelectorAll('video,audio').forEach(el=>el.pause());if(screen==='reader'&&!modal.open)pauseMenu()}
});
window.addEventListener('pagehide',()=>{stop();Sound.silence()});
document.addEventListener('keydown',e=>{
 if(modal.open||screen!=='reader'||e.repeat)return;
 if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='Escape')pauseMenu()
});
home();
if(!storageOK)toast(t('当前窗口无法保存进度。|Progress cannot be saved in this window.'));
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});


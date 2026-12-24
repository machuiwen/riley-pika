// Run with Node. Simulate the reviewer's DOM and verify the production mapping.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const nodes=new Map();
function element(){
 const flags=new Set();
 return {children:[],value:'',style:{},readyState:1,currentTime:0,
  append(b){this.children.push(b)},replaceChildren(){this.children=[]},
  setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},removeAttribute(k){delete this[k]},
  pause(){},load(){},play(){return Promise.resolve()},
  classList:{add:k=>flags.add(k),toggle(k,yes){yes?flags.add(k):flags.delete(k)},contains:k=>flags.has(k)}};
}
const ctx=vm.createContext({assert,document:{
 createElement:element,querySelector(s){if(!nodes.has(s))nodes.set(s,element());return nodes.get(s)}
},location:{hash:'#dino-2'},window:{addEventListener(){}},exists:f=>fs.existsSync(__dirname+'/'+f)});
ctx.history={replaceState(a,b,s){ctx.location.hash=s}};
const script=read('listen.html').split('<script>')[1].split('</script>')[0];
for(const js of [read('stories.js'),read('narration.js'),script])vm.runInContext(js,ctx);
vm.runInContext(`
assert.equal(current.id,'dino-2');
assert(current.text.includes('脚印')&&!current.text.includes('先查哪条线索'));
assert.equal(new Set(tracks.map(t=>t.id)).size,tracks.length);
assert.equal(tracks.length,Object.values(NARRATION_ZH).filter(([s])=>!s.startsWith('extra-')).length);
for(const t of tracks){
 location.hash='#'+t.id;route();
 assert.equal(current.id,t.id);assert.equal(menu.children.length,visible.length);
 assert.equal(audio.src,'narration/zh/'+t.file+'.mp3');
 assert(exists(audio.src)&&exists($('.cover img').src),t.id+' '+$('.cover img').src);
 assert.equal(article.children.length,t.cues.length);
 assert.equal(article.children.map(b=>b.textContent).join(''),t.text);
 assert.equal(audio.playbackRate,1);
 for(let i=0;i<t.cues.length;i++){
  article.children[i].onclick();assert(Math.abs(audio.currentTime-t.cues[i])<.08);
  audio.currentTime=t.cues[i];audio.ontimeupdate();assert(article.children[i].classList.contains('active'));
 }
}
location.hash='#dino-3b';route();assert.equal($('.cover img').src,'assets/dino5.webp');
tabs[0].onclick();query.value='脚印';query.oninput();assert(visible.length>=4&&visible.every(t=>t.text.includes(query.value)));
const first=current;$('#next').onclick();assert.notEqual(current.id,first.id);$('#prev').onclick();assert.equal(current.id,first.id);
query.value='xxxxx';query.oninput();assert(!current&&audio.hidden&&menu.disabled);
tabs[4].onclick();assert.equal(book.id,'forest');assert(!audio.hidden&&current);
location.hash='#forest-9';route();assert.equal(current.file,'forest-9');
location.hash='#bad';route();assert.equal(current.id,'dino-1');
`,ctx);
console.log('PASS',vm.runInContext('tracks.length',ctx),'review links, artwork, search, seeking, highlighting and navigation');

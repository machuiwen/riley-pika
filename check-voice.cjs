// Offline routing smoke test. Actual pronunciation is tracked in VOICE-REVIEW.md.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[],spoken=[];
class Audio{
  constructor(){box.player=this;this.currentTime=0}
  play(){files.push(this.src);this.onplaying();return Promise.resolve()}
  pause(){} removeAttribute(){} load(){}
}
const box=vm.createContext({setTimeout,clearTimeout,Audio,SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{
 getVoices:()=>['zh-CN','en-US'].map(lang=>({lang,localService:true})),cancel(){},speak(x){spoken.push(x.text);x.onstart();x.onend()}
}});
const execute=s=>vm.runInContext(s,box);
for(const f of ['narration.js','stories.js','providers.js'])execute(fs.readFileSync(__dirname+'/'+f,'utf8'));
const clips=box.NARRATION_ZH,books=execute('BOOKS'),voice=execute('Studio.voice');
const zh=s=>s.split('|')[0];const seen=new Set();
const test=(s,required=false)=>{
 const words=zh(s),clip=clips[words];
 if(required)assert(clip,words);
 if(!clip)return;
 const [name,cues]=clip;
 const size=fs.statSync(__dirname+'/narration/zh/'+name+'.mp3').size;
 assert(size>4000&&cues[0]===0&&cues.every((x,i)=>i===0||x>cues[i-1]));
 const lines=words.match(/[^。！？.!?]+[。！？.!?]*[”’」"]*/gu).map(phrase=>({lang:'zh-CN',phrase}));
 assert.equal(lines.length,cues.length,words);
 let done=false;
 voice.read([...lines,{lang:'en-US',phrase:'Next'}],{rate:.9,done(){done=true}});
 assert.equal(files.at(-1),'narration/zh/'+name+'.mp3');
 assert.equal(box.player.playbackRate,.9);box.player.onended();
 assert.equal(spoken.at(-1),'Next');assert(done);seen.add(name);
}
for(const b of books){
 const ready=Object.values(clips).some(([name])=>name===b.id+'-1'||name===b.id+'r-1');
 for(const n of b.pages){
  const choice=n.choices?n.choices.map(x=>zh(x).split(' ').slice(1).join(' ')).join('，还是')+'？':'';
  for(const text of n.variants||[n.line])test(zh(text)+choice,ready);
  if(n.game){test(n.game.win);test(n.game.hint)}
 }
 for(const sp of b.spots)test(sp[3]);
 for(const f of b.facts)test(f.split('|')[2]);
 test(b.talk);test(zh(b.gift)+'，收进图鉴啦！')
}
for(const [w,[name]] of Object.entries(clips))if(name.startsWith('extra-'))test(w);
assert.equal(seen.size,Object.keys(clips).length);
const words=Object.keys(clips)[0],l=[{lang:'zh-CN',phrase:words}];let endings=0;
voice.read(l,{rate:1,done(){endings++}});const stale=box.player.onended;
voice.stop();stale();assert.equal(endings,0);
voice.read(l,{rate:1,done(){endings++}});box.player.onerror();assert.equal(endings,1);assert.equal(spoken.at(-1),words);
console.log('PASS',seen.size,'recordings, Chinese → English, cancellation, fallback');
// A slow device utterance can last longer than any startup timer.
const deadlines=new Map();let scheduled=0,utterance,ended=false,cancelled=0;
box.setTimeout=(f,ms)=>{deadlines.set(++scheduled,f);return scheduled};
box.clearTimeout=id=>deadlines.delete(id);
box.speechSynthesis.speak=u=>{utterance=u;u.onstart()};
box.speechSynthesis.cancel=()=>{cancelled++};
box.speechSynthesis.speaking=true;
voice.read([{lang:'en-US',phrase:'A long pause.'}],{rate:.75,done(){ended=true}});
const before=cancelled;
for(let i=0;i<8;i++){
 const [key,fn]=[...deadlines][0];deadlines.delete(key);fn();
 assert.equal(cancelled,before);assert.equal(ended,false);
}
box.speechSynthesis.speaking=false;utterance.onend();
assert(ended);assert.equal(deadlines.size,0);
console.log('PASS device speech waits for completion at slow speeds');

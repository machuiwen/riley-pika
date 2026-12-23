'use strict';
// Providers are deliberately local. A replacement receives a story id, never family files.
const Studio = (() => {
  const synth = globalThis.speechSynthesis;
  let version = 0, timer, current, ready = [];
  function listVoices(){
    try { ready = (synth?.getVoices() || []).filter(v => v.localService === true) } catch { ready=[] }
  }
  listVoices();
  synth?.addEventListener?.('voiceschanged',listVoices);
  function voiceFor(lang){
    listVoices();
    const subset = ready.filter(v => v.lang.toLowerCase().replace('_','-').startsWith(lang.slice(0,2)));
    return subset.find(v=>v.lang.replace('_','-')===lang && /tingting|samantha|mei-jia|婷婷|晓晓/i.test(v.name))
        || subset.find(v=>v.lang.replace('_','-')===lang)
        || subset.find(v=>!/(HK|Hant)/i.test(v.lang));
  }
  function stop(){
    version++; clearTimeout(timer);
    if(current){current.onend=current.onerror=current.onstart=null;current=null}
    synth?.cancel();
  }
  function read(lines,{rate,highlight=()=>{},done=()=>{},missing=()=>{}}){
    stop();
    const key=version;
    let i=0;
    function next(){
      if(key!==version)return;
      clearTimeout(timer);
      if(i===lines.length){highlight(-1);done();return}
      const {phrase,lang}=lines[i];
      const index=i++;
      const v=voiceFor(lang);
      let complete=false;
      function advance(){
        if(complete||key!==version)return;
        complete=true;current=null;next();
      }
      function quiet(){
        if(complete||key!==version)return;
        clearTimeout(timer);missing(lang);highlight(index);
        timer=setTimeout(advance,Math.max(1400,phrase.length*(lang==='zh-CN'?270:78)/rate));
      }
      if(!v || !globalThis.SpeechSynthesisUtterance){quiet();return}
      try{
        const u=current=new SpeechSynthesisUtterance(phrase);
        u.lang=lang;u.voice=v;u.rate=rate;u.pitch=1.04;
        u.onstart=()=>{if(key===version)highlight(index)};
        u.onend=advance;u.onerror=quiet;
        timer=setTimeout(()=>{if(key===version&&!complete){u.onend=u.onerror=null;synth.cancel();quiet()}},Math.max(8000,phrase.length*560/rate));
        synth.speak(u);
      }catch{quiet()}
    }
    next();
  }
  const images = {scene:(id,art)=>'assets/'+id+art+'.webp'};
  // An AI planner can only choose reviewed motifs. No generated prose is rendered.
  const safePlans = Object.freeze({visitor:['bird','star','cloud'],object:['bell','leaf','seed']});
  function approved(p){
    return !!p && Object.getPrototypeOf(p)===Object.prototype &&
      Object.keys(p).sort().join(',')==='object,visitor' &&
      Object.keys(safePlans).every(k=>safePlans[k].includes(p[k]));
  }
  const stories={
    async generate({storyId,ending}){
      const pick=a=>a[Math.floor(Math.random()*a.length)];
      return {visitor:pick(safePlans.visitor),object:pick(safePlans.object)}
    }
  };
  async function bedtime(storyId,ending){
    const plan=await stories.generate({storyId,ending});
    if(!approved(plan))throw Error('Unapproved story plan');
    const visitors={bird:['一只小蓝鸟','A little bluebird','🐦'],star:['一颗迷路的星星','A wandering star','⭐'],cloud:['一朵棉花云','A cottony cloud','☁️']};
    const gifts={bell:['银铃','a silver bell','🔔','叮铃','a little chime'],leaf:['叶子','a leaf','🍃','沙沙','a soft rustle'],seed:['种子','a seed','🌱','咚咚','a gentle tap']};
    const v=visitors[plan.visitor], g=gifts[plan.object];
    return {symbol:v[2]+g[2],line:v[0]+'停在窗边，送来一颗会唱歌的宝贝。原来是'+g[0]+'！它唱着“'+g[3]+'”。一起给它找张小床吧。|'+v[1]+' came to the window with '+g[1]+'. It made '+g[4]+'. Where can it sleep?',
      answers:['🧢 溪溪的帽子|Riley’s hat','🐕 Pika 的尾巴|Pika’s tail'],
      ends:['溪溪把帽子倒过来，铺上月光。'+g[0]+'轻轻唱着，连小蓝天也睡了。|Riley lined her hat with moonlight. The song got softer and softer. Even the sky fell asleep.',
      'Pika 把尾巴卷成小窝。“'+g[3]+'。”他跟着哼，哼着哼着变成了小呼噜。|Pika curled his tail into a bed. He hummed along until his hum turned into a tiny snore.']};
  }
  return {voice:{read,stop,voiceFor},images,stories,bedtime,approved};
})();
const Sound = (() => {
  let ctx,bus,bed,loop,theme='',active=false;
  function wake(){
    try{
      if(!ctx){
        const AC=globalThis.AudioContext||globalThis.webkitAudioContext;
        ctx=new AC();bus=ctx.createGain();bus.gain.value=.44;bus.connect(ctx.destination)
      }
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    }catch{}
  }
  function note(f,duration=.32,volume=.12,delay=0,type='sine'){
    if(!ctx||!active)return;
    const t=ctx.currentTime+delay, oscillator=ctx.createOscillator(), gain=ctx.createGain();
    oscillator.type=type;oscillator.frequency.value=f;oscillator.connect(gain);gain.connect(bus);
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.035);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    oscillator.start(t);oscillator.stop(t+duration+.05)
  }
  function chime(kind='tap'){
    const tunes={tap:[523,659],win:[523,659,784,1046],peek:[784,988,1175],page:[392,523],hint:[440,392]};
    (tunes[kind]||tunes.tap).forEach((f,i)=>note(f,.33,.115,i*.105))
  }
  function silence(){
    active=false;clearInterval(loop);theme='';
    if(bed){bed.stop();bed=null}
  }
  function ambient(id,enabled){
    if(!enabled){silence();return}
    wake();if(!ctx||!bus||theme===id)return;
    silence();theme=id;active=true;
    const n=ctx.sampleRate*4,buffer=ctx.createBuffer(1,n,ctx.sampleRate),a=buffer.getChannelData(0);
    let state=0;
    for(let i=0;i<n;i++){state=.975*state+.025*(Math.random()*2-1);a[i]=state*(.27+.18*Math.sin(2*Math.PI*i/n))}
    bed=ctx.createBufferSource();bed.buffer=buffer;bed.loop=true;
    const filter=ctx.createBiquadFilter();filter.frequency.value=({sea:360,moon:160,body:220,volcano:320})[id]||920;
    bed.connect(filter);filter.connect(bus);bed.start();
    const tones=({sea:[330,494,587],body:[147,220],moon:[392,587,880],volcano:[196,294,392],forest:[523,784,988]})[id]||[440,659,880];
    loop=setInterval(()=>{const n=Math.floor(Math.random()*tones.length);note(tones[n],2,.04);note(tones[(n+1)%tones.length],1.9,.028,.6)},6200)
  }
  return {ambient,silence,chime,note,wake}
})();
// Family shelf lives only in this origin's IndexedDB. No network path.
const Family = {
  async file(kind,value){
    if(!['image','audio','video'].includes(kind))throw Error('Invalid type');
    if(value && (value.size>24*1024*1024 || !value.type.startsWith(kind+'/') || value.type.includes('svg')))throw Error('Invalid media');
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open('riley-pika-family-v1',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('media');
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const db=request.result,tx=db.transaction('media',value===undefined?'readonly':'readwrite'),store=tx.objectStore('media');
        const op=value===undefined?store.get(kind):value===null?store.delete(kind):store.put(value,kind);
        tx.oncomplete=()=>{resolve(op.result);db.close()};tx.onabort=()=>{reject(tx.error);db.close()}
      }
    })
  }
};

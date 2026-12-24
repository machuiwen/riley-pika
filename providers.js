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
  // One MP3 per complete scene. Only the exact reviewed script selects a clip.
  // Reuse the element across taps, including iOS, and detach every stale handler.
  let player=null,watchdog;
  function releaseRecording(){
    clearTimeout(watchdog);
    if(!player)return;
    player.onplaying=player.ontimeupdate=player.onended=player.onerror=player.onwaiting=null;
    player.pause();
    player.removeAttribute('src');
    player.load();
  }
  function playRecording([name,cues],key,rate,highlight,finish,fallback){
    let live=true,last=-1;
    const close=cb=>{
      if(!live||key!==version)return;
      live=false;releaseRecording();cb();
    };
    const fail=()=>close(fallback);
    const watch=()=>{clearTimeout(watchdog);watchdog=setTimeout(fail,8500)};
    try{
      player ||= new Audio();
      const a=player;
      a.preload='auto';
      a.src='narration/zh/'+name+'.mp3';
      a.defaultPlaybackRate=a.playbackRate=rate;
      a.preservesPitch=true;
      const tick=()=>{
        if(!live||key!==version)return;
        let j=0;
        while(j+1<cues.length && a.currentTime>=cues[j+1])j++;
        if(j!==last){last=j;highlight(j)}
      };
      a.onplaying=()=>{clearTimeout(watchdog);a.playbackRate=rate;tick()};
      a.ontimeupdate=tick;
      a.onwaiting=watch;
      a.onerror=fail;
      a.onended=()=>close(finish);
      watch();
      a.play()?.catch(fail);
    }catch{fail()}
  }
  function stop(){
    releaseRecording();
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
        // No voice is playing. Give the reader time to see silent subtitles.
        timer=setTimeout(advance,Math.max(1400,phrase.length*(lang==='zh-CN'?270:78)/rate));
      }
      if(!v || !globalThis.SpeechSynthesisUtterance){quiet();return}
      try{
        const u=current=new SpeechSynthesisUtterance(phrase);
        u.lang=lang;u.voice=v;u.rate=rate;u.pitch=1.04;
        // Wait for the device to finish. A character count is not a speech deadline.
        // Recover if the engine never starts or forgets to send its end event.
        let started=false;
        const checkVoice=()=>{
          if(key!==version||complete||current!==u)return;
          if(synth.speaking||synth.paused){
            timer=setTimeout(checkVoice,3000);return;
          }
          u.onend=u.onerror=u.onstart=null;
          if(started){advance();return}
          synth.cancel();quiet();
        };
        u.onstart=()=>{
          if(key!==version||complete||current!==u)return;
          started=true;highlight(index);
        };
        u.onend=advance;u.onerror=quiet;
        timer=setTimeout(checkVoice,10000);
        synth.speak(u);
      }catch{quiet()}
    }
    const count=lines.findIndex(line=>line.lang!=='zh-CN');
    const length=count<0?lines.length:count;
    const words=lines.slice(0,length).map(line=>line.phrase).join('');
    const clip=words&&globalThis.NARRATION_ZH?.[words];
    if(clip&&typeof Audio==='function'){
      playRecording(clip,key,rate,highlight,()=>{i=length;next()},next);
    }else next();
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
    const visitors={bird:['一只小蓝鸟','A little bluebird','🐦'],star:['一颗小星星','A wandering star','⭐'],cloud:['一朵棉花云','A cottony cloud','☁️']};
    const gifts={bell:['小银铃','a silver bell','🔔','叮铃','a little chime'],leaf:['叶子','a leaf','🍃','沙沙','a soft rustle'],seed:['种子','a seed','🌱','咚咚','a gentle tap']};
    const v=visitors[plan.visitor], g=gifts[plan.object], unit={bell:'一只',leaf:'一片',seed:'一粒'}[plan.object];
    return {symbol:v[2]+g[2],line:v[0]+'来到窗边，送来'+unit+g[0]+'。“'+g[3]+'，'+g[3]+'。”咦，'+g[0]+'会唱歌呢！一起给它找张小床吧。|'+v[1]+' came to the window with '+g[1]+'. It made '+g[4]+'. Where can it sleep?',
      answers:['🧢 溪溪的帽子|Riley’s hat','🐕 皮卡的尾巴|Pika’s tail'],
      ends:['溪溪把帽子倒过来，铺上一层月光。'+g[0]+'躺在里面，轻轻唱着歌。连窗外的月亮都听得睡着了。|Riley lined her hat with moonlight. The song got softer and softer. Even the sky fell asleep.',
      '皮卡把尾巴卷成一个小窝，让'+g[0]+'躺在里面。他跟着哼了几声，哼着哼着，就打起了小呼噜。|Pika curled his tail into a bed. He hummed along until his hum turned into a tiny snore.']};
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

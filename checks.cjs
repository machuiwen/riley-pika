/* Run with node checks.cjs. No dependencies. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sandbox=vm.createContext({setTimeout,clearTimeout,console});
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8');
const books=vm.runInContext(read('stories.js')+';BOOKS',sandbox);
const studio=vm.runInContext(read('providers.js')+';Studio',sandbox);
const pair=s=>assert.ok(s.split('|').length===2 && s.split('|').every(p=>p.trim().length),s);
assert.equal(books.length,6);
const paths=new Set(),endings=new Set();
for(const b of books){
 [b.title,b.gift,b.memory,b.talk,b.place].forEach(pair);
 assert.equal(b.facts.length,3); b.facts.forEach(s=>assert.equal(s.split('|').length,4));
 assert.equal(b.pages.length,12);assert.equal(b.pages.filter(n=>n.choices).length,3);
 assert.equal(b.pages.filter(n=>n.game).length,2);
 b.spots.forEach(([x,y,k,s],i)=>{pair(k);pair(s);assert(x>0&&x<100&&y>0&&y<100);assert(read(studio.images.scene(b.id,i)).length>5000)});
 for(let bits=0;bits<8;bits++){
  let path=[],choices=[];
  for(const n of b.pages){
    const art=Array.isArray(n.art)?n.art[choices.at(-1)]:n.art;assert(b.spots[art]);const s=n.variants?n.variants[choices.at(-1)]:n.line;pair(s);path.push(s);
    if(n.choices){n.choices.forEach(pair);choices.push((bits>>choices.length)&1)}
    if(n.game){const g=n.game;pair(g.win);pair(g.hint);assert(g.order.every(i=>g.items[i]))}
    if(n.final){assert(n===b.pages.at(-1));endings.add(s)}
  }
  paths.add(JSON.stringify(path))
 }
}
assert.equal(paths.size,48);assert.equal(endings.size,12);
for(const invalid of ['text','null','{}','{"visitor":"unsafe","object":"bell"}','{"visitor":"bird","object":"bell","url":"outside"}']){
 const input=invalid==='text'?JSON.stringify(invalid):invalid;
 assert(!vm.runInContext('Studio.approved('+input+')',sandbox))
}
(async()=>{
 for(let i=0;i<40;i++){
  const tale=await studio.bedtime('dino',1);[tale.line,...tale.answers,...tale.ends].forEach(pair)
 }
 studio.stories.generate=async()=>({visitor:'unknown',object:'seed'});
 await assert.rejects(studio.bedtime('dino',1));
 console.log('PASS · 6 stories · 72 pages · 48 unique paths · 12 endings · 12 games · 18 facts · 29 illustrated scenes · closed-set content checks')
})();

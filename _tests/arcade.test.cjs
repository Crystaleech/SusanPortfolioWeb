// node --test _tests/arcade.test.cjs. Never accesses the real visitor database.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {Readable}=require('node:stream');
const rules=require('../atelier/play/rules.js');
const posts=require('../atelier/play/MessageData.json');
const translated=require('../atelier/play/MessageZh.json');
process.env.POCKET_DB=':memory:';
const api=require('../_scores.cjs');
async function request(path,body){
  let code,data;
  const req=Readable.from([JSON.stringify(body)||'']);
  req.headers={'content-type':'application/json'};req.method=body?'POST':'GET';
  await api(req,{setHeader(){},writeHead(n){code=n},end(s){data=JSON.parse(s)}},new URL(path,'http://localhost'));
  return {code,data};
}
test('120 posts mirror Unity categories and the first example in the recording',()=>{
  assert.equal(translated.length,posts.length);assert.equal(posts.length,120);
  assert.equal(new Set(posts.map(p=>p.category)).size,4);
  posts.forEach((p,i)=>{
    assert.ok(translated[i]);
    rules.decisions.forEach(k=>assert.ok(Number.isFinite(rules.shift(posts,[i],[k]).score)));
  });
  const idx=posts.findIndex(p=>p.content.startsWith('The concept of male privilege'));
  assert.deepEqual(rules.shift(posts,[idx],['ban']),{safety:65,joy:58,score:123,bonus:0});
});
test('one diagonal splits both strips, area is conserved and no fish is served twice',()=>{
  const k=rules.kitchen();
  const area=()=>k.fish.reduce((s,p)=>s+rules.area(p),0);
  const mass=area();
  assert.equal(rules.move(k,[0,'cut',170,125,200,125]),false);
  assert.equal(rules.move(k,[1,'cut',100,122,399,140]),true);
  assert.equal(k.fish.length,4);assert.ok(Math.abs(area()-mass)<.001);
  assert.ok(rules.move(k,[2,'pick',k.fish.findIndex(rules.canPlate)]));
  assert.ok(rules.move(k,[3,'serve']));assert.equal(k.score,1);assert.equal(k.bonus,20);
  assert.equal(rules.move(k,[4,'serve']),false);
  assert.throws(()=>rules.replay([[60000,'stock']]));
  assert.throws(()=>rules.replay([[500,'stock'],[100,'stock']]));
});
test('accept one completed round, compute score on server and keep only the best',async()=>{
  const user={name:'青鱼',visitor:'d'.repeat(32),score:99999};
  const post=payload=>request('/api/scores/moderator',payload);
  const shift=async best=>{
    const {data:{id,order}}=await request('/api/play/moderator',{});
    assert.equal(new Set(order).size,10);
    const total=d=>d.happiness+d.infoSafety;
    const actions=order.map(i=>rules.decisions.slice().sort((a,b)=>(total(posts[i][b])-total(posts[i][a]))*(best?1:-1))[0]);
    return {...user,id,actions};
  };
  const s=await shift(true);
  assert.equal((await post({...s,name:'<img>'})).code,400);
  assert.equal((await post({...s,actions:s.actions.slice(1)})).code,400);
  const first=await post(s);
  assert.equal(first.code,200);assert.ok(first.data.score<=200);
  assert.equal((await post({...s,visitor:'e'.repeat(32)})).code,400);
  assert.deepEqual(await post(await shift(false)),first);
  assert.equal((await post({...await shift(true),visitor:'f'.repeat(32),name:'小桥'})).code,200);
  const board=(await request('/api/scores/moderator')).data;
  assert.equal(board.total,2);assert.ok(board.rows.every(r=>!r.visitor&&!r.player));
  assert.equal((await request('/api/scores/sushi')).data.total,0);
});
test('sushi results are not accepted before a minute or with fabricated deliveries',async()=>{
  const {data:{id}}=await request('/api/play/sushi',{});
  const post=actions=>request('/api/scores/sushi',{id,name:'Fish',visitor:'a'.repeat(32),actions,score:999});
  const moves=[[1320,'cut',88,132,391,132],[2410,'pick',1],[2830,'serve']];
  assert.equal((await post(moves)).code,400);
  const now=Date.now;Date.now=()=>now()+61000;
  try{
    assert.equal((await post([[120,'serve']])).code,400);
    assert.deepEqual((await post(moves)).data,{score:1,bonus:20,rank:1});
  }finally{Date.now=now}
});

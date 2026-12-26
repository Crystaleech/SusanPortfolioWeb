// node --test _tests/arcade.test.cjs. Never accesses the real visitor database.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {Readable}=require('node:stream');
const rules=require('../atelier/play/rules.js');
process.env.POCKET_DB=':memory:';
const api=require('../_scores.cjs');
async function request(path,body){
  let code,data;
  const req=Readable.from([JSON.stringify(body)||'']);
  req.headers={'content-type':'application/json'};req.method=body?'POST':'GET';
  await api(req,{setHeader(){},writeHead(n){code=n},end(s){data=JSON.parse(s)}},new URL(path,'http://localhost'));
  return {code,data};
}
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
test('only the sushi leaderboard is served',async()=>{
  assert.equal((await request('/api/play/unknown',{})).code,404);
  assert.equal((await request('/api/scores/unknown')).code,404);
});
test('reject early or fabricated scores and keep only the best verified round per player',async t=>{
  t.mock.timers.enable({apis:['Date']});
  const user={name:'青鱼',visitor:'d'.repeat(32),score:99999};
  const post=payload=>request('/api/scores/sushi',payload);
  const round=async actions=>{
    const {data:{id}}=await request('/api/play/sushi',{});
    const payload={...user,id,actions};
    assert.equal((await post(payload)).code,400);
    t.mock.timers.tick(61000);
    return payload;
  };
  const s=await round([[1320,'cut',88,132,391,132],[2410,'pick',1],[2830,'serve']]);
  assert.equal((await post({...s,name:'<img>'})).code,400);
  assert.equal((await post({...s,actions:[[120,'serve']]})).code,400);
  const first=await post(s);
  assert.deepEqual(first,{code:200,data:{score:1,bonus:20,rank:1}});
  assert.equal((await post({...s,visitor:'e'.repeat(32)})).code,400);
  assert.deepEqual(await post(await round([])),first);
  assert.equal((await post({...await round([]),visitor:'f'.repeat(32),name:'小桥'})).code,200);
  const board=(await request('/api/scores/sushi')).data;
  assert.equal(board.total,2);assert.ok(board.rows.every(r=>!r.visitor&&!r.player));
});

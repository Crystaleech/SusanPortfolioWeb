// Run with node --test _tests/magnets.test.cjs. Only held/tapped keys advance play.
const {test} = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(require.resolve('../atelier/play/'+file), 'utf8');
const engine = read('jump/engine.js');
// Reuse the actual fixed-step engine without creating a canvas or changing game state.
const shared = engine.slice(engine.indexOf('function runner('), engine.indexOf('function finish('));
const bridge = new vm.Script(read('magnets.js') + '\n' + shared + '\n;({createPoleValley, move, runner})');
const noop = ()=>{};
const R=0, B=1;
function play(reduce=false, zh=true){
  let state, ending, caption;
  const input = new Set();
  const window = {PolePaint(s){
    state = s;
    return new Proxy({}, {get:()=>noop});
  }};
  const clamp=(n,l,r)=>Math.max(l,Math.min(n,r));
  const {createPoleValley,move,runner}=bridge.runInNewContext({window,tone:noop,dust:noop,clamp,cream:'#fff'});
  const game=createPoleValley({
    T:(cn,en)=>zh?cn:en,tone:noop,cinematic:noop,reduce,hint:s=>caption=s,
    portable:()=>false,touchMode:()=>false,held:k=>input.has(k),
    clamp,control:noop,runner,move,dust:noop,finish:s=>ending=s
  });
  game.reset();
  const actor=i=>state.pair[i];
  function wait(seconds){
    for(let i=0;i<Math.round(seconds*120)&&!ending;i++)game.step(1/120);
    game.draw()
  }
  function walk(i,x){
    const dir=Math.sign(x-actor(i).x);
    const key=i?(dir>0?'ArrowRight':'ArrowLeft'):(dir>0?'KeyD':'KeyA');
    input.add(key);
    for(let j=0;j<600 && (x-actor(i).x)*dir>13;j++)game.step(1/120);
    input.delete(key);
    wait(.42)
  }
  function jump(i,x){
    game.press(i?'ArrowUp':'KeyW');
    if(x!==undefined)walk(i,x);
    wait(.74)
  }
  function enter(){
    const n=state.scene;
    assert.ok(state.open,'No key in '+state.stageNames[n]+' / '+caption);
    game.press('Space');wait(1.35);
    if(n+1<state.stageNames.length)assert.equal(state.scene,n+1,'Could not enter gate in '+state.stageNames[n]);
    else {wait(2.4);assert.ok(ending)}
  }
  function meadow(){
    walk(R,206);walk(B,410);jump(B,560);walk(B,1160);
    // One magnet at the gate is not enough, even with the key.
    game.press('Space');wait(.8);
    assert.equal(state.scene,0);
    walk(R,1030);enter()
  }
  return {state,wait,walk,jump,enter,game,meadow,actor, get ending(){return ending}};
}

for(const [reduce,zh] of [[false,true],[true,false]]){
  test('clear all seven levels and replay ('+(reduce?'English, reduced motion':'Chinese')+')',()=>{
    const p=play(reduce,zh), {state,wait,walk,jump,enter,game,meadow,actor}=p;
    assert.equal(state.stageNames.length,7);
    meadow();
    for(const i of [B,R]){
      walk(i,333);jump(i,506);
      walk(i,595);jump(i,771);
      walk(i,840);jump(i,1019);walk(i,i?1160:1030)
    }
    enter();

    // A standing partner launches the other magnet above a normal jump.
    walk(B,604);walk(R,503);jump(R,645);
    assert.equal(actor(R).floor.y,301);
    walk(B,1160);walk(R,1030);enter();

    // Blue holds the switch. Red should ride from the creek to the high ledge.
    walk(B,836);walk(R,705);
    assert.equal(actor(R).floor.kind,'lift');
    assert.equal(actor(R).y,614);
    jump(B,951);wait(1.86);
    assert.equal(actor(R).y,383);
    jump(R,556);walk(B,1160);walk(R,825);jump(R,984);walk(R,1030);enter();

    // Jump for the key. Preserve momentum and land back on the moving deck.
    walk(B,427);wait(3.66-state.t);jump(B);
    assert.equal(actor(B).floor.kind,'lift');
    wait(5.8-state.t);walk(B,1160);
    wait(10.3-state.t);walk(R,427);wait(16.93-state.t);walk(R,1030);enter();

    walk(B,1060);jump(B,961);jump(B,865);
    walk(R,180);jump(R,265);jump(R,390);walk(R,431);jump(R,613);
    walk(B,1225);walk(R,1100);enter();

    walk(B,721);jump(B,878);walk(R,208);jump(R,356);
    walk(R,625);wait(.65);walk(B,1160);walk(R,1030);enter();
    assert.equal(p.ending,zh?'终于抱到你了':'At last, a hug');
    game.reset();
    assert.equal(state.scene,0);
    assert.equal(state.open,false)
  })
}

test('falling rewinds one player, retry restarts only the current puzzle',()=>{
  const {meadow,walk,jump,actor,wait,game,state}=play();
  meadow();
  walk(B,333);jump(B,506);walk(B,595);jump(B,771);
  assert.equal(state.open,true);
  walk(R,396);wait(.85);
  assert.equal(actor(R).floor.kind,'bank');
  assert.equal(actor(B).floor.kind,'step');
  assert.equal(state.open,true);
  game.reset();
  assert.equal(state.scene,1);
  assert.equal(state.open,false);
  assert.equal(actor(B).floor.kind,'bank')
});

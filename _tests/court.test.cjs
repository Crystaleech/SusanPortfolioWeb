// node --test _tests/court.test.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// Exercise the production generators and preview functions without the DOM or clock.
const source = fs.readFileSync(require.resolve('../atelier/play/court.js'), 'utf8');
const boundary = source.search(/\n    function next\(answer\)\s*\{/);
const previews = source.indexOf('    function unavailable(');
const endPreviews = source.indexOf('    let drag=null;', previews);
assert.ok(boundary > 0, 'Update the test bridge if the render boundary moves');
assert.ok(previews > boundary && endPreviews > previews, 'Update the preview boundary');
const engine = new vm.Script(source.slice(0, boundary) + source.slice(previews,endPreviews) + `
    function next(answer) { step = flow.next(answer).value; }
    return {
      start, next, required, plan, canPlay, count, cards,
      get step(){ return step; }, get round(){ return round; },
      get people(){ return people; }, get me(){ return me; },
      preview(key, picks){
        step={kind:'act'};
        me.hand=[cards[key]];
        selected=0;
        targets=[];
        picks.forEach(toggleTarget);
        return {message:message(), controls:actions()};
      },
      deal(source, key, targets){
        actor = source;
        source.hand = [cards[key]];
        flow = play({index:0, targets});
        next();
      }
    };
  };
})();
`, {filename:'court.js'});

function game(mode='intro', seed) {
  const math = Object.create(Math);
  math.random = seed === undefined ? () => .95 :
    () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2**32);
  const window = {};
  engine.runInNewContext({window, Math:math});
  const g = window.PocketGames.court({zh:true});
  g.start(mode);
  return g;
}

// Allow any number of presentation beats before the next player decision.
function decision(g, events=[]) {
  for (let i=0; g.step?.kind==='beat'; i++) {
    assert.ok(i < 1000, 'No decision reached');
    events.push(g.step);
    g.next();
  }
  return g.step;
}

test('guided round teaches targeting, exposure, defense, passing and countering', () => {
  const g = game('learn', 3);
  const [chancellor] = g.people;
  function respond(key, targets=[]) {
    assert.equal(decision(g).kind, key==='object' ? 'react' : 'act');
    assert.equal(g.required(), key);
    if (key==='pass') return g.next();
    const index = g.me.hand.findIndex(c=>c.key===key);
    assert.notEqual(index, -1);
    g.next({index, targets});
    decision(g);
  }
  decision(g);
  assert.equal(g.count(g.me, 1), 1);
  respond('whisper', [chancellor]);
  assert.equal(g.count(chancellor, 1), 1);
  respond('trial', [chancellor]);
  assert.equal(g.count(chancellor, 2), 1);
  assert.equal(chancellor.hp, 4, 'Exposure does not immediately cost HP');
  respond('seal');
  assert.equal(g.count(g.me, 0), 3);
  respond('pass');
  respond('object');
  assert.equal(g.step.kind, 'recap');
  assert.deepEqual(Array.from(g.people, p=>p.hp), [3,4,4,4]);
  assert.equal(g.count(g.me, 0), 3);
  assert.equal(g.count(chancellor, 2), 1, 'Exposure persists after the verdict');
  g.next();
  assert.equal(g.round, 2);
});

test('redirect excludes the caster and an objection sends the charge back', () => {
  const g = game();
  const [caster, rival, third, me] = g.people;
  me.hand = [g.cards.redirect];
  rival.hand = [g.cards.object];
  g.deal(caster, 'whisper', [me]);
  const react = decision(g);
  assert.equal(react.kind, 'react');
  assert.deepEqual(Array.from(react.list, p=>p.id), [rival.id, third.id]);
  g.next({index:0, targets:[rival]});
  const beats = [];
  assert.equal(decision(g, beats), undefined);
  assert.ok(beats.some(b=>b.source===me && b.card===g.cards.redirect && b.targets.includes(rival)));
  assert.ok(beats.some(b=>b.source===rival && b.card===g.cards.object && b.targets.includes(me)));
  assert.equal(g.count(me, 1), 1);
  assert.equal(g.count(rival, 1), 0);
});

test('Divide resolves two rivals separately and requires two living opponents', () => {
  const g = game();
  const [a,b,c,me] = g.people;
  a.guard = true;
  b.e = [1,2,2];
  assert.ok(g.canPlay(me, g.cards.divide));
  g.deal(me, 'divide', [a,b]);
  const beats=[];
  assert.equal(decision(g,beats),undefined);
  const results=beats.filter(b=>b.resolved);
  assert.deepEqual(results.map(b=>b.targets[0].id),[a.id,b.id]);
  assert.deepEqual(results.map(b=>b.effect),['guard','up']);
  assert.ok(results.every(b=>b.source===me && b.card===g.cards.divide));
  assert.equal(a.guard, false);
  assert.equal(g.count(a, 0), 3);
  assert.equal(g.count(b, 2), 3);
  assert.equal(g.count(c, 0), 3);
  b.hp = c.hp = 0;
  assert.ok(!g.canPlay(me, g.cards.divide));
});

test('a public hearing lets the player discard or accept exposure', () => {
  for (const skip of [false, true]) {
    const g = game();
    g.me.e = [1,0,0];
    g.me.hand = [g.cards.whisper];
    g.deal(g.people[0], 'hearing', []);
    assert.equal(decision(g).kind, 'discard');
    assert.equal(g.step.optional, true);
    g.next(skip ? {skip:true} : {index:0});
    assert.equal(decision(g), undefined);
    assert.equal(g.me.hand.length, Number(skip));
    assert.equal(g.count(g.me, 2), Number(skip));
  }
});

test('target selection requires two different rivals and previews each guard without spending it', () => {
  const g=game(), [a,b,,me]=g.people;
  a.guard=true;
  b.e=[1,2,2];
  for (const picks of [[a],[a,me],[a,a]]) {
    assert.doesNotMatch(g.preview('divide', picks).controls,/确认出牌/);
  }
  for (const picks of [[a,b],[b,a]]) {
    const {message,controls}=g.preview('divide', picks);
    assert.match(controls,/确认出牌/);
    assert.match(message.text,/左相 · 保护会挡下升级/);
    assert.match(message.text,/御史 · 流言 → 曝光/);
  }
  assert.equal(a.guard,true);
  assert.equal(g.count(b,1),1);
  me.guard=true;
  assert.match(g.preview('burn',[]).message.text,/仍然摸两张牌/);
});

test('seeded classic matches reach a valid ending, including when the player passes', () => {
  for (let seed=1; seed<=12; seed++) {
    const g = game('classic', seed);
    for (let i=0; decision(g).kind!=='ending'; i++) {
      assert.ok(i < 500, 'Stalled match for seed '+seed);
      assert.ok(['act','discard','react'].includes(g.step.kind));
      g.next(g.step.kind==='act' && seed%2 ? g.plan(g.me) : undefined);
    }
    assert.equal(g.step.ending, !g.me.hp ? 'fate' : g.me.hp===4 ? 'secret' : 'honour');
    if (g.me.hp) assert.equal(g.people.filter(p=>p.hp).length, 1);
  }
});

test('a settlement displays both reductions and a burn displays the cards drawn', () => {
  const g=game();
  g.me.e=[1,0,1];
  g.deal(g.me,'settle',[]);
  const moves=[];
  decision(g,moves);
  const settlement=moves.find(b=>b.resolved);
  assert.equal(settlement.effect,'down');
  assert.deepEqual(Array.from(settlement.marks[0].indices),[0,2]);
  assert.equal(settlement.msg.match(/流言 → 封存/g).length,2);
  g.deal(g.me,'burn',[]);
  decision(g,moves);
  const burn=moves.at(-1);
  assert.equal(burn.marks[0].delta,2);
  assert.equal(g.me.hand.length,2);
  assert.match(burn.msg,/摸 2 张牌/);
});

test('AI plays stay readable and only expose the number of cards discarded', () => {
  const g=game(),[source,target]=g.people;
  target.hand=[g.cards.seal];
  g.deal(source,'forge',[target]);
  const moves=[];
  decision(g,moves);
  const [announcement,resolution]=moves;
  assert.ok(announcement.ms>=1500 && resolution.ms>=1500);
  assert.equal(resolution.marks[0].delta,-1);
  assert.match(resolution.msg,/弃 1 张牌/);
  assert.doesNotMatch(resolution.msg,/封卷/);
});

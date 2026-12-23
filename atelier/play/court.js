// Tyrant's Court · browser adaptation of Assets/Scenes/Mode.unity.
// The pool mirrors ModeCardDatabase. As in ModeHandManager, every draw
// samples it with replacement. No faction draft or classic damage cards.
(() => {
  window.PocketGames ||= {};
  window.PocketGames.court = ({root, zh, tone, exit, detail}) => {
    const t = (cn, en) => zh ? cn : en;
    const categories = t(['弹劾','审理','掩护','反制','权谋'],['Accusation','Trial','Cover','Counter','Intrigue']);
    const stages = t(['封存','流言','曝光'],['Sealed','Rumor','Exposed']);
    const pool = [];
    const cards = {};
    function card(key, copies, kind, n, title, text, path) {
      cards[key] = {key, kind, n, title, text, path};
      for (let i=0;i<copies;i++) pool.push(cards[key]);
    }
    // n is the number of targets selected by hand. The remaining cards
    // resolve automatically, against their caster or a set of courtiers.
    card('whisper',3,0,1,t('耳语','Whisper Campaign'),t('让一条封存的证据变成流言。','Turn one Sealed piece of evidence into a Rumor.'),'M5 47Q9 14 36 13L60 8 53 25 34 30 49 31Q40 47 18 41L5 55 22 29Z');
    card('press',5,0,1,t('公之于众','Press Conference'),t('优先曝光一条流言。没有流言时，让一条封存变为流言。','Expose a Rumor. If there is none, turn one Sealed piece into a Rumor.'),'M4 32Q31 2 60 32Q31 62 4 32ZM19 32A13 13 0 1 0 45 32A13 13 0 1 0 19 32ZM31 21Q40 32 31 43Q23 32 31 21');
    card('divide',4,0,2,t('离间','Divide and Suspect'),t('选两名不同的臣子，各随机推进一条证据。','Choose two different courtiers. Each advances one random piece of evidence.'),'M9 5L27 19 29 52 8 31 15 29ZM54 5L37 19 35 52 56 31 48 29ZM32 3L34 30 32 62 30 30Z');
    card('forge',3,0,1,t('捏造罪证','Manufactured Evidence'),t('令目标弃一张牌或曝光一条流言。无牌时随机推进一条证据。','Discard a card or expose a Rumor. An empty hand advances one random piece instead.'),'M8 14L46 5 55 42 46 41 50 47 40 53 17 58ZM16 23L44 15 43 18 16 25ZM20 31L46 22 46 26ZM21 42L34 38 22 46Z');
    card('spot',2,0,0,t('众矢之的','Court Spotlight'),t('所有体力最高者各推进一条证据，本轮禁用掩护和反制。只要有人升级，你也升级一条证据。','All HP leaders advance a piece and lose Cover and Counter this round. If any advanced, advance one yourself.'),'M31 2L37 23 58 12 42 32 62 41 38 40 32 62 26 40 4 51 20 32 2 23 26 24Z');
    card('trial',4,1,1,t('密审','Closed Tribunal'),t('选择已有流言的臣子，曝光其中一条。','Choose a courtier with a Rumor. Expose one Rumor.'),'M5 18L32 5 59 18ZM12 21H20V46H12ZM28 21H36V46H28ZM44 21H52V46H44ZM7 48H57L60 55H4Z');
    card('hearing',4,1,0,t('公审','Public Hearing'),t('所有有流言的臣子依次选择弃一张牌或曝光一条流言。包括你自己。','Each courtier with a Rumor, including you, must discard one card or expose one Rumor.'),'M29 5H35V16L57 11 56 16 35 21V52L48 57H15L29 52V22L8 26 7 21 29 17ZM12 25L22 43H2ZM52 14L62 34H42Z');
    card('seal',9,2,0,t('封卷','Seal the Archive'),t('随机将自己的一条非封存证据退回上一级。','Reduce one random Rumor or Exposed piece by one step.'),'M13 25V18A19 16 0 0 1 51 18V25H56V54H8V25ZM20 25H44V17A12 10 0 0 0 20 17ZM32 31L27 37 30 40 28 47H36L34 40 37 37Z');
    card('burn',7,2,0,t('焚毁账册','Burn the Ledger'),t('随机推进自己一条证据，摸两张牌。证据总值为 6 时禁用。','Advance a random piece of your evidence, then draw two. Unavailable at six points.'),'M29 1Q59 30 45 32L56 24Q60 51 36 59Q45 44 31 32Q33 45 21 53Q1 45 12 18L19 31Q35 13 29 1Z');
    card('settle',5,2,0,t('私下和解','Quiet Settlement'),t('将一条曝光降为流言。若没有曝光，封存至多两条流言。','Reduce one Exposed piece to Rumor. If none are Exposed, seal up to two Rumors.'),'M12 6L28 22 20 29 27 37 21 44 29 52 20 58 6 40ZM52 6L36 22 44 29 37 37 43 44 35 52 44 58 58 40Z');
    card('guard',4,2,0,t('掌控舆论','Controlled Narrative'),t('下次行动前，抵消下一次证据推进。不可叠加。','Block the next advance before your next turn. Does not stack.'),'M6 11L32 4 58 11Q58 45 32 60Q6 45 6 11ZM15 17Q16 39 32 50V11Z');
    card('object',5,3,0,t('异议！','Objection!'),t('被指控时抵消效果。若遭嫁祸，将指控退回给嫁祸者。','Cancel an incoming effect. Against redirected blame, send it back to its last sender.'),'M12 9L32 23 52 9 40 31 55 54 32 39 9 54 24 31Z');
    card('redirect',6,3,1,t('嫁祸','Redirect Blame'),t('将指控转给另一名臣子，不能转给原出牌人。对方仍可反制。','Pass the effect to another courtier, excluding the original caster. They can respond.'),'M5 58Q5 16 36 16L36 3 62 24 36 44 36 30Q13 34 5 58Z');
    card('swap',3,4,1,t('偷梁换柱','Swap Dossiers'),t('将你最高的一条证据与目标最低的一条互换。','Exchange your most advanced evidence for the target’s least advanced piece.'),'M4 21L23 5V15H58V25H4ZM60 43L41 59V49H6V39H60Z');
    card('favour',4,4,0,t('博君一笑',"Monarch’s Entertainment"),t('本回合接下来若以指控造成曝光，摸二弃一。否则结束时你的一条封存变为流言。','After this, cause an exposure by accusation to draw two and discard one. Otherwise one of your seals becomes a Rumor at turn end.'),'M6 13L21 25L32 5 43 25 58 13 51 45H13ZM14 49H50V55H14ZM32 23L27 33 32 39 37 33Z');
    const pick = values => values[Math.floor(Math.random()*values.length)];
    const alive = () => people.filter(p=>p.hp>0);
    const others = who => alive().filter(p=>p!==who);
    const count = (p, stage) => p.e.filter(v=>v===stage).length;
    const sum = p => p.e[0]+p.e[1]+p.e[2];
    const draw = (p,n) => {for(let i=0;i<n;i++)p.hand.push(pick(pool));};
    const name = p => p===me ? t('你','You') : p?.name || t('君王','Lord');
    const history = [];
    const record = msg => {history.unshift({round,msg});history.length=Math.min(history.length,120)};

    // The bottom line of each card names its recipient, or the exact
    // condition that currently prevents the player from using it.
    const brief = {
      whisper:t('把一条封存的证据变成流言。','Turn one seal into a Rumor.'),
      press:t('有流言就曝光一条，否则散布流言。','Expose a Rumor, or start one if none exist.'),
      trial:t('让对手的一条流言曝光。','Expose one existing Rumor.'),
      divide:t('两人各有一条随机证据升一级。','Advance a random piece of evidence on each rival.'),
      forge:t('逼对手弃一张牌或曝光流言。无牌则证据升一级。','Force a discard or exposure. Empty hand advances evidence.'),
      spot:t('证据升一级，本轮不能自保。你也要承担风险。','Raise evidence and block defenses. You face a penalty too.'),
      hearing:t('有流言的人须弃一张牌或让流言曝光。','Each holder of a Rumor discards or exposes it.'),
      seal:t('随机把一条流言或曝光的证据降一级。','Lower one random Rumor or Exposed piece by one step.'),
      burn:t('自己一条证据升一级，换两张新牌。','Raise your evidence one step to draw two cards.'),
      settle:t('把一条曝光压回流言。没有曝光就平息两条流言。','Undo one exposure or, if none, clear up to two Rumors.'),
      guard:t('下次出牌前，挡住一次证据升级。','Block one advance before your next turn.'),
      object:t('挡下指控。若有人嫁祸给你，原样奉还。','Block a charge or return redirected blame.'),
      redirect:t('把针对你的指控转给另一名对手。','Pass an incoming charge to a different rival.'),
      swap:t('拿你最严重的证据，换对手最轻的那条。','Trade your worst evidence for their cleanest.'),
      favour:t('随后指控成功曝光，摸二弃一。否则自己添流言。','Expose by accusation this turn to draw two and discard one, or gain a Rumor.')
    };
    const recipient = c => ({
      divide:t('两名对手','Two rivals'),hearing:t('有流言的人','All with Rumors'),
      spot:t('体力最高者','All HP leaders'), trial:t('有流言的对手','Rival with Rumor'),
      object:t('被指控时','When targeted'),redirect:t('被指控时','When targeted')
    }[c.key] || (c.n ? t('一名对手','One rival'):t('自己','Yourself')));
    const leaders = ()=>alive().filter(p=>p.hp===Math.max(...alive().map(q=>q.hp)));
    const legal = (p,c) => others(p).filter(v=>{
      if(c.key==='trial')return count(v,1);
      if(c.key==='whisper')return count(v,0);
      if(c.key==='press')return sum(v)<6;
      return true;
    });
    function restriction(p,c){
      if(c.kind===3)return t('被指控时才能用','Reaction only');
      if(c.kind===2 && p.locked)return t('本轮禁用掩护','Cover blocked');
      if(c.key==='burn'&&sum(p)===6)return t('证据已满','At six points');
      if(c.key==='guard'&&p.guard)return t('已有保护','Already guarded');
      if(c.key==='favour'&&p.favour)return t('已立下承诺','Already pledged');
      if(['seal','settle'].includes(c.key)&&!sum(p))return t('没有要压下的证据','No evidence to clear');
      if(c.key==='hearing'&&!alive().some(q=>count(q,1)))return t('场上还没有流言','No Rumors in play');
      if(legal(p,c).length<c.n){
        if(c.key==='trial')return t('对手尚无流言','No rival has Rumors');
        if(c.key==='whisper')return t('对手没有封存证据','No seals left');
        if(c.key==='divide')return t('还需两名对手','Needs two rivals');
        return t('对手的证据已满','No room to advance');
      }
      return '';
    }
    const canPlay = (p,c) => !restriction(p,c);
    const beat = (msg, targets=[], card=null, ms=950, source=actor, note='') => ({kind:'beat',msg,targets,card,ms,source,note});
    const seat = (id,cn,en) => ({id,name:t(cn,en),hp:4,e:[0,0,0],hand:[],guard:false,locked:false,favour:false});
    let people, me, actor, round, direction, judging, flow, step, selected, targets, overlay, timer, remaining, last, fast=false, stopped=false;
    let guided, lesson, logLine, changed, order, lastPlay;
    const coaching = ()=>guided && round===1 && lesson>=0;
    const required = ()=> coaching() ? ['whisper','trial','seal','pass','object'][lesson] : null;
    const roundName = () => t('第 '+round+' 轮','Round '+round);
    const names = list => list.map(name).join(t('、',', '));
    const state = p => ({e:[...p.e],hp:p.hp,hand:p.hand.length,guard:p.guard,locked:p.locked,favour:p.favour});
    function start(mode='intro'){
      lastPlay=null;
      people=[seat(1,'左相','Chancellor'),seat(2,'御史','Censor'),seat(4,'太傅','Tutor'),seat(5,'你','You')];
      me=people[3];
      actor=null;
      round=1;
      guided=mode==='learn';
      lesson=guided?0:-1;
      logLine='';
      changed=[];
      direction=mode!=='classic'||Math.random()<.5?1:-1;
      order=direction===1?[people[2],me,people[0],people[1]]:[people[1],people[0],me,people[2]];
      history.length=0;
      overlay='';
      judging=false;
      if(mode==='classic') people.forEach(p=>draw(p,4));
      else {
        // The walkthrough is the actual opening round. These four hands
        // allow the first accusation, self-defense and counter to resolve
        // with the same dispatch code and state changes as a normal turn.
        const opening=[
          ['press','seal','guard','trial'],['whisper','seal','press','burn'],
          ['whisper','guard','seal','settle'],['whisper','trial','seal','settle']
        ];
        people.forEach((p,i)=>p.hand=opening[i].map(k=>cards[k]));
      }
      flow=match(mode==='intro');
      next();
    }
    function voice(msg){
      logLine=msg;
      record(msg);
    }
    function adjust(p, up=true, from=null){
      if(up && p.guard){p.guard=false;voice(name(p)+t('挡住了一次证据升级。',' blocked an advance.'));return false;}
      const indices=[0,1,2].filter(i=>from!==null ? p.e[i]===from : up?p.e[i]<2:p.e[i]>0);
      if(!indices.length)return false;
      const i=pick(indices),old=p.e[i];
      p.e[i]+=up?1:-1;
      voice(name(p)+' · '+stages[old]+' → '+stages[p.e[i]]);
      return true;
    }
    // Ministers evaluate public information only. One pressures the cleanest
    // rival, one finishes exposed enemies and the third restrains the leader.
    function priority(p,q,c) {
      const style=p.id===1 ? 6-sum(q) : p.id===2 ? 4-q.hp : q.hp;
      return style + (c.key==='press' && count(q,1)?5:0) +
        (c.key==='swap' ? 3*(2-Math.min(...q.e)):0) + (q.guard?-2:0) +
        (q.locked?1:0) - q.hand.length*.13 + Math.random()*.4;
    }
    function plan(p){
      let best=0, move=null;
      for (const [index,c] of p.hand.entries()){
        if(!canPlay(p,c)) continue;
        // Practice rivals spend just one move on recovering an exposure.
        // Otherwise a full defensive hand can erase every Rumor indefinitely.
        if(guided && p!==me && (c.kind===2 || c.key==='swap') &&
           (p.covered || !count(p,2))) continue;
        const rivals=legal(p,c).filter(q=>c.key==='whisper'?count(q,0)>0:sum(q)<6||c.key==='forge');
        const order=rivals.map(q=>[q,priority(p,q,c)]).sort((a,b)=>b[1]-a[1]).map(r=>r[0]);
        if (order.length<c.n)continue;
        const q=order[0], risk=count(p,2), rumor=count(p,1);
        const value={
          guard:p.guard?0:4, seal:risk?11:rumor?5:0, settle:risk?12:rumor?7:0,
          swap:q && Math.max(...p.e)>Math.min(...q.e)?13:0,
          trial:9,press:q && count(q,1)?8:5,divide:6,whisper:4,forge:3,
          hearing:rivals.some(v=>count(v,1)) && (!rumor || p.hand.length>=3)?5:0,
          spot:rivals.some(v=>v.hp>p.hp) && !risk?3:0,
          favour:!p.favour && rivals.some(v=>count(v,1)) && p.hand.some(a=>['trial','press'].includes(a.key))?14:0,
          burn:sum(p)<2 && p.hand.length<=4 ? 2:0
        }[c.key];
        if(value>best){best=value;move={index,targets:order.slice(0,c.n)};}
      }
      return move;
    }

    const toss = p => {
      const i=p.hand.findIndex(c=>['spot','burn','favour','hearing'].includes(c.key));
      return i<0?Math.floor(Math.random()*p.hand.length):i;
    };
    function* discard(p,n,msg,optional=false,seconds=30){
      const stopAt=p.hand.length-n;
      while(p.hand.length>stopAt){
        let i;
        if(p!==me || seconds<=0) i=toss(p);
        else {
          const answer=yield {kind:'discard',msg,n:p.hand.length-stopAt,optional,ms:seconds*1000};
          if (answer?.skip || (!answer && optional)) return false;
          i=answer?.index??toss(me);
          seconds=answer?.seconds??0;
        }
        p.hand.splice(i,1);
        voice(name(p)+t('弃了一张牌。',' discarded one card.'));
      }
      return true;
    }
    function* react(p,c){
      let sender=null;
      while(!p.locked){
        const list=others(p).filter(q=>q!==actor);
        const valid=v=>v.key==='object' || (v.key==='redirect'&& list.length);
        if(!p.hand.some(valid))break;
        let answer;
        if(p===me){
          answer=yield {kind:'react',msg:name(actor)+' · '+c.title,card:c,list,sender,ms:coaching()?0:30000};
          if(coaching())lesson=5;
          if(!answer) break;
        } else {
          if(Math.random()<(guided?.56:.23) || (p.guard && c.key!=='swap' && c.key!=='spot'))break;
          const index=p.hand.findIndex(valid);
          answer={index,targets:[pick(list)]};
        }
        const [reply]=p.hand.splice(answer.index,1);
        if(reply.key==='object'){
          yield beat(name(p)+' · '+reply.title+(sender?' → '+name(sender):''),sender?[sender]:[],reply,980,p);
          if(!sender){voice(name(p)+t('挡下了指控。',' blocked the charge.'));return null;}
          p=sender;
          sender=null;
        } else {
          sender=p;
          p=answer.targets[0];
          yield beat(name(sender)+' · '+reply.title+' → '+name(p),[p],reply,1080,sender);
        }
      }
      return p;
    }
    function* play({index,targets:chosen}){
      const [c]=actor.hand.splice(index,1);
      const k=c.key;
      const automatic=k==='spot'?leaders():k==='hearing'?alive().filter(p=>count(p,1)):chosen;
      const msg=name(actor)+' · '+c.title+(automatic.length?' → '+names(automatic):'');
      yield beat(msg,automatic,c,actor===me?490:1260,actor,brief[k]);
      if(k==='burn'){adjust(actor);draw(actor,2);return;}
      if(k==='guard'){actor.guard=true;voice(name(actor)+t('获得一次保护。',' gained one block.'));return;}
      if(k==='seal'){adjust(actor,false);return;}
      if(k==='settle'){
        if(!adjust(actor,false,2)){adjust(actor,false,1);adjust(actor,false,1);}
        return;
      }
      if(k==='favour'){actor.favour=true;voice(t('本回合须让流言曝光。','Expose a Rumor before turn end.'));return;}
      let advance=false;
      if(k==='spot'){
        const max=Math.max(...alive().map(p=>p.hp));
        chosen=alive().filter(p=>p.hp===max);
      }
      if(k==='hearing'){
        const j=people.indexOf(actor);
        chosen=people.slice(j).concat(people.slice(0,j)).filter(p=>p.hp);
      }
      for (const intended of chosen){
        if(k==='hearing'&&!count(intended,1))continue;
        const q=yield* react(intended,c);
        if(!q)continue;
        const old=count(q,2);
        if(k==='swap'){
          const i=actor.e.indexOf(Math.max(...actor.e)),j=q.e.indexOf(Math.min(...q.e));
          [actor.e[i],q.e[j]]=[q.e[j],actor.e[i]];
          voice(name(actor)+' ⇄ '+name(q)+' · '+t('交换证据','Evidence swapped'));
        }
        if(k==='hearing'||k==='forge'){
          const rumor=count(q,1)>0;
          if(!rumor && k==='hearing')continue;
          const hand=q.hand.length;
          const pay=hand && (!rumor || q===me || hand>=4 || Math.random()<(hand===3?.58:.45));
          if(pay && (yield* discard(q,1,c.title,rumor)))continue;
          adjust(q,true,k==='hearing'||hand?1:null);
        }
        if(k==='whisper')adjust(q,true,0);
        if(k==='press')adjust(q,true,count(q,1)?1:0);
        if(k==='trial')adjust(q,true,1);
        if(k==='divide')adjust(q);
        if(k==='spot'){if(adjust(q))advance=true;q.locked=true;}
        if (actor.favour && count(q,2)>old && !['divide','swap'].includes(k)){
          actor.favour=false;
          draw(actor,2);
          yield beat(name(actor)+' · '+cards.favour.title+' +2',[actor],cards.favour,700);
          yield* discard(actor,1,cards.favour.title);
        }
      }
      if (advance) adjust(actor);
    }

    function* turn(p){
      actor=p;
      p.guard=false;
      p.covered=false;
      const n=2+sum(p);
      if(guided && round===1){
        p.hand.push(...(p===me?[cards.object,cards.press,cards.guard]:[cards.divide,cards.favour]));
      }else draw(p,n);
      const summary=t('基础 2 张，证据共 '+sum(p)+' 点，再摸 '+sum(p)+' 张。','Two base cards + '+sum(p)+' evidence points.');
      if(p===me)logLine='';
      if(p===me || !coaching()) yield beat((p===me?t('你的回合','Your turn'):name(p))+' · '+t('摸 '+n+' 张牌','Draw '+n),[],null,p===me?1150:500,p,p===me?summary:'');
      let plays=0;
      while(p.hand.length){
        let action;
        if(p===me){
          action=yield {kind:'act'};
        }else if(guided && round===1){
          if(plays)break;
          action={index:0,targets:[p===people[1]?people[2]:me]};
        }else{
          if(guided && plays>=3)break;
          action=plan(p);
        }
        if(!action)break;
        const before=people.map(state),c=p.hand[action.index];
        logLine='';
        if(c.kind===2 || c.key==='swap')p.covered=true;
        yield* play(action);
        plays++;
        if(p===me&&coaching())lesson++;
        const updates=changes(before);
        if(updates){
          yield beat(updates,changed,null,coaching()?1480:980,p,name(p)+' · '+c.title);
          logLine=updates;
        }
      }
      if(p===me && coaching())lesson=4;
      if(p.favour){p.favour=false;adjust(p,true,0);}
      if(p.hand.length>5)yield* discard(p,p.hand.length-5,t('回合结束，最多留 5 张牌','Keep five cards at turn end'),false,90);
    }
    function changes(before){
      const items=[];
      changed=[];
      people.forEach((p,i)=>{
        const old=before[i];
        const diffs=[];
        for(let j=0;j<3;j++)if(old.e[j]!==p.e[j])diffs.push(stages[old.e[j]]+' → '+stages[p.e[j]]);
        if(old.guard!==p.guard)diffs.push(p.guard?t('获得保护','Guarded'):t('挡下一次升级','Blocked'));
        if(old.locked!==p.locked)diffs.push(t('本轮禁用掩护和反制','Defenses locked'));
        if(diffs.length){items.push(name(p)+' · '+[...new Set(diffs)].join(' / '));changed.push(p);}
      });
      return items.join('　')||logLine;
    }
    function* match(intro=false){
      if(intro)yield {kind:'intro'};
      while(true){
        people.forEach(p=>p.locked=false);
        const queue=order.filter(p=>p.hp);
        for(const p of queue)yield* turn(p);
        actor=null;
        judging=true;
        yield beat(t('君王审判',"Lord’s Verdict"),[],null,1320,null,t('每条曝光扣 1 点体力。封存和流言不扣体力。','Lose 1 HP per Exposed piece. Rumors and seals are safe.'));
        for(const p of queue){
          const wound=count(p,2);
          const old=p.hp;
          p.hp=Math.max(0,p.hp-wound);
          const verdict=t(name(p)+(wound?'有 '+wound+' 条曝光，扣 '+wound+' 点体力。':'没有曝光，体力不变。'),
            name(p)+' · '+(wound?wound+' exposed, −'+wound+' HP':'No exposure, safe.'));
          yield beat(verdict,[p],null,wound?1150:460,null,p.hp?t('体力 ','HP ')+old+' → '+p.hp:t('体力归零，出局。','Eliminated.'));
        }
        if(!me.hp || alive().length===1){
          yield {kind:'ending',ending:!me.hp?'fate':me.hp===4?'secret':'honour'};
          return;
        }
        if(coaching())yield {kind:'recap'};
        judging=false;
        logLine='';
        round++;
      }
    }
    function next(answer){
      const prior=root.querySelectorAll('.tc-hand .tc-plaque').length;
      const fromHand=root.querySelector('.tc-selected')?.getBoundingClientRect();
      selected=-1;
      targets=[];
      step=flow.next(answer).value;
      if(step.card)lastPlay=step.card;
      remaining=step.ms??0;
      last=performance.now();
      if(step.msg)record(step.msg);
      const hz=step.kind==='ending'?131:judging?147:step.kind==='react'?494:step.card?330:220;
      tone(hz,.12,.023);
      if(step.kind==='ending')chime();
      render();
      if(step.kind==='intro'||step.kind==='ending'||document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
      // Mirror Mode's short flights. Never move the hit boxes during a player's turn.
      if(step.kind==='beat'&&step.card){
        const i=people.indexOf(step.source);
        const origin=(step.source===me&&fromHand)||root.querySelector('.tc-s'+i)?.getBoundingClientRect();
        const dest=root.querySelector('.tc-face');
        if(origin&&dest){
          const rect=dest.getBoundingClientRect();
          const x=origin.x+origin.width/2-rect.x-rect.width/2,y=origin.y+origin.height/2-rect.y-rect.height/2;
          dest.animate([{transform:'translate('+x+'px,'+y+'px) scale(.28)',opacity:.2},{transform:'none',opacity:1}],{duration:fast?95:220,easing:'cubic-bezier(.2,.7,.36,1)'});
        }
      }
      if(me.hand.length>prior){
        const origin=root.querySelector('.tc-pile')?.getBoundingClientRect();
        const board=root.querySelector('.tc-board');
        if(origin&&board){
          const list=[...root.querySelectorAll('.tc-plaque')].slice(prior);
          list.forEach((node,i)=>{
            const rect=node.getBoundingClientRect();
            if(rect.right<0||rect.left>innerWidth)return;
            const f=node.cloneNode(true);
            f.removeAttribute('data-do');f.removeAttribute('data-index');f.setAttribute('aria-hidden','true');f.inert=true;
            Object.assign(f.style,{position:'fixed',zIndex:6,pointerEvents:'none',left:rect.x+'px',top:rect.y+'px',width:rect.width+'px',height:rect.height+'px'});
            board.append(f);
            const x=origin.x+origin.width/2-rect.x-rect.width/2,y=origin.y+origin.height/2-rect.y-rect.height/2;
            const flight=f.animate([{transform:'translate('+x+'px,'+y+'px) scale(.18)'},{transform:getComputedStyle(node).transform}],{delay:fast?0:i*38,duration:fast?85:220,easing:'ease-out',fill:'backwards'});
            node.style.opacity='0';
            flight.onfinish=()=>{node.style.opacity='';f.remove()};
          });
        }
      }
    }
    const bells=new Set();
    function chime(){
      const notes={fate:[196,147,98],honour:[262,330,392,523],secret:[330,494,660,988,1320]};
      notes[step.ending].forEach((hz,i)=>{
        const timer=setTimeout(()=>{
          if(!stopped && step?.kind==='ending')tone(hz,.64,.035/(1+i*.22));
          bells.delete(timer);
        },420+i*315);
        bells.add(timer);
      });
    }
    function pulse(){
      const now=performance.now(),dt=Math.min(250,now-last);
      last=now;
      if(stopped || !step.ms || overlay || document.hidden)return;
      remaining-=dt*(fast && step.kind==='beat'?4:1);
      if(remaining<=0){next();return;}
      const time=root.querySelector('.tc-time');
      if(time)time.textContent=Math.ceil(remaining/1000)+'s';
      const bar=root.querySelector('.tc-timer i');
      if(bar)bar.style.transform=`scaleX(${Math.max(0,remaining/step.ms)})`;
    }

    // One availability function drives the text on each card, target
    // highlighting and the confirm button, including the practice turn.
    function unavailable(c){
      if(step.kind==='discard')return '';
      if(step.kind==='react'){
        if(c.kind!==3)return t('只能打反制牌','Counters only');
        if(c.key==='redirect'&&!step.list.length)return t('没有嫁祸对象','No third party');
      }else if(step.kind==='act'){
        const reason=restriction(me,c);
        if(reason)return reason;
      }else return t('等待行动','Waiting');
      if(required() && required()!==c.key){
        return required()==='pass'?t('练习结束回合','End your turn'):t('跟随引导','Guided turn');
      }
      return '';
    }
    const canChoose=c=>c&&!unavailable(c);
    function possible(c){
      if(!canChoose(c)||!c.n||step.kind==='discard')return [];
      if(step.kind==='react')return step.list;
      if(coaching())return [people[0]];
      return legal(me,c);
    }
    const namesFor=c=> c.key==='spot'?leaders():c.key==='hearing'?alive().filter(p=>count(p,1)):c.n?targets:[me];
    const hpRisk = p=> count(p,2)?t('审判 −'+count(p,2),'Verdict −'+count(p,2)):t('本轮安全','Safe');
    function forecast(c,p){
      if(!p)return '';
      const rumor=count(p,1),risk=count(p,2);
      if(p.guard&&['whisper','trial','press','divide','burn'].includes(c.key))return t('保护会挡下这次升级。','Guard will block this advance.');
      switch(c.key){
        case 'whisper':return t('封存 → 流言。这一步不会扣体力。','Sealed → Rumor. No damage yet.');
        case 'trial':case 'press':
          return rumor?t('流言 → 曝光。若审判前没压下去，'+name(p)+'将失去 '+(risk+1)+' 点体力。','Rumor → Exposed. '+name(p)+' will lose '+(risk+1)+' HP at verdict unless covered.'):
            t('对方还没有流言，先把一条封存变成流言。','No Rumors yet. Start one from a seal.');
        case 'settle':return risk?t('曝光 → 流言。预计少扣 1 点体力。','Exposed → Rumor. Prevent 1 HP loss.'):
          t('可平息 '+Math.min(rumor,2)+' 条流言，避免对手继续曝光。','Seal '+Math.min(rumor,2)+' Rumor(s) before a rival exposes them.');
        case 'seal':
          if(!risk)return t('流言 → 封存。对手要重新散布流言。','Rumor → Sealed. Rivals must start a new Rumor.');
          return rumor?t('随机压低一条。若选中曝光，审判时少扣 1 点体力。','Lower a random piece. Reducing an exposure saves 1 HP.'):t('曝光 → 流言。预计少扣 1 点体力。','Exposed → Rumor. Prevent 1 HP loss.');
        case 'swap':{
          if(step.kind==='react'&&c.key==='swap')return t('对方会用他最严重的证据换走你最轻的那条。','They swap their worst evidence for your cleanest.');
          const a=Math.max(...me.e),b=Math.min(...p.e);
          return t('你的「'+stages[a]+'」换'+name(p)+'的「'+stages[b]+'」。','Trade your '+stages[a]+' for '+name(p)+'’s '+stages[b]+'.')+
            (a===b?t('交换后没有变化。',' No change.'):a<b?t('这会让你的处境更危险。',' You take the risk.'):t('你的处境会更安全。',' Your position improves.'));
        }
        case 'divide':return t('两人各升一级。有流言就可能曝光。','Both advance one step. A Rumor might be exposed.');
        case 'forge':return p.hand.length?rumor?t('对方可选择弃一张牌保住流言。','They may discard one card to avoid exposure.'):t('对方没有流言，必须弃一张牌。','No Rumor. They must discard one card.'):t('对方无牌可弃，随机一条证据升一级。','No cards. A random piece advances.');
        case 'burn':return rumor?t('你已有流言，摸牌可能让它曝光。','You have a Rumor. Drawing may expose it.'):t('你会多一条流言，并立刻摸两张牌。','Gain a Rumor and draw two cards.');
        case 'redirect':return t('将「'+step.card.title+'」转给'+name(p)+'，对方也能反制。','Pass '+step.card.title+' to '+name(p)+'. They can counter.');
        default:return c.text;
      }
    }
    function hint(){
      const risk=count(me,2);
      const proposal=plan(me);
      const attack=proposal?me.hand[proposal.index]:null;
      if(risk){
        const guard=['settle','swap','seal'].find(k=>me.hand.includes(cards[k])&&canPlay(me,cards[k])&&(k!=='swap'||others(me).some(q=>Math.min(...q.e)<2)));
        if(guard)return t('你有 '+risk+' 条曝光。先用「'+cards[guard].title+'」自保。','You have '+risk+' exposed. Try '+cards[guard].title+' to defend yourself.');
      }
      const trial=me.hand.find(c=>['trial','press'].includes(c.key)&&canPlay(me,c));
      const vulnerable=others(me).find(p=>count(p,1)&&!p.guard);
      if(trial&&vulnerable)return t(name(vulnerable)+'身上有流言，试试用「'+trial.title+'」让它曝光。',name(vulnerable)+' has a Rumor. Try '+trial.title+' to expose it.');
      if(attack)return t('可以试试「'+attack.title+'」'+(proposal.targets.length?'，对付'+names(proposal.targets):'')+'。也可以留牌。','Try '+attack.title+(proposal.targets.length?' on '+names(proposal.targets):'')+', or keep your cards.');
      return t('可以保留手牌，结束回合。反制牌要等别人指控你时用。','End your turn to keep your cards. Counters are for incoming charges.');
    }
    function guide(){
      const c=cards[required()];
      const info=t([
        ['先散布流言','点下方「耳语」，给左相添一条流言。太傅刚才也对你用了这招。'],
        ['再让流言曝光','点「密审」，把左相的流言变成曝光。每轮审判都会扣他 1 点体力。'],
        ['轮到自己脱身了','你身上也有一条流言。用「封卷」把它压下去，让对手无从下手。'],
        ['先留几张牌','点「结束回合」。把「异议！」留在手里，等对手指控你时再用。'],
        ['左相要反击了','他要给你添一条流言。点「异议！」挡下这次指控。']
      ],[
        ['Start a Rumor','Pick Whisper Campaign below. Spread a Rumor about the Chancellor, just as the Tutor did to you.'],
        ['Expose the Rumor','Use Closed Tribunal on the Chancellor. Exposure costs him 1 HP at every verdict.'],
        ['Protect yourself','You have a Rumor too. Use Seal the Archive to clear it.'],
        ['Save a Counter','End your turn. Keep Objection! in hand to block a charge.'],
        ['Counter the Chancellor','He wants to start a Rumor about you. Select Objection! to stop him.']
      ])[lesson];
      return {title:info[0],text:info[1],tag:t('首轮引导 ','Guided turn ')+(lesson+1)+'/5',c};
    }
    function message(){
      const c=me.hand[selected];
      if(step.kind==='beat')return {title:step.msg,text:step.note,card:step.card};
      if(step.kind==='recap')return {
        title:t('左相失去了 1 点体力','The Chancellor lost 1 HP'),
        text:t('曝光的证据不会自动消失。接下来由你决定怎么出牌。让三位对手都出局，你就赢了。','Exposure carries over. Take charge from here and outlast all three rivals.'),
        tag:t('第一轮审判结束','First verdict complete')
      };
      if(step.kind==='discard')return {
        title:t('还要弃 '+step.n+' 张牌','Discard '+step.n+' more'),
        text:c?t('确定弃掉「'+c.title+'」？不会触发牌面效果。','Discard '+c.title+' without playing it?'):
          step.optional?t('点一张手牌弃掉，或保留手牌，让一条流言曝光。','Pick a card to discard, or keep it and expose a Rumor.'):t('点选一张不打算留的牌，再确认弃牌。','Select a card you do not want to keep, then confirm.'),
        tag:step.msg
      };
      if(c){
        if(!canChoose(c))return {title:c.title+' · '+unavailable(c),text:c.text};
        const ready=targets.length===c.n;
        const targetList=namesFor(c);
        const info=ready?forecast(c,targetList[0]):coaching()?t('点左侧亮起的「左相」，预览后再出牌。','Choose the highlighted Chancellor on the left, then confirm.'):
          t('点选亮起的'+(c.n===2?'两名不同的':'一名')+'对手。'+brief[c.key],'Pick '+(c.n===2?'two different rivals':'a rival')+'. '+brief[c.key]);
        return {title:c.title+(ready && (c.n||['hearing','spot'].includes(c.key))?' → '+names(targetList):''),
          text:info,tag:ready?t('出牌预览','Preview'):t('选择目标 ','Select target ')+(targets.length+1)+'/'+c.n};
      }
      if(coaching())return guide();
      if(step.kind==='react')return {
        title:(step.sender?name(step.sender):name(actor))+t('对你打出「'+step.card.title+'」',' targets you with '+step.card.title),
        text:forecast(step.card,me)+' '+t('点亮起的反制牌应对。','Choose a lit Counter to respond.'),tag:t('反制机会','Respond')
      };
      step.advice ||= hint();
      return {title:t('你的回合','Your turn'),text:step.advice,tag:logLine||t('可连续出牌，回合结束最多留 5 张','Play freely. Keep up to five cards.')};
    }

    const button = (key,label,main=false)=>`<button type="button" class="tc-btn ${main?'tc-main':''}" data-do="${key}">${label}</button>`;
    function actions(){
      const c=me.hand[selected];
      if(step.kind==='recap')return button('begin',t('继续对局','Continue'),true);
      if(step.kind==='beat')return '';
      const discard=step.kind==='discard';
      let html='';
      if(c)html+=button('cancel',t('取消选择','Cancel'));
      if(!c && step.kind==='act' && (!coaching() || required()==='pass')){
        const trim=me.hand.length-5;
        html+=button('pass',trim>0?t('结束回合，弃 '+trim+' 张','End turn & discard '+trim):t('结束回合','End turn'),required()==='pass'||!me.hand.some(canChoose));
      }
      if(!c&&step.kind==='react'&&!coaching())html+=button('pass',t('放弃反制','Pass'));
      if(!c&&step.optional)html+=button('skip',t('让流言曝光','Take exposure'));
      if(canChoose(c) && (discard||targets.length===c.n))html+=button('commit',discard?t('确认弃牌','Discard'):step.kind==='react'?t('确认反制','Counter'):t('确认出牌','Play card'),true);
      return html;
    }
    function modal(){
      if(!overlay)return '';
      const copy=t([
        ['怎么赢？','你和三位臣子各有 4 点体力。用手牌揭发对手，保护自己。体力归零就出局，最后活着的那个人获胜。右下角是你。红格代表体力，旁边的小黑框标着对手的手牌数。君王只在轮末审判，不能对他出牌。'],
        ['看懂三条证据','每人有三条证据，分别计算。封存（0）升一级成为流言（1），再升一级就会曝光（2）。每条曝光在每轮审判时扣 1 点体力。'],
        ['举个例子','左相有一条流言、两条封存。对他打「密审」，流言就会曝光。如果他没有把它压下去，审判时体力会从 4 降到 3。下一轮证据还在，还会再扣。'],
        ['怎样出牌？','点手牌，再按提示点对手，确认后才出牌。每回合可以连续出牌。每人开局摸 4 张，每次轮到自己时摸 2 张，再按三条证据的总点数多摸牌。结束时最多留 5 张。'],
        ['有人指控我怎么办？','用「异议！」挡下指控，或用「嫁祸」转给另一名对手。对方提出异议，指控就会回到你身上。反制限时 30 秒，超时视为放弃。'],
        ['首局和常规对局','首局第一轮用固定手牌练习，之后自由出牌，对手每回合最多主动出三张，其中至多一次自保。常规对局随机发牌，对手也可连续出牌。']
      ],[
        ['How do I win?','Four courtiers start with 4 HP each. Expose your rivals and protect yourself. At zero HP you are out. Be the last survivor. You sit at bottom right. Red squares show HP. The numbers beside your rivals show hand size. The Lord judges at round end. He is never a target.'],
        ['Read the evidence','Three independent pieces per player. Sealed (0) → Rumor (1) → Exposed (2). Each Exposed piece costs 1 HP at every verdict.'],
        ['Example','The Chancellor has one Rumor. Use Closed Tribunal on him. Unless he covers it, the exposure takes him from 4 HP to 3. It remains next round.'],
        ['Play a turn','Pick a card, choose targets if needed, then confirm. You can play multiple cards. Start with four. Each turn, draw two plus your evidence points. Keep up to five at turn end.'],
        ['Respond to a charge','Use Objection! to block or Redirect Blame to send the charge on. If they object, it comes back to you. You have 30 seconds to counter, then you pass.'],
        ['Guided & classic','Guided play uses fixed opening hands for one teaching round, then you play freely and rivals play up to three cards a turn, at most one in defense. In classic, hands are random and rival turns are unrestricted.']
      ]);
      const body=overlay==='log'?history.map(h=>`<p>${h.round}　${h.msg}</p>`).join('')||t('尚未开局','No moves yet'):
        copy.map(([head,txt])=>`<h4>${head}</h4><p>${txt}</p>`).join('');
      return `<div class="tc-veil"><div class="tc-dialog" role="dialog" aria-modal="true"><h3>${overlay==='log'?t('朝堂记录','Court record'):t('对局规则','How to play')}</h3><div>${body}</div>${button('close',t('返回','Back'),true)}</div></div>`;
    }
    // Unity Mode's five seats. The Lord uses the same moon as the
    // courtiers, but the gold tab replaces the evidence controls.
    function courtier(p,i,options){
      const mine=p===me, lord=!p, title=lord?t('君王','Lord'):name(p);
      const target=!lord&&options.includes(p), chosen=targets.includes(p);
      const hit=step.targets?.includes(p);
      const active=lord?judging:actor===p;
      const health=lord?4:p.hp;
      const buffs=lord?[]:[p.guard?t('保护','Guard'):'',p.locked?t('禁掩护和反制','Locked'):'',p.favour?t('待邀功','Favor'):''].filter(Boolean);
      const labels=lord?'':p.e.map(v=>`<i class="tc-v${v}"><span>${stages[v]}</span><b>${v}</b></i>`).join('');
      const hp=`<span class="tc-hp" aria-label="${t('体力 ','HP ')}${health}/4">${[1,2,3,4].map(n=>'<i class="'+(n<=health?'tc-alive':'')+'"></i>').join('')}</span>`;
      const status=!health?t('已出局','Out'):chosen?t('已选中','Selected'):target?t('选为目标','Choose'):buffs.join(' · ');
      const cls=`tc-seat tc-s${i} ${active?'tc-turn':''} ${target?'tc-legal':''} ${chosen||hit?'tc-target':''} ${health?'':'tc-dead'}`;
      const tag=mine||lord?'div':'button';
      const attrs=tag==='div'?'':`type="button" data-do="seat" data-seat="${i}" ${target?'':'disabled'}`;
      const countText=lord?0:step.kind==='intro'?0:p.hand.length;
      const desc=lord?t('君王，轮末审判','Lord, judges at round end'):title+t('，体力 ', ', HP ')+health+'/4 · '+p.e.map(v=>stages[v]).join(' · ')+t('，手牌 ', ', Hand ')+countText+' · '+hpRisk(p);
      return `<${tag} class="${cls}" ${attrs} title="${desc}" aria-label="${desc}">
        <span class="tc-name">${title}</span>
        ${labels?'<span class="tc-proof">'+labels+'</span>':''}
        ${hp}
        ${!mine?'<span class="tc-count" title="'+t('手牌','Cards in hand')+'">'+countText+'</span>':''}
        ${status?'<span class="tc-status">'+status+'</span>':''}
      </${tag}>`;
    }
    function seats(options){
      return [courtier(people[0],0,options),courtier(people[1],1,options),
        courtier(null,4,options),courtier(people[2],2,options),courtier(me,3,options)].join('');
    }
    function hand(){
      const n=me.hand.length, fan=n<=7;
      return `<div class="tc-deck ${fan?'tc-fan':'tc-stack'}" style="--cards:${Math.max(1,n)}"><div class="tc-hand">${me.hand.map((c,i)=>{
        const blocked=unavailable(c), focus=coaching()&&!blocked&&c.key===required()&&selected===-1;
        const label=step.kind==='discard'?t('点选弃置','Discard'):step.kind==='beat'||step.kind==='recap'||coaching()?recipient(c):blocked||recipient(c);
        const a=fan&&n>1?(i/(n-1)-.5)*Math.min(8,n*1.6):0;
        const raised=selected===i;
        return `<button type="button" data-do="select" data-index="${i}" aria-pressed="${raised}" aria-label="${c.title} · ${label} · ${c.text}" style="--tilt:${a}deg;--sag:${a*a*.105}%" class="tc-plaque tc-k${c.kind} ${raised?'tc-selected':''} ${blocked?'tc-inert':''} ${focus?'tc-suggest':''}" ${step.kind==='beat'||step.kind==='recap'?'disabled':''}>
          <strong class="${!zh&&(c.key==='favour'||c.key==='forge')?'tc-long-name':''}">${c.title}</strong><span class="tc-use">${brief[c.key]}</span><small>${focus?t('点这张','Pick this'):label}</small>
        </button>`;
      }).join('')||'<span class="tc-empty">'+t('手中已无牌','No cards left')+'</span>'}</div>
      <button class="tc-nav tc-prev" aria-label="${t('上一张','Previous card')}" data-do="prev">‹</button>
      <button class="tc-nav tc-next" aria-label="${t('下一张','Next card')}" data-do="next">›</button></div>`;
    }
    function face(c){
      return `<div class="tc-face tc-k${c.kind} ${c.text.length>(zh?30:83)?'tc-dense':''}"><small>${categories[c.kind]} · ${recipient(c)}</small><strong>${c.title}</strong><span>${c.text}</span></div>`;
    }
    function pile(){
      const c=me.hand[selected]||step.card||lastPlay;
      return c?face(c):'<div class="tc-resting"></div>';
    }
    function showHandCard(el){
      const tray=root.querySelector('.tc-display');
      if(!tray||overlay||judging||step.kind==='beat'||(selected>=0&&canChoose(me.hand[selected])))return;
      const card=el&&me.hand[+el.dataset.index];
      tray.innerHTML=card?face(card):pile();
    }
    function inspect(event){
      const el=event.target.closest('[data-index]');
      if(!el||el.disabled||el.contains(event.relatedTarget)||event.pointerType==='touch')return;
      const leaving=event.type==='pointerout'||event.type==='focusout';
      showHandCard(leaving?null:el);
    }
    function controls(){
      return `<div class="tc-bar"><b>${roundName()}</b>${button('speed',fast?'4×':'1×')}
        <div>${coaching()?button('free',t('跳过引导','Skip tips')):''}${button('help',t('规则','Rules'))}</div>
      </div>
      <button type="button" class="tc-pile" data-do="log" title="${t('查看出牌记录','View history')}"><span><i></i><i></i><i></i></span>${t('出牌记录','History')}</button>`;
    }
    function introduction(){
      return `<div class="tc tc-board tc-prologue">
        ${seats([])}
        <div class="tc-opening-title"><h2>${t('朝堂之上','Tyrant’s Court')}</h2>
        <p>${t('四位大臣，只有一人能留到最后。','Four courtiers. Only one will survive.')}</p></div>
        <div class="tc-briefing">
          <div><div class="tc-example"><span>${stages[0]} 0</span> → <span>${stages[1]} 1</span> → <span>${stages[2]} 2</span></div>
          <p>${t('你坐在右下角。先用「耳语」散布流言，再用「密审」曝光罪证。每轮审判时，每条曝光扣 1 点体力。体力归零就出局。','You sit at the bottom right. Use Whisper Campaign to start a Rumor and Closed Tribunal to expose it. Each exposure costs 1 HP at each verdict. At zero, you are out.')}</p></div>
          <div class="tc-actions">${button('learn',t('跟着打一局','Guided game'),true)}${button('begin',t('常规对局','Classic game'))}${button('help',t('查看规则','Rules'))}</div>
        </div>${modal()}</div>`;
    }
    function ending(){
      const e=step.ending;
      const lines={
        fate:[t('身败名裂','Disgrace'),t('最后一道奏折落下，你再也没有走出这座大殿。','The final petition falls. You never leave the hall.')],
        secret:[t('滴水不漏','Unscathed'),t('三人接连倒下。君王翻遍卷宗，竟没能治你一次罪。','Three courtiers fall. The Lord finds no charge against you.')],
        honour:[t('独得圣宠','Royal Favor'),t('群臣散尽，御前只剩下你一人的位子。','The hall falls silent. Yours is the only seat left.')]
      };
      const [title,line]=lines[e];
      const result=e==='fate'?t('败北','Defeat'):e==='secret'?t('隐藏结局 · 无伤获胜','Secret victory'):t('获胜','Victory');
      return `<div class="tc tc-ending tc-${e}">
        <div class="tc-art"></div><div class="tc-curtain"></div>
        <div class="tc-endcopy"><p>${roundName()}　·　${result}　·　${t('剩余体力 ','HP ')+me.hp}/4</p>
        <h2>${title}</h2><p>${line}</p><div class="tc-actions">${button('again',t('再来一局','Play again'),true)}${button('detail',t('设计记录','Design notes'))}${button('exit',t('回到标题','Title screen'))}</div></div></div>`;
    }

    function refreshArrows(){
      const hand=root.querySelector('.tc-hand');
      if(!hand)return;
      root.querySelector('.tc-prev').hidden=hand.scrollLeft<=2;
      root.querySelector('.tc-next').hidden=hand.scrollWidth-hand.clientWidth-hand.scrollLeft<=2;
    }
    function render(){
      if(step.kind==='intro'){root.innerHTML=introduction();return;}
      if(step.kind==='ending'){root.innerHTML=ending();return;}
      const chosen=me.hand[selected],options=possible(chosen);
      const prior=root.querySelector('.tc-hand')?.scrollLeft||0;
      const info=message();
      const clock=step.ms&&step.kind!=='beat',multi=step.kind==='beat'&&info.title.length>(zh?24:52);
      root.innerHTML=`<div class="tc tc-board ${judging?'tc-judge':''}" data-phase="${step.kind}">
        ${controls()}${seats(options)}
        <div class="tc-message ${multi?'tc-long':''}" aria-live="polite">
          ${info.tag||clock?`<div class="tc-caption">${info.tag||''} ${clock?`<span class="tc-time">${Math.ceil(remaining/1000)}s</span>`:''}</div>`:''}
          <h3>${info.title}</h3>${info.text?`<p>${info.text}</p>`:''}
        </div>
        <div class="tc-display">${judging?'<div class="tc-judgement"></div>':pile()}</div>
        <div class="tc-actions tc-decide">${actions()}</div>
        ${clock?'<div class="tc-timer"><i style="transform:scaleX('+remaining/step.ms+')"></i></div>':''}
        ${hand()}${modal()}
      </div>`;
      const row=root.querySelector('.tc-hand');
      row.scrollLeft=prior;
      if(row.scrollWidth>row.clientWidth+2 && selected===-1 && (coaching() || step.kind==='react')){
        const focus=row.querySelector('.tc-suggest')||row.querySelector('.tc-plaque:not(.tc-inert)');
        if(focus)row.scrollLeft=focus.offsetLeft-row.clientWidth/2+focus.clientWidth/2;
      }
      row.addEventListener('scroll',refreshArrows,{passive:true});
      refreshArrows();
    }
    function click(e){
      const el=e.target.closest('[data-do]');
      if(!el || stopped || el.disabled)return;
      const {do:action,index,seat}=el.dataset;
      if(overlay && action!=='close')return;
      switch(action){
        case 'help':case 'log':overlay=action;break;
        case 'close':overlay='';break;
        case 'free':lesson=-1;selected=-1;targets=[];break;
        case 'speed':fast=!fast;el.textContent=fast?'4×':'1×';return;
        case 'prev':case 'next':{
          const hand=root.querySelector('.tc-hand');
          hand.scrollBy({left:(action==='next'?1:-1)*Math.max(130,hand.clientWidth*.75),behavior:'smooth'});
          return;
        }
        case 'cancel':selected=-1;targets=[];break;
        case 'select':selected=selected===+index?-1:+index;targets=[];break;
        case 'seat':{
          const p=people[+seat],c=me.hand[selected];
          if(!possible(c).includes(p))return;
          if(targets.includes(p))targets=targets.filter(q=>p!==q);
          else {if(targets.length===c.n)targets.shift();targets.push(p);}
          break;
        }
        case 'commit':return next({index:selected,targets,seconds:Math.max(0.1,remaining/1000)});
        case 'skip':return next({skip:true});
        case 'learn':return start('learn');
        case 'pass':return next();
        case 'begin':return step.kind==='intro'?start('classic'):next();
        case 'again':return start();
        case 'exit':return exit();
        case 'detail':return detail();
      }
      tone(392,.06,.018);
      render();
    }
    const previewEvents=['pointerover','pointerout','focusin','focusout'];
    previewEvents.forEach(type=>root.addEventListener(type,inspect));
    root.addEventListener('click',click);
    window.addEventListener('resize',refreshArrows);
    start();
    timer=setInterval(pulse,55);
    return ()=>{
      stopped=true;
      clearInterval(timer);
      bells.forEach(id=>clearTimeout(id));
      previewEvents.forEach(type=>root.removeEventListener(type,inspect));
      root.removeEventListener('click',click);
      window.removeEventListener('resize',refreshArrows);
    };
  };
})();

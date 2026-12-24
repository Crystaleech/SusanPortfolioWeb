window.PocketGames ||= {};
window.PocketGames.magnets = opts=>{
  let disposed=false,clean;
  import('./jump/engine.js?v=22').then(({stage})=>{
    if(!disposed)clean=stage(opts,'magnets',createPoleValley)
  });
  return ()=>{disposed=true;clean?.()}
};

function createPoleValley({c,T,tone,cinematic,reduce,box,path,oval,grad,place,text,hint:caption,portable,touchMode,cream,rand,held,clamp,control,runner,move,dust,finish}){
  // All distances are in the same 1280 × 720 space as the painted stage.
  // Banks extend to the waterline. Steps and lifts can be jumped through.
  const ledge=(x,y,w,h=66,kind='step')=>({x,y,w,h,kind});
  const bank=(x,w,y=530)=>ledge(x,y,w,758-y,'bank');
  const base=bank(-40,1360);
  const west=ledge(298,444,151),east=ledge(810,444,151);
  const towerL=ledge(328,348,157),towerR=ledge(785,348,157);
  const valley=bank(392,501,614),ridge=bank(880,440);
  const high=ledge(442,338,239);
  const hoist=ledge(678,614,171,24,'lift');
  const raft=ledge(321,530,188,24,'lift');
  const stages=[
    {name:T('风车原野','Windmill Hill'),
      land:[base,ledge(456,441,227)],gems:[[206,530],[376,530]],key:[568,390]},
    {name:T('踏石渡溪','Stepping Stones'),
      land:[bank(-40,390),ledge(432,468,193),ledge(699,403,164),bank(934,386)],key:[783,348]},
    {name:T('借力登峰','A Helping Hand'),
      land:[base,ledge(519,301,251)],key:[644,242]},
    {name:T('回声谷','Echo Valley'),
      land:[bank(-40,435),valley,ridge,high,hoist],key:[558,279]},
    {name:T('云间渡口','Cloud Ferry'),
      land:[bank(-40,361),bank(959,361),raft],key:[640,393]},
    {name:T('双灯山口','Twin Lanterns'),
      land:[base,ledge(252,439,141),ledge(881,439,141),towerL,towerR,ledge(535,258,205)],start:[43,205],
      lamps:[towerL,towerR],key:[638,203]},
    {name:T('极光台','Aurora Rise'),
      land:[base,west,east,ledge(529,242,211)],lamps:[west,east],key:[635,183]}
  ];
  const stageNames=stages.map(s=>s.name);
  let level,scene=0,pair,open,switchOn,t,close,boost,transition,mark,ending=0;
  const art=window.PolePaint({
    c,T,cream,portable,touchMode,caption,reduce,clamp,place,text,box,path,grad,oval,rand,stageNames,
    get t(){return t},get ending(){return ending},get scene(){return scene},
    get pair(){return pair},get open(){return open},get boost(){return boost}
  });

  control('red',[['←','KeyA',T('红磁铁向左','Red left')],['→','KeyD',T('红磁铁向右','Red right')],['↑','KeyW',T('红磁铁跳跃','Red jump')]]);
  control('open',[['↵','Space',T('开门','Open')]]);
  control('blue',[['←','ArrowLeft',T('蓝磁铁向左','Blue left')],['→','ArrowRight',T('蓝磁铁向右','Blue right')],['↑','ArrowUp',T('蓝磁铁跳跃','Blue jump')]]);
  function setup(index){
    scene=index;level=stages[scene];
    pair=(level.start||[93,264]).map(x=>runner(x,level.land[0]));pair[1].face=-1;
    for(const p of pair)p.safe=p.floor;
    open=switchOn=close=false;
    mark=[false,false];
    hoist.y=hoist.old=614;raft.x=321;raft.dx=0;
    t=boost=ending=0
  }
  // Retry the current puzzle. Only 'Replay' at the end returns to level one.
  function reset(){transition=0;setup(ending>=3.48?0:scene)}
  function press(k){
    if(ending||transition)return;
    if(k==='KeyW')pair[0].jump=.15;
    if(k==='ArrowUp')pair[1].jump=.15;
    if((k==='Space'||k==='Enter')&&open&&close){
      tone(522,.25,.035);cinematic();
      if(scene===stages.length-1)ending=.001;
      else transition=.001
    }
  }
  function click(x,y){
    if(x>=1015&&x<=1240&&y>=325&&y<=552)press('Space')
  }
  const both=()=>mark.every(Boolean);
  const keyReady=()=>!(level.gems||level.lamps)||both();
  function light(i,x,y){
    mark[i]=true;tone(i?659:523,.24,.04);
    dust(x,y-46,i?'#217dfc':'#ff6649',20,102)
  }
  function recover(p,i){
    // Missing a jump rewinds one magnet to its last stable foothold.
    // Keep the other pole and every solved interaction where they are.
    const f=p.safe,other=pair[1-i];
    const left=Math.max(52,f.x+33),right=Math.min(1228,f.x+f.w-33);
    let x=(left+right)*.5;
    if(Math.abs(other.x-x)<145)x=other.x>x?left:right;
    pair[i]=runner(x,f);pair[i].safe=f;
    dust(x,f.y-16,cream,12,68)
  }
  function mechanisms(dt){
    if(scene===3){
      const active=pair.some(p=>p.floor===ridge&&Math.abs(p.x-952)<55);
      if(active!==switchOn){switchOn=active;tone(active?440:294,.11,.027)}
      hoist.old=hoist.y;
      hoist.y=clamp(hoist.y+(active?-115:92)*dt,383,614)
    }else if(scene===4){
      // Dwell at both shores for boarding. The engine carries riders by dx.
      const phase=t%11;
      const u=clamp((phase<7.5?phase-2:11-phase)/3.5,0,1);
      const x=321+450*(.5-.5*Math.cos(u*Math.PI));
      raft.dx=x-raft.x;raft.x=x
    }
  }
  function step(dt){
    t+=dt;boost=Math.max(0,boost-dt);
    if(ending){
      const old=ending;ending+=dt*(reduce?3:1);
      for(const [when,hz] of [[.65,494],[1.23,659],[1.92,784],[2.27,988],[2.55,1175]]){
        if(old<when&&ending>=when)tone(hz,.38,.025)
      }
      if(ending>=3.48)finish(T('终于抱到你了','At last, a hug'),
        T('极光翻转了磁极。一路推着彼此前行的力量，终于把他们拉到了一起。','Under the aurora, their poles reversed. The force that pushed them on finally drew them together.'));
      return
    }
    if(transition){
      const old=transition;transition+=dt*(reduce?3:1);
      if(old<.55&&transition>=.55){setup(scene+1);tone(740,.19,.032)}
      if(transition>1.15){transition=0;cinematic(false)}
      return
    }
    mechanisms(dt);
    const [r,b]=pair;
    const dx=r.x-b.x,dy=r.y-b.y,dist=Math.max(1,Math.hypot(dx,dy));
    const strength=Math.max(0,1-dist/170)**2*12500;
    const fx=(dx||.1)/dist*strength,fy=dy/dist*strength;
    pair.forEach((p,i)=>{
      const dir=i?+held('ArrowRight')-held('ArrowLeft'):+held('KeyD')-held('KeyA');
      const upward=i?-fy:fy;
      const wind=scene===6&&both()&&!open&&Math.abs(p.x-635)<87;
      if(wind&&p.y>400&&p.vy>=-740&&!p.launched){
        p.vy=-1140;p.launched=true;p.floor=null;p.grace=0;
        dust(p.x,p.y,'#ffdc78',24,156);tone(824,.19,.036)
      }
      // A partner directly below can give a second push in mid-air.
      // Pressing jump while close on the ground gives a reliable launch too.
      const launch=p.jump>0&&p.floor&&dist<139&&Math.abs(dy)<38;
      if(launch||upward<-1120&&!p.floor&&p.vy>-690&&p.vy<=80&&!p.launched){
        if(!launch)p.vy=-938;
        p.launched=true;boost=.52;tone(625,.18,.031);
        dust(p.x,p.y,'#ffca54',15,140)
      }
      // A jump straight up from the ferry should land back on deck.
      if(p.jump&&p.floor===raft)p.riding=true;
      if(p.riding&&!p.floor)p.x+=raft.dx;
      move(p,dt,dir,level.land,1280,294,launch?948:638,i?-fx:fx,Math.max(-875,upward));
      if(scene===3&&p.y>530){
        if(p.x<414||p.x>860)p.vx=0;
        p.x=clamp(p.x,414,860)
      }
      if(p.y>755){recover(p,i);return}
      if(p.floor){
        p.launched=p.riding=false;
        if(p.floor.kind!=='lift')p.safe=p.floor
      }
      if(!mark[i]){
        if(level.gems){
          const [x,y]=level.gems[i];
          if(Math.abs(p.x-x)<33&&Math.abs(p.y-y)<68)light(i,x,y)
        }else if(level.lamps&&p.floor===level.lamps[i]){
          const f=p.floor;light(i,f.x+f.w*.5,f.y)
        }
      }
      const [kx,ky]=level.key;
      if(!open&&keyReady()&&Math.abs(p.x-kx)<53&&Math.abs(p.y-24-ky)<54){
        open=true;tone(880,.32,.052);dust(kx,ky,'#ffc92f',24,168)
      }
    });
    close=pair.every(p=>p.floor?.kind==='bank'&&p.x>=999)
  }

  function instruction(){
    if(open){
      if(close)return touchMode()?T('点 ↵ 一起穿过拱门','Tap ↵ to walk through together.'):T('按空格，一起穿过拱门','Press Space to enter together.');
      return T('让两块磁铁都停在右边的拱门前','Bring both magnets to the arch on the right.')
    }
    if(scene===0){
      if(!mark[0])return touchMode()?T('按住红色 →，捡起红色菱形','Hold red → to collect the red gem.'):T('用 A 和 D 移动红磁铁，捡起红色菱形','Move red with A and D to collect the red gem.');
      if(!mark[1])return touchMode()?T('换蓝色 →，捡起蓝色菱形','Hold blue → for the blue gem.'):T('用 ← 和 → 移动蓝磁铁，捡起蓝色菱形','Move blue with ← and → to collect the blue gem.');
      return touchMode()?T('按住方向键向上滑，跳上草台拿钥匙','Slide up on a direction button to jump for the key.'):T('向右跑，红按 W 或蓝按 ↑，跳上草台拿钥匙','Run right and jump for the key. Red uses W, blue uses ↑.')
    }
    if(scene===1)return T('从岸边起跳，踩着石台过河，两块磁铁都要过来','Jump at the edge. Get both magnets across the stepping stones.');
    if(scene===2){
      if(pair.some(p=>p.floor===level.land[1]))return T('走到高台中央拿钥匙','Walk to the middle of the ledge for the key.');
      if(boost>0)return T('借力成功！在空中调整方向，落到高台上','Good boost! Steer onto the high ledge.');
      return T('让一块停在高台下，另一块靠近它，借斥力起跳','Park one under the ledge. Jump close to your partner for a boost.')
    }
    if(scene===3){
      if(pair.some(p=>p.floor===high))return T('走到金钥匙下方','Walk to the golden key.');
      if(switchOn&&!pair.some(p=>p.floor===hoist))return T('先松开踏板，让同伴站到落下的升降台上','Step off the switch so your partner can board the lift.');
      if(switchOn)return T('踩住踏板，等升降台到顶，同伴向左跳拿钥匙','Hold the switch. At the top, jump left for the key.');
      if(pair.some(p=>p.floor===hoist))return T('留一块在台上，另一块跳上右岸踩踏板','Leave one aboard. Jump the other onto the right switch.');
      return T('一块磁铁站上升降台，另一块去右岸踩踏板','Board the lift with one magnet. Send the other to the switch.')
    }
    if(scene===4){
      if(pair.some(p=>p.floor===raft))return T('站稳，等船到钥匙下方再跳起来','Ride to the middle of the river, then jump for the key.');
      return T('等渡船靠岸，一次上一块磁铁','Wait for the ferry. Cross one magnet at a time.')
    }
    if(!both())return !mark[0]&&!mark[1]?T('红磁铁跳上左台，蓝磁铁跳上右台，点亮双灯','Land red on the left lantern and blue on the right.'):
      !mark[0]?T('红磁铁跳上左台，点亮红灯','Jump red onto the left lantern.'):T('蓝磁铁跳上右台，点亮蓝灯','Jump blue onto the right lantern.');
    return scene===5?T('双灯已亮，从任意一侧跳上中央高台拿钥匙','Both lamps are lit. Jump to the middle for the key.'):
      T('走进中间的风柱，松开方向键，乘风取回金磁铁','Step into the updraft and let go to reach the gold magnet.')
  }
  function draw(){
    art.sky();
    if(!scene)art.windmill(841,530);
    art.gate(1128,530);
    for(const f of level.land){
      if(f.kind==='lift')art.lift(f);
      else art.ledge(f)
    }
    if(scene===3)art.plate(952,530,switchOn);
    level.gems?.forEach(([x,y],i)=>{if(!mark[i])art.beacon(x,y,i,false)});
    level.lamps?.forEach((f,i)=>art.beacon(f.x+f.w*.5,f.y,i,mark[i]));
    if(!open){
      if(scene===6)art.charge(635,530,both());
      else if(keyReady())art.key(level.key[0],level.key[1]+Math.sin(t*2.6)*4,1.2)
    }
    const [r,b]=pair;
    const force=Math.max(boost,clamp(1.55-Math.hypot(r.x-b.x,r.y-b.y)/109,0,1));
    if(force>0)art.force(r,b,force);
    pair.forEach((p,i)=>art.player(p,i));
    if(ending)art.epilogue();
    else if(transition)art.transition(transition,stageNames[transition>=.55?scene:scene+1]);
    else {
      const line=instruction();
      caption(level.name+'  ·  '+line);art.guide(line)
    }
  }
  return {step,reset,press,click,draw}
}

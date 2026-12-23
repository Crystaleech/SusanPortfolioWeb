window.PocketGames ||= {};
window.PocketGames.magnets = (opts)=>{
  let disposed=false,clean;
  import('./jump/engine.js?v=22').then(({stage})=>{
    if(!disposed)clean=stage(opts,'magnets',createPoleValley)
  });
  return ()=>{disposed=true;clean?.()}
};

function createPoleValley({c,T,tone,cinematic,reduce,box,path,oval,grad,place,text,hint:caption,portable,touchMode,cream,rand,held,clamp,control,runner,move,dust,finish}){
  const ink='#173954',ruby='#af3147',blue='#234caa';
  const sprites=['left','right'].map(side=>{
    const sprite=new Image();sprite.src='paint6/pole-'+side+'.svg';return sprite
  });
  const grass=(x,y,w,h)=>({x,y,w,h,flowers:Array.from({length:w*.65},()=>[rand()*(w-8)+4,rand(),rand()])});
  const home=grass(-10,530,405,213),creek=grass(392,614,501,130),
        ridge=grass(880,530,420,220),island=grass(442,338,239,58);
  const lift={x:678,y:614,w:171};
  const land=[home,creek,ridge,island,lift];

  // A meadow teaches both controls, the valley tests coordination,
  // and the observatory brings the two poles together.
  const meadow=grass(-40,530,1360,250);
  const knoll=grass(456,441,227,104);
  const west=grass(298,444,151,94),east=grass(810,444,151,94);
  const crown=grass(529,242,211,65);
  const startPoints=[meadow,home,meadow];
  const fields=[[meadow,knoll],land,[meadow,west,east,crown]];
  const stageNames=[T('风车原野','Windmill Hill'),T('回声谷','Echo Valley'),T('极光台','Aurora Rise')];
  const bells=[358,885];
  let pair,open,switchOn,t,close,boost,scene,transition,mark,ending;
  control('red',[['←','KeyA',T('红磁铁向左','Red left')],['→','KeyD',T('红磁铁向右','Red right')],['↑','KeyW',T('红磁铁跳跃','Red jump')]]);
  control('open',[['↵','Space',T('开门','Open')]]);
  control('blue',[['←','ArrowLeft',T('蓝磁铁向左','Blue left')],['→','ArrowRight',T('蓝磁铁向右','Blue right')],['↑','ArrowUp',T('蓝磁铁跳跃','Blue jump')]]);
  const clamp01=u=>clamp(u,0,1);
  const smooth=u=>clamp01(u)**2*(3-2*clamp01(u));
  function setup(index){
    scene=index;
    pair=[runner(93,startPoints[scene]),runner(264,startPoints[scene])];pair[1].face=-1;
    open=switchOn=close=false;mark=[false,false];
    lift.y=lift.old=614;t=boost=ending=0
  }
  function reset(){transition=0;setup(0)}
  function press(k){
    if(ending||transition)return;
    if(k==='KeyW')pair[0].jump=.15;
    if(k==='ArrowUp')pair[1].jump=.15;
    if((k==='Space'||k==='Enter')&&open&&close){
      tone(522,.25,.035);cinematic();
      if(scene===2){ending=.001}
      else transition=.001
    }
  }
  const both=()=>mark.every(Boolean);
  function light(i){
    if(mark[i])return;
    mark[i]=true;tone(i?659:523,.24,.04);
    dust(scene?bells[i]:206+i*170,scene?396:487,i?'#217dfc':'#ff6649',20,102);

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
    const [r,b]=pair;
    const active=scene===1&&pair.some(p=>p.floor===ridge&&Math.abs(p.x-952)<55);
    if(active!==switchOn){switchOn=active;tone(active?440:294,.11,.027)}
    lift.old=lift.y;
    lift.y=clamp(lift.y+(active?-115:92)*dt,383,614);

    // Like poles repel radially. Crossing over a partner gives the
    // jumper extra lift, but horizontal momentum still needs aiming.
    const dx=r.x-b.x,dy=r.y-b.y,dist=Math.max(1,Math.hypot(dx,dy));
    const strength=Math.max(0,1-dist/170)**2*12500;
    const fx=(dx||.1)/dist*strength,fy=dy/dist*strength;
    pair.forEach((p,i)=>{
      const dir=i?+held('ArrowRight')-held('ArrowLeft'):+held('KeyD')-held('KeyA');
      const upward=i?-fy:fy;
      const wind=scene===2&&both()&&!open&&Math.abs(p.x-635)<87;
      if(wind&&p.y>400&&p.vy>=-740&&!p.launched){
        p.vy=-1140;p.launched=true;p.floor=null;p.grace=0;
        dust(p.x,p.y,'#ffdc78',24,156);tone(824,.19,.036)
      }
      if(upward<-1120 && !p.floor && p.vy>-690 && p.vy<=80 && !p.launched){
        p.vy=-900;p.launched=true;boost=.52;tone(625,.18,.031);dust(p.x,p.y,'#ffca54',15,140)
      }
      move(p,dt,dir,fields[scene],1280,294,638,i?-fx:fx,Math.max(-875,upward));
      if(scene===1&&p.y>530){
        const left=414,right=860;
        if(p.x<left || p.x>right)p.vx=0;
        p.x=clamp(p.x,left,right)
      }
      if(p.floor)p.launched=false;
      if(scene===0&&Math.abs(p.x-(206+i*170))<33&&Math.abs(p.y-512)<63)light(i);
      if(scene===2&&p.floor===(i?east:west))light(i);
      if(!open&&(
        scene===0&&both()&&Math.abs(p.x-568)<51&&p.y<468||
        scene===1&&Math.abs(p.x-558)<44&&Math.abs(p.y-324)<57||
        scene===2&&both()&&Math.abs(p.x-635)<66&&p.y<277)){
        open=true;tone(880,.32,.052);dust(p.x,p.y-41,'#ffc92f',24,168)
      }
    });
    close=pair.every(p=>p.floor===(scene===1?ridge:meadow)&&p.x>=999);
  }

  function ledge(f){
    const {x,y,w,h}=f;
    place(x,y,()=>{
      const cut=f===island;
      const body='M0 3L'+w+' 1l-4 '+h*.4+' -11 6 7 6 -11 '+h*.42+'L'+w*.53+' '+(h+8)+'L21 '+h+'L8 '+h*.64+' 11 27 0 23Z';
      path(body,grad(0,h,'#2c566a','#23475c','#477b83'),ink,2.1);
      c.save();c.clip(new Path2D(body));
      const r=f.flowers;
      for(let j=0;j<14;j++){
        const [X,a,b]=r[j];
        place(X,0,()=>{
          path('M-42 0L16 1 8 47 -5 63 -14 143 -36 180 -39 80Z',j%3?'#112e492f':'#759b9b45');
          path('M4 37L-4 52 -9 106 -7 52Z','#79b6ab65');
          for(let k=0;k<6;k++)box(k*3-2,29+3*k+a*50,1.45,15*b+2,ink+'69')
        },.5+b,.21*a)
      }
      c.restore();
      path('M-4 0L'+(w+4)+' -1L'+w+' 20L'+(w-31)+' 16L'+(w-38)+' 26L'+(w-75)+' 16L'+w*.33+' 26L62 17L38 31L-2 15Z',
        grad(-1,26,'#d7ef4b','#81ad32','#356044'),ink,1.7);
      box(0,-1,w,5,'#f6ff84');
      for(const [u,a,b] of f.flowers){
        const v=a> .78?10+12*b:3+6*b;
        place(u,2,()=>{
          path('M-2 2L1 -'+v+'L2 4Z',a>.55?'#96bf31':'#c3e641');
          if(a>.91){
            oval(1,-v,2.8,2,b>.5?'#fff6c9':'#ff9661');oval(3,-v-2,2,2,cream)
          }
        },1,.18+.19*Math.sin(u+t*1.8));
      }
      if(cut){
        path('M25 17L32 40 73 41M114 25l-9 21m12-14-8 15m105-25-9 17',null,ink,2);
        for(let j=0;j<4;j++)place(55+39*j,49,()=>{
          path('M-7 0L0 9 7 -1 0 2Z','#efe389')
        })
      }
    })
  }
  function key(x,y,size){
    place(x,y,()=>{
      const d='M-4 -9a14 14 0 1 1 12 0v20h10v9H8v6h7v8H-4ZM-3 -22a5 5 0 1 0 10 0a5 5 0 1 0 -10 0';
      path(d,'#ffc33f',ink,3);path('M-9 -23q0-8 10-9M0-7V23',null,'#fffdb6',3)
    },size,.68)
  }
  function gate(){
    place(1128,531,()=>{
      const arch='M-76 0L-78-91C-76-190 73-194 78-95L80 0Z';
      path(arch,'#385268',ink,4);
      path('M-76-9V-99C-69-176 51-194 73-108Q44-169-8-150Q-70-139-76-9Z','#fff8c7');
      path('M-58-1L-56-89C-57-162 53-164 58-90L61-1Z',open?grad(-150,0,'#62e6ee','#fcffd5','#ffda80'):'#1c4159',ink,3);
      path('M-80 2L-84-20H-55L-48 2ZM55 2L54-19H81L85 2Z','#87aaa5',ink,3);
      path('M-17-164L-1-178 16-165 8-133 -8-133Z','#ffcf51',ink,3);
      if(!open){
        path('M-16-70V-85C-15-106 14-105 14-85V-70',null,'#98bbb8',7);
        path('M-24-79L22-80 23-45 -22-44Z','#ffb751',ink,2);
        oval(0,-67,5,5,ink);box(-2,-67,4,12,ink)
      }else for(let j=0;j<9;j++){
        const y=-(j*17+t*36)%102;
        oval(45*Math.sin(j*4),y,1+j%3,2+j%3,cream)
      }
    })
  }
  function player(p,i){
    const col=i?blue:ruby;
    if(p.floor)oval(p.x,p.y+2,27,5,'#122a5580');
    place(p.x,p.y-24,()=>{
      const s=p.squash/.14;
      c.scale(1+.18*s,1-.19*s);c.translate(0,s*4);
      if(sprites[i].naturalWidth){
        c.save();if((p.face===1)===!!i)c.scale(-1,1);
        c.drawImage(sprites[i],-31,-33,62,62);c.restore()
      }
      if(p.floor)for(const side of [-1,1]){
        const offset=side*Math.sin(p.step)*4;
        oval(side*10,20+offset*.65,7,4,ink)
      }
      const v=p.face*3;
      place(v,-2,()=>{
        oval(0,1,11,9,cream);oval(0,1,7,7,ink);oval(2,-1,2,2,cream)
      });
    },1,p.vx/1900);
    if(!touchMode()&&t<7&&!open&&p.floor===startPoints[scene]){
      const y=p.y-75;
      path('M'+(p.x-6)+' '+(y+12)+'h12l-6 6Z',col);
      place(p.x,y,()=>{
        path('M-51-15L50-16 51 12 -50 14Z',col);
        text(i?'←  ↑  →':'A  W  D',0,0,18,cream)
      })
    }
  }

  function windmill(){
    place(841,530,()=>{
      const wood='#446378';
      path('M-67 0L-45-153H48L68 0Z','#ffefbd',wood,3);
      path('M18-151L46-149 68 0H22Z','#dd8876');
      path('M-59-148L0-211 59-148Z','#bc524a',wood,3);
      path('M-17 0V-42Q0-70 17-42V0Z',wood);
      for(let j=0;j<4;j++)place(0,-145,()=>{
        path('M-4 0L-9-110 31-114 17-46 3-43 3 0Z','#fff6d5',wood,3);
        path('M-4-104H29L24-87H-2Z','#ff7852');
        path('M-4-78L22-78M-4-61L18-61M8-109L7-47',null,wood,1.8)
      },1,t*.4+j*Math.PI*.5);
      oval(0,-145,14,14,wood);oval(0,-145,9,9,'#f6bf6a')
    },1.12)
  }
  function beacon(x,y,i,done){
    const tint=i?blue:ruby;
    place(x,y,()=>{
      if(scene===2){
        path('M-7 0L-4-48 5-48 9 0Z','#ffde82',ink,2.2);
        path('M-13-43V-64Q0-72 13-64V-43Z','#ffc963',ink,2);
      }
      place(0,(scene?-61:-47)+(done?0:Math.sin(t*3)*4),()=>{
        if(done){oval(0,0,37,37,'#fff3a47a')}
        path('M0-21L20-3 20 5 0 22 -20 4 -20-3Z',done?'#ffdd68':tint,ink,2);
        path('M0-17L15-2 0 13 -15-2Z',null,cream,1.3);
        if(done)path('M-8-1L-2 6 8-8',null,ink,3.5);
        else text(i?'2':'1',0,0,16,cream)
      })
    })
  }
  function star(){
    path('M0 -19L5 -6 19 0 5 6 0 19 -5 6 -19 0 -5 -6Z','#ffef95',ink,1.5)
  }
  function sky(){
    if(scene===1){
      box(0,0,1280,720,grad(0,720,'#56337c9c','#ff788140','#ff9c385c','#9e366733'));
      oval(1010,228,54,54,'#ffffdcdd');
      for(let j=0;j<7;j++)place(1054-j*41-16*t%260,213+Math.sin(j*4)*46,()=>{
        path('M-12-5Q-3-3 0 1Q5-5 14-2',null,'#7a516b',2.2)
      },.7+j*.09);
    }
    if(scene===2){
      box(0,0,1280,720,grad(0,720,'#121948','#1c3878f3','#365397de','#379aa4a0','#392962ca'));
      for(let j=0;j<104;j++){
        const b=Math.sin(t*1.7+j);
        oval((j*317+14)%1280,22+(j*53%366),.94+b*.74,1.28+b*.5,'#fffcd4c9')
      }
      for(let j=0;j<330;j++){
        const x=j*4,y=124+Math.sin(j*.016+t*.3)*35+Math.sin(j*.034)*37;
        box(x,y-206,4,243+16*Math.cos(j*.14),grad(y-206,y+40,'#3fe9d500','#59d8d134','#91fcd976','#aadde400'))
      }
    }
  }
  function charge(){
    if(open)return;
    if(both())for(let j=0;j<46;j++){
      const x=638+70*Math.sin(j*2134),y=528-(j*27+t*270)%262;
      path('M'+x+' '+y+'l2 -26 2 24Z',j%2?'#a2fff4c2':'#ffe4a5a2');
    }
    place(634,183+Math.sin(t*2)*5,()=>{
      oval(0,0,46,46,'#faded443');
      path('M-24 13L-15-11C-4-39 39-20 27 8L17 31 2 25 11 3Q15-9 3-8Q-4-7-11 17Z',
        grad(-25,34,'#fff4a8','#ff9746'),ink,3);
      path('M-23 10L-19 1 -6 6 -10 16Z M3 24L8 14 21 19 17 30Z',cream,ink,1.8)
    })
  }
  function instruction(){
    const action=touchMode()?T('点 ↵ 一起穿过拱门','Tap ↵ to step through'):T('按空格，一起穿过拱门','Press Space to enter together');
    if(open){
      if(close)return action;
      
      return T('让两块磁铁都停在右边的拱门前','Bring both magnets to the arch on the right.')
    }
    if(!scene){
      if(!mark[0])return touchMode()?T('按住红色 →，捡起红色菱形','Hold red → to collect the red gem.'):T('用 A 和 D 移动红磁铁，捡起红色菱形','Move red with A and D to collect the red gem.');
      if(!mark[1])return touchMode()?T('换蓝色 →，捡起蓝色菱形','Hold blue → for the blue gem.'):T('用 ← 和 → 移动蓝磁铁，捡起蓝色菱形','Move blue with ← and → to collect the blue gem.');
      return touchMode()?T('按住方向再按 ↑，跳上草台碰星星','Hold a direction and tap ↑ to reach the star.'):T('向右跑，红按 W 或蓝按 ↑，跳上草台碰星星','Run right and jump to the star. Red uses W, blue uses ↑.')
    }
    if(scene===1){
      if(pair.some(p=>p.floor===island))return T('走到金钥匙下方','Walk to the golden key.');
      if(switchOn&&!pair.some(p=>p.floor===lift))return T('先松开踏板，让同伴站到落下的升降台上','Release the switch so your partner can board the lift.');
      if(switchOn)return T('踩住踏板，让台上的同伴向左跳拿钥匙','Hold the switch. Jump left off the lift for the key.');
      if(pair.some(p=>p.floor===lift))return T('留一块在台上，另一块跳上右岸踩踏板','Leave one aboard. Jump the other onto the right switch.');
      return T('跳过同伴借力，或先让一块磁铁站上橙色升降台','Jump over your partner for lift, or board the orange platform.')
    }
    if(!both())return !mark[0]&&!mark[1]?T('红磁铁跳上左台，蓝磁铁跳上右台，点亮双灯','Land red on the left lantern and blue on the right.'):
      !mark[0]?T('红磁铁跳上左台，点亮红灯','Jump red onto the left lantern.'):T('蓝磁铁跳上右台，点亮蓝灯','Jump blue onto the right lantern.');
    return T('走进中间的风柱，松开方向键，乘风取回金磁铁','Step into the updraft and let go to reach the gold magnet.')
  }
  function guide(){
    const line=instruction();
    caption(stageNames[scene]+'   '+line);
    if(portable())return;
    place(640,81,()=>{
      for(let i=0;i<3;i++){
        const x=(i-1)*23;
        place(x,-35,()=>path('M0-7L7 0 0 7 -7 0Z',i<=scene?'#ffcf5a':cream,ink,1.6))
      }
      const w=Math.max(400,line.length*(line.match(/[\u4e00-\u9fff]/)?22:11)+48);
      path('M'+(-w/2)+'-24L'+w/2+'-23l-10 22 10 23 -'+w+' 2 10-24Z','#fff9dbf4','#31456266',1.65);
      text(line,0,0,line.length>32?20:22,ink)
    })
  }
  function epilogue(){
    const a=smooth(ending/1.2),b=smooth((ending-1.04)/1.26),pulse=smooth((ending-2.22)/.47);
    c.save();c.globalAlpha=a;
    box(0,0,1280,720,grad(0,720,'#19356e','#61aabd','#ffeca6'));
    for(let j=0;j<95;j++)oval((j*103)%1280,21+j*43%554,1.1,1.25,cream);
    const x=641,y=284;
    oval(x,y,180,180,'#ffecab22');oval(x,y,138,138,'#ffecab3d');
    const theta=b*Math.PI*2;
    for(let j=0;j<2;j++){
      const side=j?1:-1;
      for(let k=0;k<22;k++){
        const u=b-k*.012,r=200-174*clamp01(u);
        oval(x+side*r*Math.cos(u*6.283),y+side*r*Math.sin(u*6.283),5-k*.2,5-k*.2,j?'#7eabfa94':'#ffaf929d')
      }
      const r=200-174*b;
      place(x+side*r*Math.cos(theta),y+side*r*Math.sin(theta),()=>{
        if(sprites[j].naturalWidth)c.drawImage(sprites[j],-42,-42,84,84)
      },1+.14*Math.sin(pulse*Math.PI),theta)
    }
    if(pulse){
      place(x,y-81,()=>path('M0 22C-46-5-15-30 0-10C14-30 46-5 0 22Z','#ff5a5c',cream,2.5),pulse);
      for(let j=0;j<15;j++){
        const angle=j*2.4,r=75+pulse*(39+j*5);
        place(x+r*Math.cos(angle),y+r*Math.sin(angle),star,pulse*(j%4+1)*.12)
      }
    }
    c.restore()
  }

  function draw(){
    sky();
    if(!scene){
      windmill();gate();ledge(meadow);ledge(knoll);
      if(!mark[0])beacon(206,530,0,false);
      if(!mark[1])beacon(376,530,1,false);
      if(!open&&both())place(568,391+Math.sin(t*2.7)*4,star,1.25)
    }else if(scene===2){
      gate();ledge(meadow);ledge(west);ledge(east);ledge(crown);
      for(let i=0;i<2;i++)beacon(bells[i],444,i,mark[i]);
      charge();
    }else{
    // Sun pollen & distant shadows, then the playable banks.
    for(let i=0;i<29;i++)oval((i*193+t*11)%1280,533+i%7*22+Math.sin(t+i)*22,2,1.2,cream);
    ledge(creek);gate();ledge(home);ledge(ridge);ledge(island);
    if(!open){
      oval(559,337,22,4,'#24335555');key(559,274+Math.sin(t*2.6)*5,1.2);
      for(let j=0;j<3;j++)place(559+40*Math.cos(t+j*2),270+35*Math.sin(t+j*2),()=>{
        path('M0 -8L2 -2 7 0 2 2 0 9 -2 2 -7 0 -2 -2Z','#fff8b7','#de9242',1)
      })
    }
    for(let x of [708,820]){
      box(x-5,389,10,226,'#2757758f');box(x-2,389,3,226,'#efffc4b0')
    }
    place(lift.x,lift.y,()=>{
      path('M-1 0H171L165 25H4Z','#de7245',ink,3);
      box(-1,0,172,5,'#ffe67b');
      for(let i=0;i<3;i++)path('M'+(45+30*i)+' 18l8-8 8 8',null,cream,3)
    });
    place(952,530,()=>{
      path('M-54 0L-46-8H49L54 0Z',ink);
      path('M-43-5L-39-17H38L42-5Z',switchOn?'#98e451':'#ff8250',ink,2);
      if(!open&&!switchOn)path('M-14-47l14 14 14-14',null,ink,5)
    },1,switchOn?0:.005);

    }
    const [r,b]=pair;
    const d=Math.hypot(r.x-b.x,r.y-b.y);
    if(d<168||boost>0){
      c.globalAlpha=Math.max(boost,clamp(1.55-d/109,0,1));
      place((r.x+b.x)/2,(r.y+b.y)/2-23,()=>{
        for(let j=-1;j<=1;j++)path('M'+(j*7+3)+' -19q-7 18 0 37',null,j===0?cream:ink,2.6);
      },1,Math.atan2(r.y-b.y,r.x-b.x));
      c.globalAlpha=1
    }
    pair.forEach(player);

    if(ending){epilogue();return}
    if(!transition)guide();
    else {
      c.globalAlpha=1-smooth(Math.abs(.55-transition)/.55);
      box(0,0,1280,720,cream);
      text(stageNames[transition>=.55?scene:scene+1],640,342,44,ink);
      c.globalAlpha=1
    }
  }
  return {step,reset,press,draw}
}

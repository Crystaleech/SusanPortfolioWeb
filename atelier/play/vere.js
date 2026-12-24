window.PocketGames ||= {};
window.PocketGames.vere = (opts)=>{
  let disposed=false,clean;
  import('./jump/engine.js?v=22').then(({stage})=>{
    if(!disposed)clean=stage(opts,'vere',createVere)
  });
  return ()=>{disposed=true;clean?.()}
};

function createVere({c,T,tone,cinematic,reduce,box,path,oval,grad,place,text,color:ink,cream,hint,portable,touchMode,held,clamp,bind,control,runner,move,dust,finish,actions,shell,on}){
  const mauve='#7656a2',rose='#fb789b',sun='#ffcd80',pearl='#fff5d9',violet='#473065';
  const terrain=(x,y,w)=>({x,y,w});
  const street=terrain(-30,560,800),stall=terrain(331,456,166),roof=terrain(572,349,195);
  const cloud=terrain(878,372,178);
  const tabs=[terrain(1153,311,299),terrain(1375,434,341),terrain(1633,309,268)];
  const bar=terrain(2023,420,227),save=terrain(2376,322,440);
  // One continuous level. The first pause freezes a loose title bar.
  // The second lets the same bar carry Vere across the torn desktop.
  const ferry=terrain(2888,419,217),wharf=terrain(3480,327,355);
  const files=[terrain(3955,433,202),terrain(4235,329,202),terrain(4514,433,202)];
  const restore=terrain(4835,342,268),last=terrain(5188,407,535);
  const solid=[street,stall,roof,...tabs,bar,save,wharf,...files,last];
  const hearts=[[215,515],[285,405],[392,407],[533,311],[639,297],[796,242],
    [964,288],[1105,230],[1249,260],[1478,345],[1554,385],[1747,249],[1922,283],
    [2108,365],[2314,273],[2462,262],[2656,262],[2839,265],[3140,369],[3395,296],
    [3542,274],[3733,269],[3887,279],[4040,378],[4203,258],[4344,265],[4589,381],
    [4800,304],[4973,283],[5184,247],[5338,357],[5416,351]];
  let p,paused,hp,t,coins,dialog,checkpoint,camera,shield,seen,fade,ending,ride,connected,filesOn,walked,fell,loaded,restoreCue;
  const pause=bind('Ⅱ',()=>press('KeyP'),actions,T('暂停环境 (P)','Freeze world (P)'));
  pause.classList.add('j-pause');
  control('walk',[['←','KeyA',T('向左','Left')],['→','KeyD',T('向右','Right')]]);
  control('jump',[['↑','Space',T('跳跃','Jump')]]);
  function freeze(yes){
    paused=yes;
    shell.classList.toggle('j-frozen',yes);
    pause.textContent=yes?'▶':'Ⅱ';
    pause.setAttribute('aria-pressed',String(yes))
  }
  function reset(){
    p=runner(135,street);hp=3;t=camera=shield=fade=ending=0;
    dialog=true;coins=hearts.map(()=>false);checkpoint=0;seen=false;
    filesOn=[false,false,false];restoreCue=0;walked=ride=connected=loaded=false;fell=0;
    ferry.x=2888;ferry.dx=0;freeze(false)
  }
  function press(k){
    if(ending)return;
    if(dialog){if(['Enter','Space','KeyW','ArrowUp'].includes(k)){dialog=false;tone(593,.12,.027)}return}
    if(k==='KeyP'){
      if(checkpoint===3&&!connected){
        // Once snapped to the dock a broken window can be boarded at leisure.
        if(!paused&&!ride)ferry.x=2888;
        if(paused && p.floor===ferry)ride=true
      }
      freeze(!paused);tone(paused?310:537,.18,.036)
    }
    if(['KeyW','Space','ArrowUp'].includes(k))p.jump=.145
  }
  function click(x,y){
    if(dialog){press('Enter');return}
    for(const obj of [cloud,ferry]){
      if(x+camera>=obj.x&&x+camera<=obj.x+obj.w&&y>obj.y-12&&y<obj.y+72)press('KeyP')
    }
  }
  const checkpoints=[[135,street],[687,roof],[1754,tabs[2]],[2650,save],[3665,wharf],[4616,files[2]]];
  function respawn(){
    hp--;tone(122,.3,.057);freeze(false);fell=1;
    if(!hp){
      // Restart just this stretch, keeping the memory files already repaired.
      hp=3;fell=2;
      for(let i=0;i<hearts.length;i++)if(hearts[i][0]>checkpoints[checkpoint][0])coins[i]=false
    }
    if(checkpoint===3){ride=connected=false;ferry.x=2888;ferry.dx=0}
    p=runner(...checkpoints[checkpoint]);
    camera=Math.max(0,p.x-394);shield=1.45
  }
  const smooth=u=>clamp(u,0,1)**2*(3-2*clamp(u,0,1));
  function step(dt){
    if(dialog)return;
    if(ending){
      const old=ending;ending+=dt*(reduce?3:1);
      for(const [when,hz] of [[.3,390],[1.3,490],[1.96,587],[2.27,659],[2.65,880]]){
        if(old<when&&ending>=when)tone(hz,.3,.03)
      }
      if(ending>3.48){
        const n=coins.filter(Boolean).length;
        finish(T('明天见，维尔','See you tomorrow, Vere'),
          T('小镇的明天，存进了这张软盘。已找回 ','A new day fits on this disk. Saved ')+n+' / '+hearts.length+T(' 枚记忆碎片。',' memories.'))
      }
      return
    }
    if(!paused)t+=dt;
    shield=Math.max(0,shield-dt);
    cloud.y=370+49*Math.sin(t*2.05);
    const before=ferry.x;
    if(!paused){
      if(ride)ferry.x=Math.min(3176,ferry.x+112*dt);
      else ferry.x=2888+49*Math.sin(t*1.65);
    }
    ferry.dx=ferry.x-before;
    if(ride&&ferry.x>=3176&&!connected){connected=true;tone(622,.23,.035)}
    const dir=+(held('ArrowRight')||held('KeyD'))-+(held('ArrowLeft')||held('KeyA'));
    const active=solid.slice();
    if(paused)active.push(cloud);
    if(paused||ride)active.push(ferry);
    if(filesOn.every(Boolean))active.push(restore);
    move(p,dt,dir,active,5660,336,789);
    if(p.y>745){respawn();return}
    if(p.x>193)walked=true;
    if(p.floor===roof)checkpoint=Math.max(checkpoint,1);
    if(p.floor===tabs[2])checkpoint=Math.max(checkpoint,2);
    if(!seen && tabs.includes(p.floor)){
      seen=true;freeze(false);tone(641,.2,.028);dust(p.x,p.y,rose,22,148)
    }
    if(p.floor===save&&checkpoint<3){
      checkpoint=3;freeze(false);tone(659,.2,.032);
    }
    if(p.floor===wharf&&checkpoint<4){
      checkpoint=4;freeze(false);tone(697,.19,.032)
    }
    const file=files.indexOf(p.floor);
    if(file>=0&&!filesOn[file]){
      filesOn[file]=true;dust(p.x,p.y,'#fff596',24,140);tone(580+file*120,.17,.04);
    }
    if(filesOn.every(Boolean)&&!loaded){
      loaded=true;checkpoint=5;restoreCue=1;hp=3;tone(880,.27,.041)
    }
    restoreCue=Math.max(0,restoreCue-dt);
    hearts.forEach(([x,y],i)=>{
      if(coins[i]||Math.hypot(p.x-x,p.y-33-y)>42)return;
      coins[i]=true;dust(x,y,'#ffdb7a',8,76);tone(550+i%4*84,.13,.024);
    });
    const target=clamp(p.x-440,0,4380);
    camera+=(target-camera)*(1-Math.exp(-5.1*dt));
    if(p.x>5456&&p.floor===last){
      ending=.001;freeze(false);cinematic();shield=0
    }
    fade=clamp((p.x-1380)/3320,0,1)
  }
  // The town and the play surfaces are separate dry gouache impressions.
  // Only the sheet moves with the camera. Its grain never swims in a jump.
  let seed=3437;
  const dab=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function print(w,h,paint,depth,scale=1){
    const layer=document.createElement('canvas');
    layer.width=Math.ceil(w*scale);layer.height=Math.ceil(h*scale);
    const g=layer.getContext('2d');
    g.save();g.scale(scale,scale);g.lineCap=g.lineJoin='round';
    function mark(d,fill,stroke,width=1.7){
      const p=new Path2D(d);
      if(fill){g.fillStyle=fill;g.fill(p)}
      if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)}
    }
    function wash(y,h,...list){
      const grad=g.createLinearGradient(0,y,0,h);
      list.forEach((v,i)=>grad.addColorStop(i/(list.length-1),v));return grad
    }
    function scratch(x,y,n,l,col){
      for(let i=0;i<n;i++){
        const size=l*(.3+.7*dab())*Math.sin((i+1)*Math.PI/(n+1));
        mark('M'+(x+3*i+dab()*2)+' '+(y+dab()*3)+'l'+size*.58+' -'+size+' -'+(size*.55+1.8)+' '+size+'Z',col)
      }
    }
    function point(x,y,r,col){
      g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
    }
    paint({g,mark,wash,scratch,point});g.restore();
    window.PocketPrint?.(g,depth,'vere');
    return layer
  }
  const distant=print(1984,250,({g,mark,wash,point})=>{
    for(const near of [false,true]){
      const shade=near?'#8161a6':'#aa8bbf';
      for(let x=-18;x<1990;){
        const w=28+dab()*52,y=(near?150:100)-dab()*33+20*Math.sin(x*.014);
        const tall=x>240&&x<580&&dab()<.3;
        const top=(tall?58:26)+dab()*20;
        g.save();g.translate(x,y);
        mark('M0 0L'+w+' -1V240H1Z',near?'#b881ae':'#c697bc');
        mark('M0 0L'+w*.34+' -'+top+'L'+w*.63+' 1V240H0Z',near?'#ffc1ad':'#ffd7c5');
        mark('M-5 1L'+w*.34+' -'+(top+3)+'L'+(w-7)+' -'+(top-5)+'L'+(w+4)+' 2H'+w*.62+'L'+w*.34+' -'+(top-2)+'Z',shade);
        mark('M-5 1L'+w*.34+' -'+(top+3)+'L'+w*.62+' -'+(top-1)+'L'+w*.33+' -'+top+'Z','#ffddd1');
        const lit=near?'#ffcb99':'#efd6c1';
        if(tall){
          mark('M'+w*.33+' -'+top+'v-19l12 4 -12 4Z',shade,shade,1);
          point(w*.32,0,7,shade);point(w*.32,0,5,lit)
        }
        for(let j=0;j<4;j++)mark('M'+(w*(j%2?.75:.26))+' '+(16+Math.floor(j/2)*25)+'q3-6 6 0v11h-6Z',j%2?lit:shade);
        g.restore();x+=w+dab()*16-6
      }
    }
    mark('M0 0H1984V250H0Z',wash(48,248,'#ffceec00','#ffcddd72','#dda2d8','#9462ab'))
  },.28);
  // Stamp the irregular front bank from the same illustration as the title.
  const bank=print(1600,660,({g})=>{
    g.translate(0,-240);
    window.PocketScenes.vere({
      rand:dab,layer:(z,draw)=>{if(z===1)draw(g)},
      live:(x,y,w,h,draw)=>{g.save();draw(g,0);g.restore()}
    })
    // The title's foreground banks touch at the foot of the picture.
    // Let their tips dissolve before splitting them for the running camera.
    const tip=g.createLinearGradient(548,0,890,0);
    for(const [t,col] of [[0,'#000'],[.37,'#0000'],[.65,'#0000'],[1,'#000']])tip.addColorStop(t,col);
    g.globalCompositeOperation='destination-in';g.fillStyle=tip;g.fillRect(0,240,1600,660)
  },.94);
  // Continue the sky and the meadow beyond the playable rectangle on phones.
  // These two strips are inert, so they never touch the fixed physics viewport.
  const tallWindow=matchMedia('(max-aspect-ratio:5/6)');
  function paintMargins(){
    if(!tallWindow.matches||shell.querySelector('.j-margins'))return;
    const margins=print(620,1150,({g,mark,wash,point})=>{
      mark('M0 0H620V1150H0Z',wash(0,1150,'#413b76','#8981c4','#e2b7d4','#a171af','#423062'));
      for(let i=0;i<77;i++){
        const x=dab()*620,y=dab()*295,r=dab()*2.6;
        g.fillStyle=i%2?'#fffabeaa':'#ffdff0b8';g.fillRect(x,y,r,r)
      }
      mark('M246 91Q230 147 286 142C239 175 207 117 246 91Z','#fff4cf');
      mark('M0 210L160 152 0 215Z M357 143L620 47V50Z M348 203L543 126 389 192Z','#fbe4efa6');
      for(let i=0;i<11;i++){
        const x=345+dab()*130,y=163+dab()*96,r=2+dab()*12;
        g.save();g.translate(x,y);g.rotate(-.18);g.scale(r,r);
        mark('M-1 -1H1V.5L.5 1H-1Z','#71549a');
        mark('M-.6 -1.1H1V.48H-.6Z',i%2?'#ffb6cf':'#e2accb');
        mark('M-.6-1L1-1.1V-.8L-.55-.7Z','#fff4e3');
        g.restore()
      }
      for(let i=0;i<98;i++)point(dab()*620,821+dab()*135,dab()*2,'#fff4c796');
      g.drawImage(bank,0,0,650,660,-39,801,441,380);
      g.drawImage(bank,800,0,800,660,86,704,542,465);
    },.35);
    margins.className='j-margins';margins.setAttribute('aria-hidden','true');shell.append(margins)
  }
  paintMargins();on(tallWindow,'change',paintMargins);
  function town(){
    c.drawImage(distant,-camera*.147,375,1984,345);
    box(0,350,1280,370,grad(350,720,'#fddae000','#ffd8e445','#f3b6dd5f','#915dad'))
  }
  const cliffs=new Map();
  function earth({x,y,w}){
    if(!cliffs.has(w))cliffs.set(w,print(w+22,485,({g,mark,wash,scratch,point})=>{
      g.translate(11,33);
      const contour='M-3 2L'+w+' -2l2 36 -24 7 -4 32 -9 5 -4 61 -21 11 4 69 -52 49 -15 186H79L48 264 51 215 23 203 13 83 6 81 1 26Z';
      mark(contour,wash(10,387,'#563d7a','#8464ab','#c998cb','#ffcddd'),ink);
      g.save();g.clip(new Path2D(contour));
      for(let j=0;j<w/90;j++){
        g.save();g.translate(9+j*91,0);
        const h=120+dab()*220;
        mark('M0 8L73 21 26 '+h+' 18 '+(h*.62)+' 0 '+(h*.52)+'Z',wash(5,h,'#b77ba858','#ffd4ce4b','#fdccdf00'));
        scratch(6,52+dab()*38,10,39,'#3c2c6269');g.restore();
      }
      mark('M0 5L55 14 43 141 44 98 21 87 15 114 7 60Z M59 14L110 18 76 181 75 125 50 129Z',wash(0,192,'#ffad9f','#ff93a0','#d989bb4e'));
      mark('M'+(w-12)+' 0l-35 133 -3 -44 -29 8 12 -77Z','#cf8abd86');
      mark('M0 3L127 5 119 29 87 24 78 35 25 32Z M'+(w-248)+' 2l232 7 -63 21 -38 -6 -32 14Z','#4b2d68a1');
      g.restore();
      let lip='M-3 0',rim='M-3 8';
      for(let u=1;u<w;u+=5+dab()*10){
        lip+='L'+u+' '+(dab()*3-2);
        rim+='L'+u+' '+(9+dab()*5+4*Math.sin(u*.055))
      }
      mark(rim+'L'+w+' 12V-2H-2Z','#fa8e99');
      mark(lip+'L'+(w+2)+' 2L'+(w-22)+' 5L'+w*.39+' 4 39 8 -2 3Z','#ffe3af');
      for(let i=0;i<w*.92;i++){
        const u=dab()*w,h=1.8+dab()**2*15*(.55+.45*Math.sin(u*.065)),v=h*(.25+.45*dab());
        mark('M'+u+' 2q.8 -'+(h*.7)+' '+v+' -'+h+'l'+(1.4-v)+' '+h+'Z',['#f588a1','#c46c95','#ffe5b6','#ee7b8e'][i%4]);
        if(i%13===0){
          mark('M'+u+' 1q2 -11 9 -'+(h+8),null,'#85537e',1.25);
          point(u+9,-h-7,2.1,'#aa537e');point(u+9,-h-8,1.48,'#fff6b6')
        }
      }
      for(const u of [0,w*.33,w*.63,w-33]){
        mark('M'+u+' 6l36 -1 -16 2Z','#793267');mark('M'+u+' 1l27 -2 -13 3Z','#fff6d6')
      }
    },.69,1.23));
    c.drawImage(cliffs.get(w),x-11,y-33,w+22,485)
  }
  const frames=new Map();
  function windowFrame(x,y,w,h,col,title,alpha=1){
    const k=w+'-'+h+'-'+col;
    if(!frames.has(k))frames.set(k,print(w+18,h+18,({g,mark,wash,scratch})=>{
      g.translate(8,6);
      mark('M-4 6L'+w+' 1L'+(w+1)+' '+(h+6)+'L-6 '+(h+4)+'Z','#54336694');
      mark('M0 0L'+w+' -.4L'+(w-2)+' '+h+'L-1 '+(h-1)+'Z',wash(22,h,'#fff7e8','#fff1e6ed','#ffd9d4d9'),ink,2.6);
      mark('M1 1L'+(w-1)+' 1L'+(w-2)+' 31L1 33Z',col,ink,1.7);
      mark('M1 2L'+(w-2)+' 1L'+(w-3)+' 4L7 5 3 32Z M4 35L'+w*.6+' 33L9 37 3 '+(h-5)+'Z','#fff1c4');
      mark('M'+(w-4)+' 9L'+(w-6)+' '+(h-5)+'H12L'+(w-3)+' '+(h-2)+'Z','#dc87a196');
      scratch(w-133,29,12,21,'#3a265573');
      if(h>78)scratch(9,h-7,10,19,'#c38aac66');
      for(let i=0;i<3;i++){
        g.save();g.translate(w-71+i*24,6);
        mark('M0 1L20 0 20 21 0 20Z',i===2?'#f35684':'#ffdcc7',ink,1.35);
        mark(['M5 14L15 13','M5 6L15 5V15H5Z','M5 5L15 15M16 5L5 15'][i],null,i===2?cream:ink,2);g.restore()
      }
    },.69,1.35));
    c.save();c.globalAlpha*=alpha;
    c.drawImage(frames.get(k),x-8,y-6,w+18,h+18);
    text(title,x+15,y+17,18,pearl,'left');c.restore()
  }
  // A narrow eave of sun on the tent and the tiles also marks the two landings.
  const market=print(485,260,({g,mark,wash,scratch,point})=>{
    g.translate(16,120);
    mark('M9 10H162L155 79H9Z',wash(22,80,'#43305f','#986092','#6d4372'),ink);
    for(const x of [15,144]){
      mark('M'+x+' 10l-3 75 9 1 1-76Z','#e89579',ink);
      point(x+4,86,17,ink);point(x+4,86,13,'#8e5076');
      for(let i=0;i<6;i++){
        g.save();g.translate(x+4,86);g.rotate(Math.PI*i/3);
        mark('M0 0L0-11',null,'#ffd292',1.7);g.restore()
      }
      point(x+4,86,4,ink);point(x+3,85,2,'#fff4b4')
    }
    for(let i=0;i<20;i++){
      const x=22+i%10*13,y=42+Math.floor(i/10)*10+dab()*4;
      point(x,y,7,'#652e58');point(x-1,y-2,6,i%3===1?'#ffbd69':'#e7546d');point(x-2,y-4,1.9,'#ffefb1');
    }
    mark('M3 50H164L158 74 7 76Z','#d57d77',ink,2.2);
    mark('M3 50L164 49 163 54 8 56Z','#ffcf8c');
    mark('M5 56L163 52 151 65 38 61 31 71Z','#7541776f');
    scratch(100,71,14,16,'#5c3367a6');
    for(let j=0;j<8;j++){
      const u=j*20.75;
      mark('M'+u+' 0h21l'+(j-3.5)*1.75+' 20q-9 16-23 1Z',j%2?'#eb6882':'#ffedb8',ink,1.8)
    }
    mark('M-6 17L172 16 155 28 163 19 42 21Z','#a9457b73');
    mark('M-1 0L167 -1 166 3 0 4Z','#fff3c4');
    g.translate(242,-107);
    mark('M10 38L183 35 180 212 11 212Z',wash(40,207,'#b46c92','#ffd1af','#dc8891'),ink,2);
    mark('M118 37L181 33 179 211 120 211Z','#90557f');
    mark('M11 38L181 32 181 49 35 58 12 80Z','#56315e9c');
    mark('M14 75L28 62 24 206 12 210Z M40 61L106 58 58 65Z','#ffdea3');
    for(const x of [34,80,138]){
      g.save();g.translate(x,77);
      mark('M0 27V5Q12-22 25 3V28Z',ink,ink);
      mark('M2 24L4 4 11 -4 11 24Z M14 24V-4L21 4 23 24Z','#ffbd87');
      mark('M1 10H23V14H1Z M7 23L15 21 25 13V25H5Z',ink);g.restore()
    }
    mark('M8 116L182 115V122H10Z M16 47L22 42 17 212 12 209Z M117 47L122 43 124 210 119 210Z',ink);
    mark('M36 213V159C38 124 92 125 92 159V213Z','#53355f',ink,2);
    mark('M43 210L45 158Q60 124 83 153L49 156 47 210Z','#ffb084');
    point(78,178,3.2,sun);scratch(94,199,6,25,'#703a67a1');
    mark('M-11 44L4 0 190 -1 207 44 127 47Z','#613b70',ink,3);
    mark('M1 0L187 0 124 45H-11Z',wash(0,46,'#f58385','#a05487','#773d77'),ink,2.4);
    for(let j=0;j<4;j++){
      const y=j*11+5;
      mark('M'+(2-j*3)+' '+y+'l'+(176-j*14)+' -2 -5 4 -81 1 -5 -2Z','#653963');
    }
    mark('M0 -1L190 -2 185 4 5 5 -9 37Z M-7 42L57 40 15 45Z','#ffe9b6');
    mark('M132 45L187 3 181 16Z','#d75c80');scratch(138,40,11,20,'#331f508f')
  },.62,1.55);
  function desktop(){
    windowFrame(1153,311,299,230,'#994d80',T('设置','Settings'));
    windowFrame(1375,434,341,159,mauve,T('菜单','Menu'));
    windowFrame(1633,309,268,224,'#4f60a6',T('读取中…','Loading…'));
    for(let i=0;i<3;i++){
      const f=tabs[i];
      place(f.x+26,f.y+69,()=>{
        for(let j=0;j<3;j++){
          box(0,j*21,106-j*12,5,'#bba6c9');
          box(0,j*21,24+Math.sin(i+t+2*j)*20,5,rose)
        }
      })
    }
    place(bar.x,bar.y,()=>{
      path('M0 0H224L220 19H2Z','#fff0d7',ink,3);
      box(4,4,216*hp/3,11,'#c04576');box(4,5,216*hp/3,3,'#ff92a7');
      text('HP',-25,9,21,ink);
      path('M224 23C204 5 198-12 212-14Q220-17 225-10C240-25 257-5 224 23Z',rose,ink,2)
    })
  }
  function portal(){
    const x=5512,y=302;
    place(x,y,()=>{
      for(let j=0;j<14;j++)place(0,0,()=>{
        const h=84+Math.sin(48*j+1)*49;
        path('M-11-35L0-'+h+' 6-42Z',j%2?'#42235e':'#271b46')
      },1,j*.45+Math.sin(t+j)*.017);
      oval(0,0,77,94,'#191834');
      path('M34-63C-29-56-44 8 19 51C-64 47-75-60 34-63Z','#f7d7e5');
      path('M15-4L19 9 29 11 18 15 14 27 11 15 1 11 11 8Z',cream);
      for(let j=0;j<12;j++)box(Math.sin(t*2+j*81)*84,-80+j*14,10+19*Math.sin(j),3,j%2?'#49e0d5':'#ff4791')
    },1,.06*Math.cos(t))
  }
  function hero(){
    if(shield>0&&Math.sin(shield*32)<-.4)return;
    place(p.x,p.y,()=>{
      c.scale(p.face,1);
      const k=p.floor?Math.sin(p.step):.87;
      if(p.floor)oval(0,1,24,5,'#34215263');
      for(const j of [-1,1])place(j*5,-24,()=>{
        path('M-4 0L3 0 3 15 9 19 7 23H-5Z',ink,ink,2);box(-4,7,8,6,'#e99cb3')
      },1,j*k*.61);
      c.translate(0,p.squash*26+Math.abs(k)*1.6);
      path('M-4-39Q-15-40-29-'+(31+4*Math.sin(t*6))+'L-35-39 0-46Z',rose,ink,1.5);
      path('M-8-42L8-43 14-16Q-8-11-20-21Z',mauve,ink,2);
      path('M-9-40L7-39 3-17 -8-19Z','#fff0ce');
      path('M-19-20L-14-16 5-14 14-17',null,ink,2);
      path('M-8-39Q-16-25-4-25L7-30',null,'#49305e',5);
      oval(6,-30,4,4,'#ffceb7');
      path('M-14-54L-27-57 -13-45C-7-34 15-34 16-50L23-58 13-56Z','#ffd6c0',ink,2);
      path('M-23-52C-16-53-23-75 2-75Q18-74 20-53Q11-54 7-65Q6-54-6-50L-5-55Q-11-41-22-47L-17-50Z',grad(-76,-47,'#fffbd7','#ffecaa','#e2a47f'),ink,2);
      // Backlit fringe, a few loose tips and a narrow vermilion binding.
      path('M-22-52Q-14-55-12-63L-12-58Q4-61 7-70L5-62Q-2-51-7-50L-6-55Q-9-46-22-47L-15-50Z','#cd8974');
      path('M-17-61Q-12-74 2-74L-8-69 -6-67Z M-4-67L3-71 2-67Z M9-71Q17-68 18-57L15-62Z','#fffef1');
      path('M-24-53Q-24-69-12-68M1-74Q3-78 10-76M-17-50Q-22-44-28-47',null,ink,1.45);
      path('M-18-20L-10-35 -13-20 -5-18 9-17 -4-15Z','#ffd3c9');
      path('M-30-39L-11-44 -14-41 -24-38Z','#ffe0ad');
      oval(3,-47,2.1,3.8,ink);oval(13,-48,1.8,3.5,ink);oval(-4,-44,3,1.4,'#ee8a85');
      path('M-3-40L4-35 10-41Z',rose,ink,1.2)
    })
  }

  const disks=[false,true].map(ok=>print(106,106,({g,mark,wash,scratch})=>{
    g.translate(53,53);
    mark('M-46-46L31-47 46-31 45 44 -47 45Z',wash(-46,45,ok?'#aa90c9':'#8960a7',ok?'#74549d':'#533974'),ink,3.5);
    mark('M-44 30L-44-42 -39-43 -40-6Z M31-42L42-31 29-33Z','#ffb8c0');
    mark('M-32-45L23-46 22-10 -32-8Z','#cfb9d5',ink,2.1);
    mark('M-29-44H21V-40H-29Z M-29-16L3-45H14L-17-13Z','#fff0cb');
    mark('M0-41L13-42 14-16 1-15Z',ink);
    scratch(-22,-12,5,11,'#643c848c');
    mark('M-31 3L32 2 31 43 -31 44Z',wash(3,43,'#fff6d6','#ffdda8'),ink,1.9);
    if(ok)mark('M-17 20L-14 17 -4 26 16 9 19 13 -4 35Z','#387975');
    else mark('M-26 10L25 9 24 14 -25 15Z M-25 20L5 19 4 23 -25 24Z M-25 29L17 28 20 31 -24 33Z','#c35979');
    mark('M-42 32H-35V39H-42Z M35 32H41V39H35Z','#3a2754');
  },.87,1.6));
  function floppy(x,y,s=1,ok=false){
    c.drawImage(disks[ok?1:0],x-53*s,y-53*s,106*s,106*s)
  }
  function gate(){
    for(const [x,y] of [[2485,322],[3560,327]]){
      place(x,y,()=>{
        path('M-5 0L-4-98H4L5 0Z',ink);
        path('M0-98Q27-105 39-98T81-106L75-84 83-70Q61-55 42-64T1-64Z',grad(-106,-61,'#fe9678','#ea6584','#b14279'),ink);
        path('M3-96L20-99 4-94 7-67Z M43-96Q65-90 78-102L64-95Z','#ffd799');
        path('M5-95L16-89 10-65 6-65Z M18-65L27-76 26-66Z','#a23d726f');
        path('M39-91L42-84 51-82 42-78 39-70 36-78 26-82 36-84Z',cream)
      })
    }
    place(2600,345,()=>floppy(0,0,.58,true));
    place(3630,351,()=>floppy(0,0,.58,true));
    const stamp=connected?'✓':paused?'▶':'Ⅱ';
    for(let i=0;i<12;i++)box(2902+i*43,437,19,3,'#fff1d6a3');
    windowFrame(ferry.x,ferry.y,ferry.w,63,ride?'#417980':'#ae527c',stamp+' '+T('重试','Retry'),paused||ride?1:.63);
    if(ride)box(ferry.x+12,ferry.y+44,191*(ferry.x-2888)/288,7,'#5cab8f');
    for(const [i,file] of files.entries()){
      const ok=filesOn[i];
      windowFrame(file.x,file.y,file.w,145,ok?'#448582':'#604388',T(['钟楼','市集','我家'][i],['Clock','Market','Home'][i]));
      floppy(file.x+101,file.y+86,.8,ok);
      if(!ok)place(file.x+98,file.y-93+Math.sin(t*3+i)*3,()=>{
        path('M-13-4L0 7 13-4',null,cream,8);path('M-13-4L0 7 13-4',null,ink,3)
      })
    }
    if(!loaded){
      for(let i=0;i<16;i++)box(4835+i*17,342,8,3,'#fff8e7aa');
      return
    }
    place(restore.x,restore.y,()=>{
      windowFrame(0,0,restore.w,80,mauve, T('恢复存档','Restore'));
      box(15,47,236,17,ink);box(18,50,230*(1-restoreCue),11,'#79d4b8');
      if(restoreCue>.05)box(0,-2,restore.w,4,'#fff7b9')
    })
  }
  function world(){
    town();
    if(fade>0){
      c.save();c.globalAlpha=fade;
      box(0,0,1280,720,grad(0,720,'#211b4cf7','#484990eb','#fbacc6bf','#8e68a17d'));
      for(let i=0;i<163;i++){
        const b=1+.8*Math.sin(t*1.62+i*3);
        oval((i*318-9*t-camera*.047+2560)%1280,i*193%451,b,b,'#fff4dcb2')
      }
      place(1007-camera*.033,182,()=>{
        path('M5-72C-54-31-39 64 60 46C29 116-75 79-75 5Q-75-59 5-72Z','#ffebbfc2')
      },.8);
      c.restore()
    }
    c.save();c.translate(-camera,0);
    if(camera<1130){
      c.drawImage(market,314,336,485,260);earth(street);
      windowFrame(cloud.x,cloud.y,cloud.w,47,paused?'#426988':'#d45782',paused?'▶':'Ⅱ',paused?1:.57)
    }
    if(camera<2280)desktop();
    if(camera>1020&&camera<2880)earth(save);
    if(camera>2120&&camera<3860)earth(wharf);
    if(camera>1070)gate();
    if(camera>3850){earth(last);portal()}
    hearts.forEach(([x,y],i)=>{
      if(coins[i]||x<camera-20||x>camera+1300)return;
      place(x,y+4*Math.sin(2*t+i),()=>{
        path('M-12-4L-7-12 3-14 10-9 12 4 6 11 -4 13 -10 7Z','#d87851','#88405e',1.55);path('M-10-4L-7-11 4-12 9-8 6 6 -2 9 -8 7Z','#ffd16b');path('M-10-5L-6-11 3-12 -6-8Z','#fffce5');
        path('M0 -9L3 -2 6 0 3 2 0 8 -3 2 -6 0 -3 -2Z',cream)
      })
    });
    hero();c.restore();
    c.save();
    c.globalAlpha=.96;
    c.drawImage(bank,0,0,680,660,-camera*.032,521,564,290);
    c.drawImage(bank,770,0,830,660,681-camera*.036,239,800,492);
    c.restore();
    if(fade>.1){
      for(let j=0;j<4;j++){
        const X=1170+180*Math.sin(j*4+t*2.3),Y=180+j*95;
        box(X,Y,100*fade,2,j%2?'#fd469676':'#7dfdffb9');
        box(X-46,Y+4,100*fade,3,'#60408468')
      }
    }
  }
  function advice(){
    if(shield>.2&&fell)return fell===2?T('生命耗尽，已从上个存档点重新开始','Out of health. Back at your last checkpoint.'):T('跌落会损失一格生命。再试一次。','A fall costs one heart. Try again.');
    if(checkpoint>=4){
      if(!loaded)return T('依次落在三个文件窗口上，找回小镇　','Land on all three files to restore the town　')+filesOn.filter(Boolean).length+' / 3';
      return T('沿着恢复的进度条，走进月牙裂隙','Cross the restored progress bar to the crescent rift.');
    }
    if(checkpoint===3){
      if(!ride&&paused&&p.floor===ferry)return T('按 ▶ 或 P，搭窗口去对岸','Resume with ▶ or P and ride across.');
      if(!ride&&!paused)return T('再按一次暂停，把「重试」窗口固定在岸边','Pause to hold the Retry window by the ledge.');
      if(!ride)return T('跳上「重试」窗口，先别恢复时间','Jump onto Retry. Keep time frozen for now.');
      if(paused&&!connected)return T('按 ▶ 或 P 让窗口继续移动','Press ▶ or P to keep moving.');
      if(!connected)return T('别动，等窗口把你送到对岸。','Stand still. Let the window carry you.');
      return T('向右跳到插旗的存档点','Jump right to the checkpoint flag.')
    }
    if(p.x>1680)return T('踩着自己的血条，跳到红旗旁边','Use your health bar to reach the red flag.');
    if(p.x>1110||seen)return T('踩着窗口的上边框，穿过桌面','Cross the desktop along the window frames.');
    if(paused)return T('时间停了，跳到暂停键上，再跳向「设置」','Time is frozen. Jump onto Ⅱ, then Settings.');
    if(p.x>521||checkpoint>0)return T('按 P 或点右上角 Ⅱ，把暂停键变成踏板','Press P or tap Ⅱ to make the moving button solid.');
    if(!walked)return touchMode()?T('按住 →，向右走到第一枚金币','Hold → and walk to the first coin.'):T('按 A、D 左右移动，走到第一枚金币','Use A and D to reach the first coin.');
    return touchMode()?T('按住 → 再按 ↑，踩着货摊跳上屋顶','Hold → and tap ↑ to climb the stall and roof.'):T('向右跑，按空格跳上货摊，再跳上屋顶','Run right and press Space to climb the stall and roof.')
  }
  function rollCredits(){
    const k=smooth(ending/1.35),close=smooth((ending-1.19)/1.3),flash=smooth((ending-2.57)/.45);
    c.save();
    const x=5512-camera,y=302;
    if(k>.001){
      c.globalAlpha=k;
      oval(x+(640-x)*k,y,102+872*k,119+834*k,grad(0,720,'#191735','#503868','#855583'));
      for(let i=0;i<88;i++){
        const a=i*2.46+k,r=(i*173%670)*k;
        oval(640+Math.cos(a)*r,284+Math.sin(a)*r,1.25,1.35,cream)
      }
      c.globalAlpha=1
    }
    c.save();
    const scale=1-.855*close;
    c.translate(640,281);c.scale(scale,scale);
    if(k>.04){
      c.globalAlpha=k;
      windowFrame(-286,-165,572,317,mauve,T('维尔','Vere'));
      c.save();c.beginPath();c.rect(-280,-131,561,278);c.clip();
      c.translate(-278,-130);c.scale(.44,.44);
      box(0,0,1280,720,grad(0,720,'#90c9ff','#ffded6'));town();
      c.restore();
      if(!flash)floppy(0,0,.01+close*1.12/scale,false)
    }
    c.restore();
    if(flash>0){
      place(640,273,()=>floppy(0,0,1.13,true),1+Math.sin(flash*Math.PI)*.14);
      for(let j=0;j<11;j++){
        const a=j*2.42,r=(94+10*j)*flash;
        place(640+Math.sin(a)*r,276+Math.cos(a)*r,()=>{
          path('M0-12L3-2 12 0 3 3 0 12 -3 3 -12 0 -3-3Z','#ffe8a2')
        },flash*.65)
      }
    }
    c.restore()
  }
  function draw(){
    world();
    if(ending){rollCredits();return}
    if(dialog){
      hint(T('以前，小镇的每一天都一模一样。直到有一天，暂停键从天上掉了下来。点按继续 ▸','Every day felt the same until the pause button fell from the sky. Tap to continue ▸'));
      if(portable())return;
      windowFrame(174,79,899,145,'#555893','Vere');
      text(T('以前，小镇的每一天都一模一样。','Every day in this town used to feel the same.'),205,145,23,ink,'left');
      text(T('直到有一天，暂停键从天上掉了下来。','Until the pause button fell out of the sky.'),205,186,23,ink,'left');
      text(touchMode()?T('点按继续  ▸','Tap  ▸'):T('回车继续  ▸','Enter  ▸'),1047,185,19,mauve,'right');
      return
    }
    const line=advice();
    hint(line);
    if(!portable())place(634,99,()=>{
      path('M-352-19L-214-21 -133-20 125-23 343-21 336-15 350-13 339 14 345 17 203 19 -216 21 -340 20 -336 13 -353 11 -346-8Z','#fff5e3e6');path('M-351-21L-113-23 -288-19Z M132 20L349 14 322 19Z',ink);text(line,0,0,21)
    });
    place(111,95,()=>{
      text('HP',0,0,18,fade>.45?cream:ink,'left');
      path('M31-11L146-10 145 10 32 9Z',ink);box(36,-7,106,12,pearl);
      box(36,-7,106*hp/3,12,rose);
      path('M36-7l'+106*hp/3+' 0 -4 2 -21 .4Z',pearl);path('M71-7L72 6M106-7L107 6',null,ink,1.3)
    });
    place(1131,96,()=>{
      path('M-57-3L-49-13 -39-11 -33-6 -33 5 -42 13 -51 10 -57 4Z','#ee9450','#a13f5f');path('M-54-3L-48-12 -39-10 -35-4 -39 6 -46 9 -53 6Z','#ffdb78');path('M-46-10L-43-3 -39 0 -44 2 -46 7 -49 1 -52-2 -49-3Z',cream);
      text(coins.filter(Boolean).length+' / '+hearts.length,-22,1,22,fade>.4?cream:ink,'left')
    })
  }
  return {step,reset,press,draw,click,get camera(){return camera}}
}

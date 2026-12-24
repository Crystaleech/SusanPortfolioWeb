/* The plateau belongs to the title painting. Reuse its six planes and its
   own projection, so the three possible routes meet the printed stones. */
(()=>{
  'use strict';
  const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
  const stage=$('.ink-board .ink-prop'),factory=window.PocketScenes?.five;
  if(!stage||!factory||document.documentElement.dataset.edition!=='five'||$('.wx-board'))return;
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const compact=matchMedia('(max-width:860px),(max-height:559px)');
  const zh=document.documentElement.lang.startsWith('zh');
  function sheet(w=1600,h=900,cls=''){
    const n=document.createElement('canvas');
    n.width=w;n.height=h;n.className=cls;n.setAttribute('aria-hidden','true');
    return n;
  }
  // Collect the distant washes and a separate foreground. The local seeded
  // pass is also available on reduced-motion devices where no camera runs.
  const hills=sheet(),ledge=sheet(),wood=sheet();
  const previous=factory.board;
  let seed=[...'five'].reduce((n,s)=>(Math.imul(31,n)+s.charCodeAt(0))>>>0,113);
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  factory({rand,layer:(depth,draw)=>{
    if(depth===1)return;
    const c=(depth===.8?wood:depth===.59?ledge:hills).getContext('2d');
    c.save();draw(c);c.restore();
  }});
  const drawBoard=factory.board;
  if(previous)factory.board=previous;
  const print=(el,d)=>window.PocketPrint?.(el.getContext('2d'),d,'five');
  print(hills,.24);print(ledge,.59);print(wood,.8);
  function strip(parent,src,x,y,w,h,cls) {
    const el=sheet(w,h,cls);
    el.getContext('2d').drawImage(src,x,y,w,h,0,0,w,h);
    parent.prepend(el);
    return el;
  }
  // The pines frame the rules. In the playtest, the same cliff appears
  // without the pieces. End with the unoccupied valley instead of a second cover.
  strip($('#rules'),wood,0,0,969,610,'wx-pine');
  strip($('.ink-tests'),hills,76,97,823,648,'wx-falls');
  strip($('.ink-horizon'),hills,0,70,1600,672,'wx-ending');
  strip($('#overview>.ink-pass'),hills,0,309,1600,392,'wx-mist');
  const button=document.createElement('button');
  button.type='button';button.className='wx-board';
  button.setAttribute('aria-label',zh?'切换棋盘上的移动路线':'Cycle through movement paths');
  stage.removeAttribute('aria-hidden');
  stage.querySelector('svg').remove();
  stage.append(button);
  const painting=sheet(904,566,'wx-plate'),traces=sheet(904,566,'wx-trace');
  button.append(painting,traces);
  const c=painting.getContext('2d'),traceInk=traces.getContext('2d');
  const ox=696,oy=265;
  c.drawImage(hills,-ox,-oy);
  c.drawImage(ledge,-ox,-oy);
  const site=([i,j])=>{
    const s=1/(1-j*145.5*.00105);
    return [1096-ox+s*97*Math.sqrt(3)*(i+j*.5),536-oy+.383*j*145.5*s];
  };
  // The title sequence starts above the forest hex. Taking the shorter
  // way through that hex, going left or going right leads to the same white stone.
  const routes=[
    [[0,-1],[0,0],[-1,1]],
    [[0,-1],[-1,0],[-1,1]],
    [[0,-1],[1,-1],[1,0],[0,1],[-1,1]]
  ].map(path=>path.map(site));
  const colors=['#1b716d','#be3920','#8f621f'];
  let frame=0,choice=0,visible=false;
  function stroke(ctx,i,u){
    const route=routes[i],end=(route.length-1)*u;
    ctx.lineJoin='round';ctx.lineCap='round';
    const [x,y]=route[0];
    let tip=[x,y];
    ctx.beginPath();
    ctx.moveTo(x,y);
    for(let j=1;j<=Math.ceil(end);j++){
      const f=Math.min(1,end-j+1),[ax,ay]=route[j-1],[bx,by]=route[j];
      tip=[ax+(bx-ax)*f,ay+(by-ay)*f];
      ctx.lineTo(...tip);
    }
    ctx.strokeStyle='#fff6d7';ctx.lineWidth=11;ctx.stroke();
    ctx.strokeStyle=colors[i];ctx.lineWidth=5;ctx.stroke();
    for(let j=1;j<route.length-1&&j<=end;j++){
      ctx.beginPath();ctx.ellipse(...route[j],10,6,0,0,Math.PI*2);
      ctx.fillStyle=colors[i];ctx.fill();ctx.strokeStyle='#fff8dc';ctx.lineWidth=2;ctx.stroke();
    }
    if(u<1){
      ctx.beginPath();ctx.ellipse(...tip,9,6,0,0,Math.PI*2);
      ctx.fillStyle='#f6c669';ctx.fill();
    }
    // Keep the line beneath the stones including at shared vertices.
    for(const [i,j] of [[0,-1],[-1,1],[1,0],[0,1]]){
      const [a,b]=site([i,j]),s=1/(1-j*145.5*.00105);
      ctx.save();ctx.beginPath();ctx.ellipse(a,b-4*s,39*s,18*s,0,0,Math.PI*2);ctx.clip();
      ctx.drawImage(painting,0,0);ctx.restore();
    }
  }
  function paint(i,u){
    traceInk.clearRect(0,0,904,566);
    stroke(traceInk,i,u);
  }
  const ease=t=>{const f=Math.max(0,Math.min(1,t));return f*f*(3-2*f)};
  // Reuse the opening's own red stone, cast shadow and projection. Only the
  // small area around the stone needs repainting. The camera stays at rest.
  function firstMove(plane){
    const overlay=sheet(1600,900,'vista wx-opening');
    const ink=overlay.getContext('2d'),start=performance.now();
    const [x,y]=routes[0][0],map=(x,y)=>[x,y,1];
    plane.after(overlay);
    ink.translate(ox,oy);
    function play(now){
      const ms=now-start;
      if(still.matches||ms>=2460||$('.ed-front').getBoundingClientRect().bottom<=0){
        overlay.remove();return;
      }
      overlay.style.transform=plane.style.transform;
      ink.clearRect(170,110,330,285);
      if(ms<810){
        const fall=Math.max(0,Math.min(1,(ms-265)/342));
        const bounce=Math.sin(Math.PI*ease((ms-607)/198));
        const height=55*ease(ms/265)*(1-fall*fall)+6*bounce;
        ink.save();
        ink.beginPath();
        ink.ellipse(x,y-4,38,18,0,0,Math.PI*2);
        ink.moveTo(x+38,y-4-height);
        ink.ellipse(x,y-4-height,38,18,0,0,Math.PI*2);
        ink.clip();
        ink.translate(-ox,-oy);
        drawBoard(ink,{map,thickness:1,altitude:height*(1+145.5*.00105)});
        ink.restore();
      }
      if(ms>810){
        ink.save();
        ink.globalAlpha=1-ease((ms-1820)/640);
        stroke(ink,0,ease((ms-810)/940));
        ink.restore();
      }
      requestAnimationFrame(play);
    }
    requestAnimationFrame(play);
  }
  // edition.js builds the six planes only on the first visible frame.
  if(!still.matches&&drawBoard){
    const scene=$('.ed-scene');
    const ready=()=>{
      const plane=scene.querySelector('.vista[data-depth="0.59"]');
      if(!plane)return;
      pending.disconnect();
      if(!still.matches)firstMove(plane);
    };
    const pending=new MutationObserver(ready);
    pending.observe(scene,{childList:true});
    ready();
  }
  function choose(i,animate=true){
    choice=i;cancelAnimationFrame(frame);
    if(still.matches||!visible||!animate){paint(i,1);return}
    const start=performance.now(),duration=700+routes[i].length*105;
    function trace(now){
      const t=(now-start)/duration;
      paint(i,ease(t));
      if(t<1)frame=requestAnimationFrame(trace);
    }
    frame=requestAnimationFrame(trace);
  }
  let manualUntil=0;
  button.addEventListener('click',()=>{
    manualUntil=performance.now()+1350;
    choose((choice+1)%routes.length);
  });
  new MutationObserver(()=>{
    if(visible&&!compact.matches&&performance.now()>=manualUntil){
      const i=+stage.dataset.beat;
      const target=i===4?2:i===3?1:0;
      if(target!==choice)choose(target);
    }
  }).observe(stage,{attributes:true,attributeFilter:['data-beat']});
  // Wait until the stone itself is on screen before starting the route.
  let seen=false;
  new IntersectionObserver(([row])=>{
    visible=row.intersectionRatio>=.42;
    if(visible&&!seen){seen=true;choose(choice)}
    else if(!visible&&seen)choose(choice,false);
  },{threshold:.42}).observe(button);
  const watch=new IntersectionObserver(entries=>{
    for(const row of entries)row.target.classList.toggle('wx-in',row.isIntersecting);
  },{rootMargin:'0px 0px -8% 0px'});
  [$('.wx-pine'),$('.wx-falls'),$('.wx-ending')].forEach(n=>watch.observe(n));
  still.addEventListener('change',()=>choose(choice,false));
  // The ten original rules remain selectable by keyboard and on touch.
  const wheel=$('.ink-wheel svg');
  const symbols=[...wheel.querySelectorAll(':scope>g[transform]')];
  const links=[...wheel.querySelectorAll('.ink-link')];
  const rows=all('.ink-wheel h3+ul li');
  // Cut the ink *under* the five names so the paper is visible through them.
  const ns=wheel.namespaceURI;
  const mask=document.createElementNS(ns,'mask');
  mask.id='wx-names';
  mask.setAttribute('maskUnits','userSpaceOnUse');
  mask.innerHTML='<rect width="450" height="450" fill="white"/>';
  for(const symbol of symbols){
    const gap=document.createElementNS(ns,'ellipse');
    gap.setAttribute('transform',symbol.getAttribute('transform'));
    gap.setAttribute('rx',zh?33:43);gap.setAttribute('ry',zh?33:24);
    mask.append(gap);
  }
  const strokes=document.createElementNS(ns,'g');
  strokes.setAttribute('mask','url(#wx-names)');
  strokes.append(wheel.querySelector(':scope>g'),...links);
  wheel.prepend(mask,strokes);
  const elements=zh?[...'金水木火土']:['Metal','Water','Wood','Fire','Earth'];
  symbols.forEach((symbol,i)=>{
    symbol.querySelector('text').textContent=elements[i];
    symbol.querySelector('text').setAttribute('y',zh?14:8);
  });
  function light(i){
    const a=i<5?i:[0,2,4,1,3][i-5],b=(a+(i<5?1:2))%5;
    links.forEach((line,j)=>line.classList.toggle('ink-lit',j===i));
    rows.forEach((row,j)=>row.classList.toggle('ink-lit',j===i));
    symbols.forEach((g,j)=>g.classList.toggle('ink-lit',a===j||b===j));
    wheel.classList.toggle('ink-opposes',i>=5);
  }
  rows.forEach((row,i)=>{
    const btn=document.createElement('button');btn.className='wx-rule';btn.type='button';
    btn.append(...row.childNodes);row.append(btn);
    btn.onfocus=btn.onclick=()=>light(i);
  });
  // Put the comparison immediately beside its rules when the page stacks.
  const wheelStage=wheel.closest('.ink-prop'),wheelScene=$('.ink-wheel');
  const align=()=>{
    if(compact.matches)rows[0].closest('.grid').before(wheelStage);
    else wheelScene.prepend(wheelStage);
  };
  compact.addEventListener('change',align);
  align();
  document.documentElement.classList.add('wx-reading');
  // A single wash runs out of the last ivory stone on the cover. The paper
  // does not move relative to the type. Only the leading stone and the wet
  // edge advance, with the same relief and pigments as the title board.
  const book=$('main'),river=sheet(1,1,'wx-river'),brush=river.getContext('2d');
  book.append(river);
  const terrain=['#738e76','#287059','#936742','#357c9c','#ba462a','#876443'];
  const tiles=sheet(1440,216),tile=tiles.getContext('2d');
  function landform(index){
    tile.save();tile.translate(120+240*index,128);
    const ink=(color,d)=>{tile.fillStyle=color;tile.fill(new Path2D(d))};
    const face=tile.createLinearGradient(0,-49,0,44);
    face.addColorStop(0,'#f2f4dc');face.addColorStop(1,'#abd2ca');
    ink('#0d3e50','M-94 -20L-1 -50 95 -22 93 42 2 74 -96 45Z');
    ink('#337082','M-93 10L-3 42 2 74 -94 44Z');
    ink('#215162','M1 47L94 13 92 40 3 71Z');
    ink('#6c9c9e','M-87 24L-42 39 -86 28 -89 40 M-35 54L-20 52 -30 59Z');
    ink(face,'M-91 -20L-1 -48 92 -20 93 15 1 45 -92 17Z');
    ink(terrain[index]+'90','M-91 -20L-1 -48 92 -20 45 -3 76 -10 10 17 -21 10 -55 23 -92 17Z');
    ink('#ffffde','M-90 14L-10 39 -55 28 -49 32Z M4 43L88 15 45 32 48 28Z');
    if(index===1){
      for(const [x,y,s] of [[-53,3,.89],[6,-16,1.15],[47,-6,.77],[-18,6,.65]]){
        tile.save();tile.translate(x,y);tile.scale(s,s);
        ink('#083a42','M-4 5L-5 -8 -29 -8 -10 -37 -22 -31 -6 -62 -14 -58 1 -97 15 -60 7 -64 23 -33 9 -38 28 -12 4 -10 4 4Z');
        ink('#598970','M1 -96L4 -70 0 -75 -6 -55 1 -60 -8 -35 -1 -40 -16 -16 -27 -9 -10 -37 -22 -31 -6 -62 -14 -58Z');
        ink('#e9eabb','M0 -96L-4 -71 -7 -75 -13 -61Z');
        tile.restore();
      }
    }else if(index===2){
      ink('#275369','M-90 -9L-47 -64 -39 -56 -1 -115 35 -48 53 -69 90 -7 37 10 -41 11Z');
      ink('#818c82','M-90 -9L-46 -64 -49 -29 1 -115 -12 -59 -5 -70 -4 -45 -34 -8 -23 -6 -44 11Z M7 -17L53 -68 47 -30 62 -41 46 -19Z');
      ink('#fff5d2','M-28 -74L-1 -115 18 -78 5 -87 -1 -80 -6 -91 -14 -80 -14 -86Z M-63 -43L-46 -64 -39 -55 -48 -55Z');
    }else if(index===3){
      ink('#1a6785','M-91 -20L-18 -42Q-43 -14 -1 -15T58 2L76 19 1 44 -19 36Q49 10 -21 2T-91 -20');
      ink('#64c8c5','M-84 -20L-43 -31Q-69 -2 -8 -10T58 6Q53 -7 -13 -3T-84 -20 M62 15L-1 43 -2 68 61 49Z');
      ink('#ebfff2','M-59 -24Q-51 -4 -11 -14Q-47 -6 -59 -24 M33 20L-1 42 0 60 5 44Z M17 3L60 -1 22 1Z');
    }else if(index===4){
      ink('#4f3b3d','M-90 -12L-46 -39 -25 -78 17 -72 53 -25 88 -6 14 16Z');
      ink('#9f5141','M-87 -12L-33 -62 -26 -77 -8 -68 -17 -50 -20 -54 -28 -24 -13 -7 -57 -21Z');
      ink('#e2502b','M-25 -78L17 -72 -4 -62 -9 -28 14 -12 -4 7 55 21 12 39 -46 9 -13 -10 -24 -26 -19 -63Z');
      ink('#ffda7d','M-25 -78L18 -72 -7 -68 -22 -72 M-16 -56L-14 -27 3 -12 -16 10 26 31 -29 8 -5 -10 -19 -22Z M-18 -85L-5 -118 -10 -86ZM4 -89L24 -106 11 -88Z');
    }else if(index===5){
      ink('#7a5c36','M-76 -7L-78 -39 -56 -57 -28 -31 -24 -94 9 -116 34 -76 25 -24 56 -69 76 -40 65 -8 6 7Z');
      ink('#e5aa5a','M-78 -39L-56 -57 -54 -29 -30 -8 -60 -13 M-22 -93L9 -116 8 -70 -8 -6 -23 -11 M29 -21L56 -69 48 -15 11 -1Z');
      ink('#fff4c4','M-22 -93L9 -116 -3 -80 17 -72 7 -69 -8 -75 M-78 -39L-56 -57 -63 -34Z');
    }else ink('#629471','M-79 -12Q-19 -44 72 -11L19 4 32 -3 -31 9Z');
    tile.restore();
  }
  terrain.forEach((_,i)=>landform(i));
  print(tiles,.59);
  // The same sun travels clockwise for generation and cuts across two
  // vertices for control. The paper mask catches it beneath the names.
  const glint=document.createElementNS(ns,'circle');
  glint.setAttribute('r','7');
  glint.setAttribute('fill','#ed904e');
  glint.setAttribute('stroke','#fff9d4');
  glint.setAttribute('stroke-width','2.5');
  glint.setAttribute('visibility','hidden');
  strokes.append(glint);
  let orbit=0;
  function transfer(){
    cancelAnimationFrame(orbit);
    glint.setAttribute('visibility','hidden');
    const path=links.find(el=>el.classList.contains('ink-lit'));
    if(still.matches||!path)return;
    const start=performance.now(),distance=path.getTotalLength();
    function travel(now){
      const t=clamp((now-start)/690);
      const pos=path.getPointAtLength(distance*(1-(1-t)**2));
      glint.setAttribute('visibility',t===1?'hidden':'visible');
      glint.setAttribute('cx',pos.x);glint.setAttribute('cy',pos.y);
      if(t<1)orbit=requestAnimationFrame(travel);
    }
    orbit=requestAnimationFrame(travel);
  }
  const changing=new MutationObserver(transfer);
  links.forEach(n=>changing.observe(n,{attributes:true,attributeFilter:['class']}));
  still.addEventListener('change',transfer);
  const red=sheet(88,48),stamp=red.getContext('2d');
  stamp.translate(44,28);stamp.scale(.87,.87);
  stamp.clip(new Path2D('M-39 2C-37 -16 -25 -22 -4 -22C22 -23 41 -13 39 2Q35 14 -5 13Q-34 13 -39 2Z'));
  stamp.resetTransform();
  stamp.drawImage(ledge,44-ox-routes[0][0][0],28-oy-routes[0][0][1]);
  const mark=(el,frac=.5)=>el.getBoundingClientRect().top+scrollY+frac*el.getBoundingClientRect().height;
  const clamp=t=>Math.max(0,Math.min(1,t));
  let route=[],gates=[],dpr=1,paperW,paperH,gutter,progress,handle=0,last=0;
  const guideRows=all('#systems .ink-labelled tbody tr');
  const setupRows=all('#setup>.panel:last-child tbody tr');
  const riverEnd=$('.wx-ending');
  const mapCells=[0,1,2,4,3,5];
  const wideBoard=matchMedia('(min-width:961px) and (min-height:560px)');
  // Whole columns and the two real D20 / AP tables supply the landmarks.
  // Carry the current across the paper only in the open air between them.
  function survey(){
    paperW=document.documentElement.clientWidth;paperH=innerHeight;
    dpr=Math.min(1.5,devicePixelRatio);
    river.width=Math.round(paperW*dpr);river.height=Math.round(paperH*dpr);
    gutter=$('#setup').getBoundingClientRect().left;
    const W=paperW,G=gutter,wide=wideBoard.matches;
    const front=$('.ed-paint'),rect=front.getBoundingClientRect();
    const s=Math.max(rect.width/1600,rect.height/900)*1.066;
    const [cx,cy]=getComputedStyle($('.ed-scene .vista')||front).objectPosition.split(' ').map(v=>parseFloat(v)/100);
    const [a,b]=site([-1,1]);
    const fromX=rect.left+(rect.width-1600*s)*cx+(ox+a)*s;
    const fromY=rect.top+scrollY+(rect.height-900*s)*cy+(oy+b)*s;
    const gap=$('#overview>.ink-pass'),low=mark(gap,1),high=mark(gap,0);
    const L=t=>Math.max(10,G*t),R=t=>W-L(t);
    const nodes=[];
    const add=(x,y,w=1,k=-1,size=0)=>{
      if(!Number.isFinite(y)||y<=nodes.at(-1)?.y+4)return;
      nodes.push({x,y,w});
      if(k>=0)gates.push({x,y,k,size:Math.min(size||G*.6,88)});
    };
    const edge=(isRight,t,el,k=-1,f=.5)=>add((isRight?R:L)(t),mark(el,f),1,k);
    gates=[];
    const narrow=W<761||rect.height<$('.ed-front').clientHeight-2;
    add(narrow?W*.926:Math.min(W*.85,fromX),narrow?rect.top+scrollY+rect.height*.67:fromY+12*s,.04);
    add(R(.72),mark($('.ed-front'),.97),1.6);
    add(R(.45),high-12,1.1);
    add(L(.62),low+6,1.3);
    const over=all('.ink-board h2');
    over.forEach((el,j)=>edge(false,[.6,.37,.62][j],el,j===1?1:-1));
    edge(false,.31,$('.ink-summit'),-1,.25);
    edge(false,.55,$('#overview .ink-balance'),2,.23);
    const setupStart=mark($('#setup h2'),0),overEnd=mark($('#overview .ink-balance'),1);
    add(L(.54),overEnd+20,.8);
    add(R(.59),setupStart-21,1);
    edge(true,.45,$('.comp-map'),1);
    edge(true,.62,$('.comp-character'),-1,.16);
    edge(true,.32,$('.comp-character'),5,.71);
    edge(true,.6,$('.comp-fate'),-1,.22);
    edge(true,.42,$('#setup>.panel:last-child h2'));
    setupRows.forEach((row,i)=>add(R(i%2?.45:.55),mark(row),.83,mapCells[i],Math.min(row.offsetHeight*.8,G*.61)));
    edge(true,.58,$('#setup>.panel:last-child h3:last-of-type'));
    const play=all('#rules>.panel');
    edge(true,.52,play[0],-1,.04);
    if(wide){
      const x=play[0].getBoundingClientRect().right,span=W-x;
      const start=Math.max(mark($('.wx-pine'),.83),mark(play[0],.54)),stop=mark(play[2],.42);
      [1,2,3,4,5].forEach((k,i)=>{
        const X=x+span*[.67,.37,.46,.73,.52][i];
        const y=start+(stop-start)*i/4;
        add(X,y,1.7);gates.push({x:X,y,k,size:Math.min(144,span*.32,(stop-start)*.231)});
      });
    }else{
      edge(true,.34,play[0],1,.78);edge(true,.61,play[1],-1,.41);edge(true,.42,play[2],4);
    }
    const rulesEnd=mark(play[2],1),move=mark($('#systems h2'),0);
    add(R(.61),rulesEnd+19,1.15);
    add(L(.53),move-17,1.45);
    guideRows.forEach((row,i)=>{
      if(i%3===2)add(L(i%2?.62:.42),mark(row),1.02,Math.ceil(i/3));
    });
    const combat=all('.ink-wheel h2');
    edge(false,.48,combat[0]);
    edge(false,.64,combat[1]);
    edge(false,.35,rows.at(-1));
    edge(false,.53,$('#design-reflection h2'),5);
    edge(false,.35,$('#design-reflection .ink-balance'),-1,.72);
    const tests=$('.ink-tests');
    if(wide){
      add(W*.27,mark(tests,.33),2);
      add(W*.19,mark(tests,.68),2);
    }
    edge(false,.63,$('#design-reflection>.panel:last-child'),3,.08);
    const end=riverEnd.getBoundingClientRect(),scale=Math.max(end.width/1600,end.height/672);
    add(L(.52),end.top+scrollY-44);
    add(end.left+(end.width-1600*scale)*.65+1092*scale,end.top+scrollY+(end.height-672*scale)*.5+175*scale,.15);
    route=[];
    for(let j=1;j<nodes.length;j++){
      const p=nodes[j-1],q=nodes[j];
      const dx=q.x-p.x,dy=q.y-p.y,cross=Math.abs(dx)>W*.42;
      const n=Math.ceil(Math.hypot(dy,dx)/4);
      const ratio=cross?.6:Math.min(.51,.33+Math.abs(dx/dy)*.14);
      for(let i=0;i<n;i++){
        const u=i/n,f=ease(u),bow=3*u*(1-u);
        const y=p.y+dy*(f+bow*ratio*(1-2*u));
        const x=p.x+dx*f;
        const rise=2*bow*dx/(dy*(3*ratio+2*bow*(1-3*ratio)));
        const nrm=1/Math.sqrt(1+rise*rise);
        const tide=cross?Math.sin(3.14*u)**2*(1.2+.66*Math.sin(12*u)):0;
        const w=Math.min(16,G*.105)*(p.w+(q.w-p.w)*f+tide)*(.97+.07*Math.sin(y*.038)+.05*Math.cos(x*.064));
        route.push({x,y,nx:nrm,ny:-rise*nrm,w,rough:Math.sin(y*3.42)*Math.sin(x*8.8)*.95});
      }
    }
    route.push({...nodes.at(-1),nx:1,ny:0,rough:0});
    progress=undefined;updateGuide();
  }
  // Only rasterize the visible run. Width follows pressure, not arc length,
  // so the cross-page strokes keep their dry edges through a tight bend.
  function drawGuide(){
    const z=scrollY,H=paperH,ctx=brush;
    ctx.setTransform(dpr,0,0,dpr,0,-z*dpr);
    ctx.clearRect(0,z,paperW,H);
    let i=0,j=route.length-1;
    while(i<j&&route[i].y<z-98)i++;
    while(j>i&&route[j].y>z+H+98)j--;
    if(i===j)return;
    const intro=still.matches?1:ease(z/Math.min(215,H*.33));
    if(!intro)return;
    ctx.globalAlpha=intro;
    const cut=route.slice(i,j+1);
    const first=route[0].y,tail=route.at(-1).y;
    const position=Math.max(first,Math.min(progress,tail));
    const c=ctx.createLinearGradient(0,first,0,first+380);
    c.addColorStop(0,'#bbebd400');c.addColorStop(.23,'#55d3c14a');c.addColorStop(1,'#478c883f');
    function line(list,k,go=false){
      for(const p of list){
        const d=k*p.w+p.rough*Math.min(1,gutter/80);
        const x=p.x+p.nx*d,y=p.y+p.ny*d;
        if(go){ctx.moveTo(x,y);go=false}else ctx.lineTo(x,y);
      }
    }
    const rev=cut.slice().reverse();
    function wash(a,b,col){
      ctx.beginPath();line(cut,a,true);line(rev,b);ctx.closePath();
      ctx.fillStyle=col;ctx.fill();
    }
    wash(-1.18,.91,c);wash(-.82,-.3,'#2c7f8036');wash(.44,.67,'#4e9d892e');
    wash(.83,.92,'#28666950');wash(-.83,-.78,'#ffffdfa1');
    // Discontinuous dry highlights on the inside bank, never on the text.
    for(let a=i-i%14;a<j-12;a+=14){
      const run=route.slice(a,a+5+(a%9)),k=.12+.4*Math.sin(a*1.237);
      ctx.beginPath();line(run,k,true);line(run.reverse(),k+.13);
      ctx.fillStyle='#f9ffff9e';ctx.fill();
    }
    ctx.beginPath();line(cut,0,true);
    ctx.lineWidth=gutter<48?1:1.6;ctx.strokeStyle='#35868467';ctx.stroke();
    const trail=cut.filter(p=>p.y<=position);
    const active=trail.at(-1);
    if(active){
      const ink=ctx.createLinearGradient(0,position-580,0,position);
      ink.addColorStop(0,'#c26d3900');ink.addColorStop(.6,'#d77831ab');ink.addColorStop(1,'#b9301c');
      ctx.beginPath();line(trail,0,true);
      ctx.lineWidth=gutter<48?2:3.3;ctx.strokeStyle=ink;ctx.stroke();
    }
    for(const node of gates){
      const {x,y,k,size}=node;
      if(y<z-190||y>z+H+190)continue;
      const reveal=still.matches?1:ease((position-y+H*.37)/(H*.29));
      const beat=still.matches?0:Math.exp(-(((position-y)/Math.max(60,size))**2));
      ctx.save();ctx.translate(x,y+(1-reveal)*size*.13);
      ctx.scale(size/196,size/196);ctx.globalAlpha=.48+.52*reveal;
      ctx.drawImage(tiles,k*240,0,240,216,-120,-128,240,216);
      if(beat>.015){
        ctx.globalAlpha=beat;
        ctx.lineWidth=4;ctx.strokeStyle='#ffdf94';
        ctx.beginPath();ctx.ellipse(0,6,64,17,-.03,0,Math.PI*2);ctx.stroke();
      }
      ctx.restore();
    }
    // Let the last bend evaporate into the mist below the sun.
    if(tail<z+H+175){
      ctx.save();
      const haze=ctx.createLinearGradient(0,tail-160,0,tail-6);
      haze.addColorStop(0,'transparent');haze.addColorStop(1,'#000');
      ctx.globalCompositeOperation='destination-out';ctx.fillStyle=haze;
      ctx.fillRect(0,tail-160,paperW,255);ctx.restore();
    }
    if(active&&!still.matches&&position>first+2&&active.y>=z-40&&active.y<z+H+40){
      const f=ease((position-first)/44),final=ease((position-tail+145)/145);
      const size=Math.min(44,gutter*.6)*(1+.15*Math.sin(final*Math.PI));
      const near=gates.find(q=>Math.abs(position-q.y)<55);
      const lift=near?Math.sin(Math.PI*clamp((near.y-position)/55))*size*.32:0;
      ctx.save();ctx.translate(active.x,active.y);
      ctx.globalAlpha=f*(1-final);
      ctx.fillStyle='#18384452';ctx.beginPath();ctx.ellipse(0,size*.12,size*.53,size*.14,0,0,Math.PI*2);ctx.fill();
      ctx.drawImage(red,-size*.65,-size*.41-lift,size*1.3,size*.71);
      ctx.restore();
    }
    ctx.globalAlpha=1;
  }
  function advance(now){
    handle=0;
    if(!route.length)return;
    const dt=Math.min(52,now-last||16);last=now;
    const remaining=document.documentElement.scrollHeight-scrollY-innerHeight;
    const first=route[0].y,tail=route.at(-1).y;
    const arrival=1-clamp(remaining/(innerHeight*.62));
    const y=scrollY+innerHeight*.54;
    const target=still.matches?tail:Math.max(first,Math.min(tail,y+Math.max(0,tail-y)*arrival));
    if(progress===undefined||Math.abs(target-progress)>innerHeight*.79||Math.abs(target-progress)<.5)progress=target;
    else {
      // Limit lateral speed through each pass. A single wheel detent cannot
      // fling the stone from one margin to the other in a single frame.
      const next=progress+(target-progress)*(1-Math.exp(-dt/105));
      const k=route.findIndex(p=>p.y>=progress);
      const cap=Math.max(1,Math.round(dt*Math.min(1.8,paperW*.0013)/4));
      progress=Math.max(route[Math.max(0,k-cap)].y,Math.min(route[Math.min(route.length-1,k+cap)].y,next));
    }
    drawGuide();
    if(progress!==target)updateGuide();
  }
  function updateGuide(){
    if(!handle)handle=requestAnimationFrame(advance);
  }
  window.addEventListener('scroll',updateGuide,{passive:true});
  window.addEventListener('resize',survey);
  still.addEventListener('change',survey);
  new ResizeObserver(survey).observe(book);
  survey();
})();

window.PocketGames.sushi=options=>{
 const {root,tone,zh}=options,t=(cn,en)=>zh?cn:en;
 const $=s=>root.querySelector(s),ranks=PocketScores(options,'sushi'),R=PocketRules;
 let closed=false,tick,timer,state,actions,canvas,ctx,wood,fish,drag,playing,started,clock,lesson=0,perfect,chain,best;
 const currentHint=()=>lesson===1?(state.rice?t('点右边的寿司，送上回转台。','Tap the sushi on the right to serve it.'):state.fish.some(R.canPlate)?t('点一块切好的鱼片，铺到右边的饭团上。','Tap a cut piece to lay it on the rice.'):t('按住鼠标或手指，沿白线一刀划穿两条鱼。','Drag along the white line, across both fillets.')):lesson===2?t('连做两贯合格寿司。切片和右边的饭团差不多大，就能拿到 20 元。','Make two perfect pieces in a row. Match the rice size to earn $20 each.'):instruction;
 const instruction=t('横着划一刀，点鱼片铺饭，再点寿司上菜。','Slice across the fish, tap a piece to lay it on rice, then tap the rice to serve.');
 function startCard(){
  root.innerHTML=`<div class="sg-lobby"><section>
    <span>${t('六十秒','60 s')}</span>
    <h2>${t('寿司冲冲冲','Sushi Go Go Go')}</h2>
    <p>${instruction}</p>
    <p>${t('先跟师傅练两手，再接晚市的单。限时 60 秒，比谁做得多。数量相同就比工钱。','Serve as many as you can in 60 seconds. Earnings break ties. A good fit earns more.')}</p>
    <button data-train>${t('跟师傅学','Apprenticeship')}　→</button><br>
    <button data-chef>${t('直接开店','60 s rush')}</button><button data-board>${t('排行榜','High scores')}</button>
  </section></div>`;
  $('[data-train]').onclick=()=>begin(1);$('[data-chef]').onclick=()=>begin(0);$('[data-board]').onclick=()=>ranks.board();
 }
 // Everything on the chopping board is drawn at twice its logical size.
 function paper(draw){
  const layer=document.createElement('canvas');layer.width=1160;layer.height=960;
  const c=layer.getContext('2d');c.scale(2,2);draw(c);c.resetTransform();window.PocketPrint?.(c,.7,'sushi');return layer;
 }
 function rect(c,x,y,w,h,r,color){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
 }
 function oval(c,x,y,rx,ry,color,rotation=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fillStyle=color;c.fill();
 }
 let seed=241;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function line(c,path,w,color){
  c.strokeStyle=color;c.lineWidth=w;c.stroke(new Path2D(path));
 }
 function fill(c,d,color,outline,w=1.6){
   const path=new Path2D(d);
   c.fillStyle=color;c.fill(path);
   if(outline){c.lineWidth=w;c.strokeStyle=outline;c.stroke(path)}
 }
 function plate(c,x,y,size){
   c.save();c.translate(x,y);c.scale(size,size);
   oval(c,5,7,84,82,'#7131377a');
   oval(c,2,3,83,83,'#38172b');
   for(const [r,col] of [[82,'#512134'],[79,'#f66a37'],[76,'#a92b36'],[69,'#611936'],[66,'#ffe399'],[64,'#223549']])oval(c,0,0,r,r,col);
   fill(c,'M-56 24Q-18-22 56-25Q72 4 49 36Q-22 48-28 42Z','#2a4957');
   line(c,'M-76-19Q-62-73-6-79M9-78Q54-70 66-41M-75-23L-73-29',2.4,'#fff5bc');
   line(c,'M67 45Q45 72 24 75M-18 73L-33 69M-45 61Q-62 49-69 33',2,'#f99245');
   for(let i=0;i<18;i++){
     const a=.5+i*.035;
     line(c,'M'+72*Math.cos(a)+' '+72*Math.sin(a)+'l7 2',1.4,'#662036');
   }
   c.restore()
 }
 function texture(){
  wood=paper(c=>{
    c.lineCap=c.lineJoin='round';
    const g=c.createLinearGradient(35,0,390,457);
    g.addColorStop(0,'#ffd58d');g.addColorStop(.52,'#e5a36a');g.addColorStop(1,'#b76351');
    rect(c,0,0,580,480,14,g);
    const brush=window.AtelierAir.brush;
    // The timber is lit by the same low harbor sun as the restaurant.
    for(let i=0;i<88;i++){
      brush(c,i%3?'#65273b11':'#ffd47a25',rand()*680-168,rand()*480,80+rand()*240,1+rand()*8,-.018)
    }
    for(let i=0;i<410;i++){
      const x=rand()*680-150,y=rand()*480,len=10+rand()*210;
      line(c,`M${x} ${y} q${len/3} ${rand()*2-1.3} ${len} -2`,rand()*1.7,rand()<.6?'#77343a26':'#fff4b82d');
    }
    for(let y=33;y<480;y+=70){
      line(c,'M0 '+y+'l582 -7',1.45,'#89353e4e');
      line(c,'M4 '+(y+2)+'l230 -3m81 -1l257 -3',1.9,'#ffcb806e')
    }
    for(let i=0;i<55;i++){
      const x=rand()*280+110,y=rand()*350+65;
      line(c,`M${x} ${y}l${rand()*104-50} ${rand()*50}`,.8,'#91504040');
    }
    fill(c,'M0 0H98L266 480H0Z M332 0H372L556 480H503Z M507 0H580V201Z','#5e244532');
    line(c,'M19 4L536 3M4 17V310 M4 361L5 457',3,'#ffdf9f');
    line(c,'M17 475L567 476 577 463 577 41',4,'#753043a6');
    // A carved grip, shoyu and petals of pickled ginger.
    rect(c,28,167,19,147,11,'#ffc77f');rect(c,28,162,19,147,11,'#603044');
    rect(c,30,165,15,139,9,'#381a30');
    plate(c,62,395,.49);oval(c,62,395,30,30,'#401b28');
    fill(c,'M32 392Q34 371 51 366Q48 381 62 389L41 398Z','#803039');
    line(c,'M37 383Q41 371 53 370M56 369L60 366',2,'#ffd685');
    for(let i=0;i<5;i++){
      c.save();c.translate(454+i*14,88+Math.sin(i*2)*11);c.rotate(-.25+i*.66);
      fill(c,'M-20-8Q-3-24 16-14Q29-4 20 1L26 4Q6 9 4 21L-15 16Q-6 6-20-8Z',i%2?'#f18a62':'#ed7959','#993741');
      fill(c,'M-19-8Q5-24 17-12L-5-7 -10 10Z','#ffb074');
      line(c,'M-14-8Q-9-1-10 8M-8-11L3-14',2,'#ffe0a2');c.restore()
    }
    plate(c,489,237,1);
    oval(c,491,242,58,34,'#16152db3');
    fill(c,'M437 238Q433 213 452 206Q462 201 489 203L508 201Q540 201 542 229L541 243Q540 258 524 261L477 264Q435 264 437 238Z','#d28061','#45172f',2.2);
    rect(c,437,202,102,57,25,'#ffcf93');
    for(let i=0;i<164;i++){
      const a=rand()*Math.PI*2,r=Math.sqrt(rand());
      oval(c,488+51*r*Math.sin(a),229+27*r*Math.cos(a),4+rand()*2,2.9,['#fff5cd','#ffebbf','#f7ba86','#fff7df'][i%4],rand()*3);
    }
    line(c,'M443 216L452 208M479 207L486 204M445 244L451 246M467 251L472 252M524 249L531 245',1.9,'#c9755a');
    for(let i=0;i<4;i++){
      c.save();c.translate(463+i*10,415);c.rotate(i*.51-.8);
      fill(c,'M0 0Q-20 -10-18-35L-13-31 -11-54 -7-50 1-79 9-50 14-57 13-30 18-37Q22-14 0 0Z',i%2?'#20655e':'#1d4c51','#432335',1.8);
      fill(c,'M-3-5L-15-31 -12-26 -10-50 -6-44 1-70 1-29Z','#589b65');
      line(c,'M0 0Q-2 -47 0 -71M-2-18L-11-32M-1-29L11-45',1.45,'#f4ca67');c.restore();
    }
  });
  fish=paper(c=>{
    for(const x of [128,263]){
      c.save();c.translate(x,0);
      const g=c.createLinearGradient(-5,0,111,6);
      ['#b12833','#f25230','#ff9741','#e64b2b','#ad2038'].forEach((v,i)=>g.addColorStop(i/4,v));
      rect(c,-3,40,114,400,0,g);
      for(let i=0;i<13;i++){
        const y=34+i*33+rand()*5;
        c.save();c.translate(0,y);
        const v=25+rand()*12;
        fill(c,'M-3 4 Q34 '+v+' 61 30Q82 31 110 4L110 14Q88 29 63 34L54 36Q32 33-2 15Z','#ffda8b');
        fill(c,'M0 5Q29 22 50 27L15 16 19 22 0 11Z M66 30Q94 17 110 6Q89 28 66 31Z','#fff5b1');
        fill(c,'M-1 15Q37 32 53 35L12 27 16 31 1 25Z M66 35Q98 20 110 14L110 24 105 21Z','#9221356b');
        line(c,'M7 25L28 34M50 39L60 39M75 36Q87 31 98 26',1.4,'#ffad64');c.restore();
      }
      for(let i=0;i<280;i++){
        const u=rand()*104,y=60+rand()*360;
        line(c,`M${u} ${y}l${rand()*10} ${rand()*4*(u<60?1:-1)}`,rand()*1.75,i%2?'#fff7b342':'#8c16323d');
      }
      fill(c,'M4 61L15 60 8 175 7 128 5 269Z M8 287L12 337 6 391Z M14 62H92L37 66Z','#ffed9ba8');
      for(let i=0;i<16;i++)line(c,`M101 ${80+i*21}l6 -12`,1.55,'#82223d99');
      c.restore()
    }
  });
 }
 function shape(p){const path=new Path2D();for(const q of p)path.lineTo(...q);path.closePath();return path}
 function slice(poly,held=false){
  const c=ctx,path=shape(poly);
  c.save();
  if(held){
    const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
    c.translate(489,223);c.rotate(-.08);c.scale(Math.min(1,130/w),Math.min(1,98/h));c.translate(-Math.min(...xs)-w/2,-Math.min(...ys)-h/2);
  }
  c.save();c.translate(1,7);c.fillStyle='#622036';c.fill(path);c.restore();
  c.save();c.clip(path);c.drawImage(fish,0,0,580,480);c.lineWidth=5.6;c.strokeStyle='#511433';c.stroke(path);
  c.lineWidth=1.8;c.strokeStyle='#ffb455';c.stroke(path);c.restore();
  c.restore();
 }
 function draw(){
  const c=ctx;c.clearRect(0,0,580,480);c.drawImage(wood,0,0,580,480);
  // Paint from the back of the board so every cut edge stays visible.
  const depth=p=>p.reduce((sum,v)=>sum+v[1],0)/p.length;
  for(const poly of [...state.fish].sort((a,b)=>depth(b)-depth(a)))slice(poly);
  if(state.rice)slice(state.rice,true);
  if(lesson&&!state.rice){
    const cut=state.fish.find(R.canPlate);
    c.save();
    if(!cut){
      const big=state.fish.find(p=>R.area(p)>14200);
      if(big){
        const y=Math.min(...big.map(p=>p[1]))+72;
        const d='M88 '+y+'h320l-15 -10m15 10l-15 10';
        line(c,d,6,'#6b253676');c.setLineDash([12,6]);line(c,d,3,'#fffbe8');
      }
    }else if(lesson===1){c.lineWidth=4;c.strokeStyle='#fff7c2';c.stroke(shape(cut))}
    c.restore();
  }
  if(drag){
    const d='M'+drag.start.join(' ')+'L'+drag.end.join(' ');
    line(c,d,4,'#a82128');line(c,d,1.7,'#fff2b9');
    oval(c,...drag.end,4,4,'#fff6d2');
  }
 }
 function hint(msg){
   clearTimeout(timer);$('.sg-hint').textContent=msg;
   timer=setTimeout(()=>{if(playing)$('.sg-hint').textContent=currentHint()},1600);
 }
 function act(type,...args){
  const now=Math.floor(performance.now()-started);
  if(!playing||(!lesson&&now>=60000))return false;
  const event=[now,type,...args];
  if(!R.move(state,event))return false;
  if(!lesson)actions.push(event);
  tone({pick:523,cut:236,serve:880,stock:180}[type],type==='serve'?.37:.12,.072);
  if(type==='serve'){
    if(state.paid===20){chain++;perfect++;best=Math.max(best,chain)}else chain=0;
    $('.sg-count').textContent=lesson===2?chain+'/2':state.score;
    if(!lesson)goal();
    $('.sg-money').textContent='$'+state.bonus;
    const item=document.createElement('div');item.className='sg-order';item.innerHTML='<i></i><b>+$'+state.paid+'</b>';
    const belt=$('.sg-rail'),gap=Math.min(innerHeight*.16,innerWidth*.26);
    let x=innerWidth*.65-gap;
    for(const other of Array.from(belt.querySelectorAll('.sg-order')).reverse()){
      const r=other.getBoundingClientRect(),center=r.left+r.width/2;
      const newX=Math.min(x,center);
      if(newX<0)other.remove();
      else other.style.marginLeft=((parseFloat(other.style.marginLeft)||0)+newX-center)+'px';
      x=newX-gap;
    }
    belt.append(item);item.onanimationend=()=>item.remove();
    if(belt.childElementCount>9)belt.querySelector('.sg-order')?.remove();
    hint(state.paid===20?(chain>1?t('连着 '+chain+' 贯，刀工漂亮！',chain+' perfect in a row!'):t('大小正好，师傅点了点头。','Perfect fit!')):t('下刀再匀一点。对照右边饭团的大小试试。','Match the rice on the right for a perfect slice.'));
    if(lesson===1||lesson===2&&chain>=2){playing=false;clearTimeout(timer);timer=setTimeout(interlude,500)}
  }
  $('.sg-rice').textContent=state.rice?t('出餐 ↑','Serve ↑'):t('醋饭','Rice');
  $('.sg-rice').classList.toggle('ready',!!state.rice);
  if(lesson&&type!=='serve'){clearTimeout(timer);$('.sg-hint').textContent=currentHint()}
  draw();return true;
 }
 function pos(e){
  const rect=canvas.getBoundingClientRect();
  return [Math.round((e.clientX-rect.left)*580/rect.width),Math.round((e.clientY-rect.top)*480/rect.height)].map(n=>Math.min(580,Math.max(0,n)));
 }
 function gestures(){
  canvas.onpointerdown=e=>{
    if(!playing||drag||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    const start=pos(e);
    drag={start,end:start,id:e.pointerId};draw();
  };
  canvas.onpointermove=e=>{if(drag?.id===e.pointerId){drag.end=pos(e);draw()}};
  canvas.onpointercancel=()=>{drag=null;draw()};
  canvas.onpointerup=e=>{
    if(!playing||drag?.id!==e.pointerId)return;
    const [x,y]=drag.start,[u,v]=pos(e);
    drag=null;draw();
    const onRice=(x,y)=>Math.hypot(x-489,y-237)<90;
    if(onRice(x,y)){
      if(!act('serve'))hint(t('先点一片切好的鱼肉。','Tap a cut slice first.'));
      return;
    }
    if(Math.hypot(u-x,v-y)>12&&(!onRice(u,v)||!state.fish.some(p=>R.canPlate(p)&&ctx.isPointInPath(shape(p),x*2,y*2)))){
      if(!act('cut',x,y,u,v))hint(t('从鱼肉一侧划到另一侧。','Swipe all the way through the fish.'));
      return;
    }
    const i=state.fish.findIndex(p=>ctx.isPointInPath(shape(p),x*2,y*2));
    if(i===-1)return;
    if(state.rice)return hint(t('饭上已有鱼片，点它出餐。','Tap the sushi to serve it first.'));
    if(!act('pick',i))hint(R.area(state.fish[i])>14200?t('这一片太大，再切一刀。','Too big. Slice again.'):t('太小了，换一片。','Too small. Try another slice.'));
    else hint(t('点右侧寿司，或把它拖到上方传送带。','Tap the sushi or slide it onto the belt above.'));
  };
 }
 function goal(){
   const count=state.score;
   $('.sg-goal').textContent=count<6?t('第一桌还差 '+(6-count)+' 贯','First table · '+(6-count)+' to go'):count<12?t('第二桌还差 '+(12-count)+' 贯','Second table · '+(12-count)+' to go'):t('满席！完美 '+perfect+' 贯','Full house · '+perfect+' perfect');
 }
 function interlude(){
   if(closed)return;
   const first=lesson===1;
   root.innerHTML=`<div class="sg-lobby"><section>
   <span>${first?'刀工':'晚市'}</span><h2>${first?t('手要稳','A steady hand'):t('客人来了','Dinner rush')}</h2>
   <p>${first?t('「刀要走直，鱼片才盖得住饭。看，两条鱼可以一刀切。」','“Keep the cut straight. One stroke can slice both fillets.”'):t('「先给靠窗那桌上六贯，再给门口那桌上六贯。做得完的话，就接散客。」','“Six for the window table and six by the door. Then keep serving walk-ins.”')}</p>
   <p>${first?t('照着饭团的大小切。连续两贯拿到满额工钱，就能出师。','Match the rice size. Get two $20 servings in a row.'):t('这一轮才开始计时。60 秒内做出的每一贯都算成绩。','The clock starts next. Every piece served in 60 seconds counts.')}</p>
   <button data-go>${first?t('练刀工','Try it'):t('开店','Open shop')}　→</button></section></div>`;
   $('[data-go]').onclick=()=>begin(first?2:0);
 }
 async function begin(stage=0){
  lesson=stage;perfect=chain=best=0;
  clearTimeout(timer);clearInterval(tick);
  root.querySelectorAll('button').forEach(b=>b.disabled=true);
  if($('[data-chef]'))$('[data-chef]').disabled=true;
  if(!lesson)await ranks.start();if(closed)return;
  root.innerHTML=`<div class="sg-kitchen"><header><b class="sg-clock">1:00</b><span><b class="sg-count">0</b> ${t('贯','pcs')}</span><b class="sg-money">$0</b></header>
  <div class="sg-rail"><div class="sg-goal"></div></div>
  <div class="sg-counter"><canvas width="1160" height="960" aria-label="${instruction}"></canvas><button class="sg-rice"></button><button class="sg-new">${t('换鱼','Refill')}</button><div class="sg-grain"></div></div>
  <div class="sg-hint" role="status">${instruction}</div></div>`;
  state=R.kitchen();actions=[];drag=null;canvas=$('canvas');ctx=canvas.getContext('2d');ctx.scale(2,2);
  if(!wood)texture();draw();gestures();
  $('.sg-new').onclick=()=>act('stock');
  $('.sg-rice').textContent=t('醋饭','Rice');$('.sg-rice').onclick=()=>{if(!act('serve'))hint(t('点一片鱼肉放到饭上。','Tap a slice to add fish.'))};
  playing=true;started=performance.now();clock=$('.sg-clock');tone(659,.3,.045);
  if(lesson){
   clock.textContent=lesson===1?t('入门','Basics'):t('刀工','Practice');
   if(lesson===2)$('.sg-count').textContent='0/2';
   $('.sg-hint').textContent=currentHint();
   $('.sg-goal').innerHTML='<button data-skip>'+t('跳过练习，直接开店','Skip to service')+' →</button>';
   $('[data-skip]').onclick=()=>begin(0);
  }else{goal();tick=setInterval(update,70)}
 
 }
 function update(){
  const s=Math.max(0,Math.ceil((60000+started-performance.now())/1000));
  clock.textContent=s===60?'1:00':'0:'+String(s).padStart(2,'0');clock.classList.toggle('last',s<=10);
  if(s>0)return;
  playing=false;clearInterval(tick);clearTimeout(timer);
  tone(440,.8,.05);
  const level=state.score>=12?2:state.score>=6?1:0;
  const title=t(['留盏灯，再练一刀','窗边的常客','今夜满座'],['One more cut','A new regular','Full house'])[level];
  const note=t(['师傅把最后一块鱼留给了你。明天，试试一刀切过两条鱼。','靠窗那桌吃完了。临走时，他们把明晚的位子也订好了。','最后一班船靠了岸。师傅摘下围裙，把明晚的吧台交给了你。'],['The chef leaves you one last fillet. Tomorrow, try slicing both at once.','The window table books again for tomorrow.','The last ferry docks. Tomorrow night, the counter is yours.'])[level];
  root.innerHTML=`<div class="sg-lobby sg-close"><section><span>打烊</span><h2>${title}</h2><p>${note}</p><p>${t('今晚送出 '+state.score+' 贯，完美 '+perfect+' 贯。','Served '+state.score+' pieces, '+perfect+' perfect.')}</p><button data-settle>${t('结工钱，查看排行','Results & scores')}　→</button></section></div>`;
  $('[data-settle]').onclick=()=>ranks.board({result:state,summary:t('工钱 $'+state.bonus+' · 最长连中 '+best+' 贯','Earnings $'+state.bonus+' · Best streak '+best),actions,restart:()=>begin(0)});
 }
 startCard();
 return ()=>{closed=true;playing=false;clearInterval(tick);clearTimeout(timer);ranks.close()};
};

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
  const c=layer.getContext('2d');c.scale(2,2);draw(c);return layer;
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
 function texture(){
  wood=paper(c=>{
    const g=c.createLinearGradient(0,0,260,500);
    g.addColorStop(0,'#f9cb8c');g.addColorStop(.56,'#eeb377');g.addColorStop(1,'#c78356');
    rect(c,0,0,580,480,14,g);
    for(let i=0;i<840;i++){
      const x=rand()*680-150,y=rand()*480,len=10+rand()*210;
      line(c,`M${x} ${y} q${len/3} ${rand()*2-1.3} ${len} 0`,rand()*2,rand()<.6?'#99493122':'#fff4b82b');
    }
    for(let y=33;y<480;y+=70)line(c,'M0 '+y+'h580',1.25,'#a8624138');
    for(let i=0;i<55;i++){
      const x=rand()*280+110,y=rand()*350+65;
      line(c,`M${x} ${y}l${rand()*104-50} ${rand()*50}`,.8,'#91504040');
    }
    // Finger grip and a ceramic sauce dish at the left.
    rect(c,28,167,19,147,11,'#ac6747');rect(c,28,162,19,147,11,'#623032');
    rect(c,30,165,15,139,9,'#3a2027');
    for(const [r,col] of [[40,'#914b3966'],[38,'#563235'],[36,'#fff4dc'],[32,'#31516b'],[30,'#fff6e1'],[25,'#df9755'],[23,'#4c2126']])oval(c,65,395,r,r,col);
    oval(c,54,380,9,2,'#ffa668',-.5);
    for(let i=0;i<7;i++)oval(c,488+rand()*55,76+rand()*25,16,10,rand()>.5?'#e07c69':'#f5a689',rand()*3);
    for(let i=0;i<4;i++)line(c,'M480 '+(72+i*7)+'q31 8 61 0',2.5,'#ffce9f');
    oval(c,491,246,82,81,'#71383366');
    for(const [r,col] of [[82,'#422f38'],[79,'#fff1d3'],[75,'#345777'],[70,'#fff2d6'],[68,'#305572'],[64,'#f3e1c6']])oval(c,489,237,r,r,col);
    for(let i=0;i<32;i++)oval(c,489+73*Math.sin(i*.19635),237+73*Math.cos(i*.19635),1,2,'#f7e4ae',-i*.19635);
    oval(c,489,244,55,33,'#9d6957aa');
    rect(c,438,205,102,60,24,'#c9957e');rect(c,437,202,102,57,25,'#fff2d4');
    for(let i=0;i<165;i++){
      const a=rand()*Math.PI*2,r=Math.sqrt(rand());
      oval(c,489+51*r*Math.sin(a),231+29*r*Math.cos(a),5,2.9,['#fffcdb','#f6e6c5','#ecd1ae','#fff7df'][i%4],rand()*3);
    }
    for(let i=0;i<4;i++){
      c.save();c.translate(465+i*10,415);c.rotate(i*.43-.8);
      c.fillStyle=['#33554b','#578557','#327456','#48774a'][i];
      c.fill(new Path2D('M0 0Q-35-29 0-78Q29-37 0 0'));
      line(c,'M0 0Q-2 -47 0 -71',1.3,'#b7b853');c.restore();
    }
  });
  fish=paper(c=>{
    for(const x of [128,263]){
      const g=c.createLinearGradient(x,0,x+108,15);
      ['#e65b3b','#ff9771','#ff7145','#d24f3f'].forEach((v,i)=>g.addColorStop(i/3,v));
      rect(c,x-2,40,112,400,0,g);
      for(let i=0;i<15;i++){
        const y=35+i*29+rand()*3;
        const p=`M${x-1} ${y}q28 24 60 30q27 -3 50 -15`;
        line(c,p,6+rand()*2,'#ffe4c5');line(c,p,2,'#fff2d866');
        line(c,`M${x+4} ${y+12}q35 23 55 22`,1.3,'#fabe99');
      }
      line(c,`M${x+8} 60v360`,3,'#ffd09d');
      for(let i=0;i<640;i++)oval(c,x+rand()*108,60+rand()*360,2,.6,i%2?'#fff7e233':'#a9312c24',.5);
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
  c.save();c.translate(1,6);c.fillStyle='#843a2b';c.fill(path);c.restore();
  c.save();c.clip(path);c.drawImage(fish,0,0,580,480);c.lineWidth=5;c.strokeStyle='#913f32';c.stroke(path);
  c.lineWidth=2;c.strokeStyle='#ffd2ac';c.stroke(path);c.restore();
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

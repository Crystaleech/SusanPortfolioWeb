// Two short, self-contained interpretations of the original play loops.
window.mountSideQuest=function(view,zh,game){
  const id=game.id, L=(en,cn)=>zh?cn:en;
  const $=s=>view.querySelector(s);
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  view.innerHTML=`<div class="sq sq-${id}" lang="${zh?'zh':'en'}"><canvas width="1600" height="900" aria-hidden="true"></canvas><section></section></div>`;
  const host=$('.sq'),stage=$('.sq section'),ctx=$('.sq canvas').getContext('2d');
  let seed=137, controller, frame;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function layer(depth,draw){
    if(id==='milk'&&depth===.71 || id==='sushi'&&depth===.78)return;
    ctx.save();ctx.beginPath();draw(ctx);ctx.restore();
  }
  window.PocketScenes[id]({layer,rand,live:(x,y,w,h,draw)=>layer(0,c=>draw(c,0))});
  function stop(){controller?.abort(); cancelAnimationFrame(frame)}
  function start(){
    stop();controller=new AbortController();
    stage.replaceChildren();
    ({milk,sushi})[id]();
  }
  function listen(el,type,fn){el.addEventListener(type,fn,{signal:controller.signal})}
  function finish(title,score){
    stop();
    stage.insertAdjacentHTML('beforeend',`<div class="sq-end" role="status"><b>${title}</b>${score}<button>↻　${L('Play again','再来一次')}</button></div>`);
    const replay=$('.sq-end button');
    replay.onclick=start;replay.focus({preventScroll:true});
  }
  function loop(fn){
    let last=performance.now();
    function tick(now){
      const dt=Math.min(.045,(now-last)/1000);last=now;
      if(!document.hidden)fn(dt);
      if(!controller.signal.aborted)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  function hint(text){return `<div class="sq-hint" aria-live="polite">${text}</div>`}

  // The first two moves rehearse the controls. The actual match starts
  // with empty bottles so time spent reading never helps the opponent.
  function milk(){
    const portrait=stage.clientWidth<stage.clientHeight*.9;
    const W=portrait?328:660,H=portrait?406:360;
    const player=(x,col,name)=>({x,y:H*.61,col,name,vx:0,vy:0,milk:0,stun:0,grace:0});
    const me=player(W*.19,'#ff704b',L('You','你')),bot=player(W*.81,'#5b5dbf',L('Rival','对手'));
    const cow={x:W*.5,y:H*.21},target={...me},keys=new Set();
    let time=0,shot=0,held=false,practice=0,guide=0,wind=0,jetTime=0,opShot=4.8,roam=0,phase=0,warning=0;
    const touch=matchMedia('(any-pointer:coarse)').matches;
    const speak=(zhText,enText)=>{
      const line=L(enText,zhText);
      if($('.sq-hint').textContent!==line)$('.sq-hint').textContent=line
    };
    const music=(hz,dt=.15,volume=.024)=>{if(typeof note==='function')note(hz,dt,volume)};
    function carton(p){
      return `<g fill="${p.col}" stroke="#263453" stroke-width="2.4" stroke-linejoin="round">
        <ellipse cy="22" cx="4" rx="22" ry="6" fill="#276588" stroke="none" opacity=".35"/>
        <path d="M-18-12L-10-23H12L19-13V17L9 22H-18Z" fill="#fffbea"/>
        <path d="M-18-12L-11-21H11L19-13L9-10Z M-18 7L9 10L19 5V17L9 22H-18Z M-11-26H11V-21H-11Z"/>
        <path d="M10-10V19M-10-4V0M2-4V0M-7 3Q-4 6-1 3" fill="none" stroke-linecap="round"/>
        <path d="M10-10L19-13V17L10 21Z" fill="#273548" opacity=".27" stroke="none"/>
      </g>`;
    }
    const meter=p=>`<div style="--p:${p.col}">${p.name}<i><b></b></i><span>0%</span></div>`;
    stage.innerHTML=`<div class="sq-milkbar"><b class="sq-phase"></b><div class="sq-meter">${meter(me)}${meter(bot)}</div><strong class="sq-clock">0:45</strong></div>
      <svg class="sq-rink" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Milk race','追牛夺奶')}" style="aspect-ratio:${W}/${H}">
        <defs><pattern id="sqTile" width="44" height="44" patternUnits="userSpaceOnUse"><path fill="#93e1e4" d="M0 0H44V44H0Z"/><path stroke="#d4fcf8" fill="none" d="M0 44V0H44"/></pattern></defs>
        <rect x="2" y="2" width="${W-4}" height="${H-4}" rx="48" fill="url(#sqTile)" stroke="#fdf4d5" stroke-width="5"/>
        <path fill="white" opacity=".25" d="M90 3h85L70 ${H-4}H42Q3 ${H-7} 5 ${H-60}Z M213 3h12L110 ${H-4}H96Z"/>
        <circle cx="${W/2}" cy="${H/2}" r="76" fill="none" stroke="#fff8" stroke-width="4"/>
        <path id="sqReturn" fill="none" stroke="#7466cf" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 10"/>
        <g id="sqCow" stroke="#263453" stroke-width="2.4" stroke-linejoin="round" fill="#fff9e6">
          <circle id="sqZone" r="65" stroke-dasharray="5 6" fill="#fff5" stroke="#fff"/>
          <ellipse cy="18" rx="33" ry="11" fill="#266080" opacity=".31" stroke="none"/>
          <path fill="#263453" d="M-26-14Q-59-20-44-5Q-31 2-24-3 M25-14Q58-20 44-5Q31 2 24-3"/>
          <path fill="#ffbd45" d="M-14-20Q-26-35-23-41Q-43-20-24-10 M14-20Q26-35 23-41Q43-20 24-10"/>
          <path d="M-28-7Q-27-28-4-25Q32-27 28 2L24 14L-23 16Z"/>
          <path fill="#263453" d="M1-23Q27-24 26-4Q19 12 6 2Q-2-3 7-13Z"/>
          <path fill="#ffa58d" d="M-24 21Q-33 3-4 4Q30 1 26 18Q24 30-2 28Q-22 29-24 21Z"/>
          <path stroke-width="4" stroke-linecap="round" d="M-12-6v4M-10 14v2M11 14v2"/><path stroke="white" stroke-width="4" stroke-linecap="round" d="M14-6v4"/>
        </g><path id="sqJet" fill="none" stroke="white" stroke-width="9" stroke-linecap="round" stroke-dasharray="12 15"/>
        <g id="sqBot">${carton(bot)}<text y="-29" text-anchor="middle" fill="#975611" font-size="20">✦✦</text></g>
        <g id="sqMe"><text text-anchor="middle" y="-43" fill="#8c4e28" font-size="20">✦✦</text>${carton(me)}<path d="M-7-40L7-40L0-32Z" fill="${me.col}"/></g>
      </svg>
      <div class="sq-milkhelp">${hint('')}<button class="sq-spray"></button></div>`;
    const rink=$('.sq-rink'),jet=$('#sqJet'),mc=$('#sqMe'),bc=$('#sqBot'),cc=$('#sqCow');
    const hud=[...stage.querySelectorAll('.sq-meter div')],shoot=$('.sq-spray');
    const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const cooldown=2.35;
    function stun(p){
      if(p.stun>0||p.grace>0)return;
      p.stun=1;p.grace=1.55;p.vx*=.4;p.vy*=.4;music(p===me?183:472)
    }
    function fire(){
      if(!guide||shot>0||me.stun>0)return;
      if(guide===1){
        guide=2;bot.milk=me.milk=0;time=0;wind=0
      }
      stun(bot);shot=cooldown;jetTime=.27
    }
    function aim(e){
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(rink.getScreenCTM().inverse());
      if(e.type==='pointerdown'){
        if(guide&&dist(bot,p)<32&&dist(bot,cow)>42){fire();return}
        held=e.pointerId;rink.setPointerCapture(e.pointerId)
      }
      if(held===e.pointerId){target.x=p.x;target.y=p.y}
    }
    listen(rink,'pointerdown',aim);listen(rink,'pointermove',aim);
    listen(rink,'lostpointercapture',e=>{if(held===e.pointerId)held=false});
    listen(shoot,'click',()=>{shoot.blur();fire()});
    const control={KeyA:0,ArrowLeft:0,KeyD:1,ArrowRight:1,KeyW:2,ArrowUp:2,KeyS:3,ArrowDown:3};
    listen(window,'keydown',e=>{
      if(!(e.code in control)&&e.code!=='Space')return;
      if(e.target.tagName==='BUTTON'&&e.code==='Space'&&e.target.matches(':focus-visible'))return;
      e.preventDefault();if(e.code==='Space'){if(!e.repeat)fire()}else keys.add(control[e.code])
    });
    listen(window,'keyup',e=>{
      if(e.code in control){
        keys.delete(control[e.code]);target.x=me.x;target.y=me.y
      }
    });
    listen(window,'blur',()=>{keys.clear();held=false;target.x=me.x;target.y=me.y});
    function advance(p,q,pace,dt,el,i){
      const d=Math.max(dist(q,p),37);
      p.stun=Math.max(0,p.stun-dt);p.grace=Math.max(0,p.grace-dt);
      for(const a of ['x','y']){
        const v='v'+a;
        p[v]+=((q[a]-p[a])*(p.stun?0:pace)/d-p[v])*5.6*dt;
        p[a]=clamp(p[a]+p[v]*dt,23,(a==='x'?W:H)-23);
      }
      const inside=dist(p,cow)<65&&p.stun<=0;
      if(inside&&guide===2)p.milk=Math.min(100,p.milk+dt*(phase===2?9:7.5));
      if(i===0&&guide===0&&inside){
        practice+=dt;p.milk=Math.min(5,practice*12);
        if(practice>=.42){guide=1;music(650)}
      }
      el.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${p.vx*.05+(inside?Math.sin(time*18)*6:0)})`);
      hud[i].querySelector('b').style.width=p.milk+'%';
      hud[i].querySelector('span').textContent=Math.floor(p.milk)+'%';
    }
    function settle(){
      stop();
      const winner=me.milk===bot.milk?null:me.milk>bot.milk?me:bot;
      const cap=winner===me?L('Full cream champion','抢奶冠军'):winner===bot?L('Rival takes the cup','这杯归对手了'):L('A tie!','平分秋色');
      const line=Math.floor(me.milk)+'%　 / 　'+Math.floor(bot.milk)+'%';
      music(winner===me?880:329,.4);
      stage.insertAdjacentHTML('beforeend',`<div class="sq-end sq-splash" role="status">
        <svg viewBox="-95 -92 190 145" aria-hidden="true"><g class="sq-pour">
        <path d="M-88 26Q-53 39-64-15Q-31 28-28-2Q-9-38 6-12Q36 35 66-39Q51 28 89 9Q78 53 1 44Q-82 49-88 26Z" fill="#fffbe6"/>
        <circle fill="#fffbe6" cx="-72" cy="-31" r="6"/><circle fill="#fffbe6" cx="76" cy="-52" r="5"/></g>
        <g class="sq-winner" transform="scale(1.25)">${carton(winner||me)}<path d="M-14-34L-21-52L-9-45L0-61L9-45L20-52L14-34Z" stroke="#263453" stroke-width="2" fill="#ffd04d"/></g></svg>
        <b>${cap}</b>${line}<button>↻　${L('Rematch','再比一场')}</button></div>`);
      const again=$('.sq-end button');
      again.onclick=start;
      again.focus({preventScroll:true})
    }
    function paintHint(){
      $('.sq-phase').textContent=[L('Practice','练习'),L('Practice','练习'),[L('Pasture','追牛'),L('Stampede','冲撞'),L('Final rush','冲刺')][phase]][guide];
      const left=Math.max(0,Math.ceil(45-time));
      $('.sq-clock').textContent='0:'+String(left).padStart(2,'0');
      const available=guide&&shot<=0&&!me.stun;
      shoot.disabled=!available;
      shoot.textContent=shot>0?L('Reload ','装填 ')+shot.toFixed(1)+' s':L('Spray','喷射')+(touch?'':L(' · Space',' · 空格'));
      if(guide===0)speak(touch?'按住场地滑进白圈，试着接一点牛奶。':'拖动或用方向键滑进白圈，试着接一点牛奶。',touch?'Drag into the cow’s white ring to collect milk.':'Drag or use the arrows to glide into the white ring.');
      else if(guide===1)speak('点「喷射」击晕对手，开始比赛。先集满 100% 就赢。','Tap Spray to stun your rival and start the race. First to 100% wins.');
      else if(me.stun)speak('被击晕了！一秒后恢复。','Stunned! You’ll recover in one second.');
      else if(warning>0)speak('红圈里会被撞开，先靠边！','Red ring! Get clear of the charge.');
      else if(opShot<.78&&bot.stun<=0)speak('对手瞄准了你，抢先喷射！','Your rival is aiming. Spray first!');
      else if(phase===2)speak('最后冲刺，圈内集奶加快！','Final rush! Collect faster inside the ring.');
      else speak('留在圈里集奶，先到 100% 获胜。到时比奶量。','Stay in the ring. First to 100% or fullest at the bell wins.')
    }
    loop(dt=>{
      if(controller.signal.aborted)return;
      if(guide===2){
        time+=dt;shot=Math.max(0,shot-dt);jetTime-=dt;
        phase=time>22||Math.max(me.milk,bot.milk)>=70?2:time>8?1:0;
        roam+=dt*(1+phase*.13);wind+=dt;
        cow.x=W*(.5+.30*Math.sin(roam*.77));cow.y=H*(.5-.29*Math.cos(roam*1.15));
        if(phase>0&&wind>6.8){wind=0;warning=.92}
        if(warning>0){
          warning-=dt;
          if(warning<=0)for(const p of [me,bot]){
            const distance=Math.max(1,dist(p,cow));
            if(distance<=65){p.vx=(p.x-cow.x)*780/distance;p.vy=(p.y-cow.y)*780/distance;music(178)}
          }
        }
        opShot-=dt;
        if(opShot<=0){
          if(!bot.stun){
            stun(me);$('#sqReturn').setAttribute('d',`M${bot.x} ${bot.y}L${me.x} ${me.y}`)
          }
          opShot=5
        }
        if(opShot<4.8)$('#sqReturn').setAttribute('d','');
      }
      if(keys.size){
        target.x=me.x+85*(keys.has(1)-keys.has(0));
        target.y=me.y+85*(keys.has(3)-keys.has(2));
      }
      cc.setAttribute('transform',`translate(${cow.x} ${cow.y}) rotate(${Math.sin(time*6)*6})`);
      $('#sqZone').setAttribute('fill',warning>0?'#fb4834aa':'#ffffff66');
      advance(me,target,300,dt,mc,0);advance(bot,cow,guide===2?(portrait?120:168):0,dt,bc,1);
      bc.lastElementChild.style.opacity=bot.stun>0?'1':'0';
      mc.firstElementChild.style.opacity=me.stun>0?'1':'0';
      jet.setAttribute('d',jetTime>0?`M${me.x} ${me.y}L${bot.x} ${bot.y}`:'');
      paintHint();
      if(Math.max(me.milk,bot.milk)>=100||time>=45)settle()
    })
  }

  function sushi(){
    const fish=`<path fill="#fd815a" stroke="#943f39" stroke-width="3" d="M-89-31Q-49-48 73-38Q99-35 95 24Q93 44 30 40L-90 27Q-105 22-89-31Z"/>
      <path fill="none" stroke="#ffcf95" stroke-width="6" d="M-80-33Q-61-8-74 28M-44-39Q-20-3-38 32M-8-40Q18-8 2 37M28-39Q56-8 41 40M62-38Q94-6 80 34"/>
      <path fill="#dc493d" d="M-92 3Q-37 27 94 12L92 29Q66 51-88 25Z" opacity=".5"/>`;
    const rice=`<path fill="#fffaf0" stroke="#886556" stroke-width="3" d="M-65 10Q-76 0-63-12Q-62-29-44-27Q-36-39-21-32Q-9-40 4-31Q20-39 27-30Q42-37 48-25Q70-23 65-4Q76 18 52 23Q13 39-54 24Z"/>
      <path stroke="#dcc6a3" stroke-width="5" stroke-linecap="round" d="M-41-8l4-6M-25 12l6 1M-8-13l8 2M12 7l3 6M30-7l6-6M49 6l-6 6"/>`;
    let count=0,money=0,time=35,step=0,from,held=false,started=false,bonus=0;
    const guides=[40,-12,-65],tray=[442,269],bowl=[143,278];
    stage.innerHTML=`<div class="sq-wages"><span></span><b></b><i></i></div>
      <svg class="sq-cedar" viewBox="0 0 600 370">
        <path d="M28 6L562 3Q594 2 595 30L597 339Q596 363 568 365L28 364Q5 360 5 334L4 28Q6 7 28 6Z" fill="#efc490" stroke="#956443" stroke-width="6"/>
        ${Array.from({length:27},(_,i)=>`<path d="M${rand()*128} ${i*13+15}q240 ${rand()*16-8} ${365+rand()*95} -3" fill="none" stroke="#a760322e" stroke-width="${1+rand()*2}"/>`).join('')}
        <path d="M26 187L574 182" stroke="#935832" stroke-width="2" opacity=".4"/>
        <g transform="translate(442 269)"><ellipse cy="8" rx="117" ry="76" fill="#79391d88"/><ellipse rx="116" ry="75" fill="#fff5df" stroke="#244469" stroke-width="6"/><ellipse rx="102" ry="62" stroke="#37577b" stroke-width="2" fill="#d7e6e2"/></g>
        <defs><clipPath id="sqCuts"><rect id="sqLeft" x="-100" y="-50" height="100" width="205"/></clipPath></defs>
        <g id="sqServed"></g>
        <g id="sqFillet" transform="translate(300 90) scale(1.93 1.65)"><g clip-path="url(#sqCuts)">${fish}</g>
          <path stroke="#662f39" stroke-dasharray="6 4" stroke-width="3" id="sqLine"/>
          <path stroke="#fff6df" stroke-width="2.5" id="sqMark"/>
        </g>
        <g id="sqRice">${rice}</g>
        <g id="sqPiece">${fish}</g>
      </svg>${hint('')}`;
    const board=$('.sq-cedar'),piece=$('#sqPiece'),ball=$('#sqRice'),fillet=$('#sqFillet'),mark=$('#sqMark');
    const pos=(o,x,y,s=1)=>o.setAttribute('transform',`translate(${x} ${y}) scale(${s})`);
    const guide=()=>300+1.93*guides[count];
    function show(){
      $('.sq-wages span').textContent='¥ '+money;
      $('.sq-wages b').textContent=count+' / 3';
      $('.sq-hint').textContent=(bonus?'+'+bonus+'　':'')+[
        L('Slice down the dotted line','沿虚线纵向切鱼'),
        L('Drag the cut to the rice','把鱼片拖到饭团上'),
        L('Drag the sushi to the plate','把寿司拖到盘子里')
      ][step];
      $('#sqLine').setAttribute('d',`M${guides[count]} -48v94`);
      $('#sqLeft').setAttribute('width',100+([102,...guides][count+(step?1:0)]));
      $('#sqServed').innerHTML=Array.from({length:count},(_,i)=>`<g transform="translate(${388+i*54} 274)rotate(-64)scale(.51)"><g transform="translate(-20 14)">${rice}</g>${fish}</g>`).join('');
      fillet.style.opacity=step?'.65':'1';piece.style.opacity=step?'1':'0';
      pos(ball,...bowl,1.35);if(step===1)pos(piece,guide()+48,90,.82);else pos(piece,bowl[0],bowl[1]-22);
    }
    const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse());
    function near(p,a,r){return Math.hypot(p.x-a[0],p.y-a[1])<r}
    listen(board,'pointerdown',e=>{
      if(held!==false)return;
      const p=point(e);
      if(!step&&(p.y>178||p.x<83||p.x>517)||step===1&&!near(p,[guide()+48,90],108)||step===2&&!near(p,bowl,113))return;
      board.setPointerCapture(e.pointerId);held=e.pointerId;from=p;started=true;
    });
    listen(board,'pointermove',e=>{
      if(held!==e.pointerId)return;
      const p=point(e);
      if(step===0)mark.setAttribute('d',`M${(from.x-300)/1.93} ${(from.y-90)/1.65}L${(p.x-300)/1.93} ${(p.y-90)/1.65}`);
      else{pos(piece,p.x,p.y-(step===2?22:0));if(step===2)pos(ball,p.x,p.y,1.35)}
    });
    listen(board,'pointerup',e=>{
      if(held!==e.pointerId)return;
      held=false;
      const p=point(e);
      mark.setAttribute('d','');
      if(step===0){
        if(Math.abs(p.y-from.y)<55||Math.min(p.y,from.y)>100||Math.max(p.y,from.y)<80)return;
        const error=Math.abs(from.x-guide())+Math.abs(p.x-guide());
        bonus=error<30?15:error<70?10:error<115?5:0;
      }else if(!near(p,step===1?bowl:tray,118)){show();return}
      else bonus=5;
      money+=bonus;
      if(++step===3){
        if(++count===3){
          pos(ball,476,293,.67);pos(piece,496,275,.48);
          $('.sq-wages span').textContent='¥ '+money;$('.sq-wages b').textContent='3 / 3';
          finish(L('Three served!','三份上齐！'),money+' / 75 ¥');return
        }
        step=0;
      }
      show();
    });
    listen(board,'pointercancel',()=>{held=false;mark.setAttribute('d','');show()});
    show();const clock=$('.sq-wages i');
    loop(dt=>{
      if(started)time-=dt;
      clock.textContent=Math.ceil(time)+'s';
      if(time<=0)finish(L('Shift over','打烊了'),money+' / 75 ¥');
    });
  }
  start();return ()=>{stop();host.remove()};
};

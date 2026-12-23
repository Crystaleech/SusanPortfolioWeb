(() => {
  const {shell,machine,display}=window.pocketArt;
  const readout = '<div class="crt">'+display()+'<div class="insert"><i></i> INSERT CART</div><div class="loader"><strong>LOADING</strong><span><i></i></span></div></div>';
  const hooks={
    zhuguang:["Slip past the guards and return to the gallery before the projection fades.","趁替身投影还在，避开巡逻的保安，回到展厅的灯光下。"],
    wonder:["Investigate a folk tale with cards and dice. Even your notes can be wrong.","用卡牌和骰子调查民间怪谈，辨出笔记里的误判。"],
    court:["Expose a rival’s secrets before your own reach the throne.","趁自己的秘密还没传到君王耳中，先揭开政敌的把柄。"],
    moderator:["Decide which posts get seen while keeping your community safe.","限时审核帖子，在社区满意度和信息安全之间取舍。"],
    magnets:["Two magnets who dream of a hug must push each other across the valley.","两块想要拥抱的磁铁，只能靠推开彼此越过峡谷。"],
    vere:["The interface is falling apart. Use the pieces as platforms.","界面坠入游戏世界，踩着碎片为维尔找出路。"],
    milk:["Race to collect milk on a slippery field while fending off your rivals.","在湿滑的场地里追着奶牛抢奶，还得提防对手开枪。"],
    sushi:["Serve as many orders as you can without sacrificing the quality of each cut.","限时切鱼做寿司，出餐要快，每一刀也得准。"],
    five:["The Five Elements shape how you travel and fight. Choose your route before you strike.","根据五行生克安排路线，给决战留足行动点。"],
    bitter:["Take orders by phone and hunt monsters for ingredients. Do you deliver the medicine or keep it to survive?","接电话辨症，打怪取材制药。这份药交给病人，还是留给自己？"],
    evacuation:["Escape a locked lab. Your salvage can buy passage or keep you alive.","拆设备，做工具，逃出研究所。用来保命的零件，也是换船票的钱。"]
  };
  // Center X, Y and physical size in landscape / portrait, then resting angle.
  const layout=[
    // The four lead slots read left to right above the console on both layouts.
    [22.2,22.2,15,13,21,22,-11],
    [47.8,13.6,13.2,38,18.2,22,-7],
    [72.3,22.1,13.7,62.6,18.8,22,10],
    [89.3,22,13.6,87,21.4,22,-7],
    [10.2,46,13.4,13.1,40,21,8],
    [26.1,50.1,12.2,86.9,40,21,-9],
    [74,47.9,12.4,13,59,21,8],
    [90.1,49.6,12.8,87,59,21,-11],
    [10,73,12.6,13,79,21,-9],
    [25.6,77.9,13.3,50,81,22,7],
    [80.4,76.2,13.1,87,79,21,6]
  ];
  const drawings=`<svg class="desk-ink" viewBox="0 0 1600 920" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#fcf5dd" stroke-linecap="round">
    <path d="M566 232 Q532 161 600 158 C642 156 624 207 604 174 Q592 153 654 122" stroke-width="2.8" stroke-dasharray="10 12"/>
    <path d="M637 122L659 118 646 139 M976 166 Q1030 219 938 253 L951 234 M936 254L965 256" stroke-width="4"/>
    <path d="M316 563l-10 12m25 -3l-7 34m-27 -23l-8 3 M1302 339l34 -15m-23 28l25 -1m-37 -28l15 -17" stroke-width="4.4"/>
    <path d="M443 837 Q388 897 364 863 Q348 839 377 840 Q400 839 436 850" stroke-width="2.6"/>
    <path d="M124 171q18 -67 69 -38q29 14 1 29q-14 7 -9 -13q9 -25 34 -18" stroke-width="2.4" stroke-dasharray="16 9"/>
    <g stroke-width="3"><path d="M1470 745l11 -21 13 19 23 1 -17 17 6 24 -22 -13 -21 12 7 -22 -18 -14 27 -3 M1481 724l-21 58"/>
    <path d="M478 317Q491 354 507 359Q484 361 477 388Q474 363 444 357Q470 354 478 333L476 343 M1410 562L1418 580L1434 587L1417 591L1411 611L1404 592L1381 586L1402 581Z"/></g>
    <path d="M82 270L97 280 119 277 109 294 113 312 94 304 74 310 82 289 72 275Z M1073 770L1081 789L1100 794L1080 799L1072 817L1067 800L1050 794L1068 788Z" fill="#ffdb87" stroke-width="1"/>
    <path d="M272 389l-23 -2 M266 371l-15 -11 M1204 483l9 2 M146 274l7 -11 M520 668l22 7 M533 685l-5 13" stroke-width="4"/>
  </svg>`;
  window.mountPocket=(root,games,zh,open,play,arm)=>{
    const t=(en,cn)=>zh?cn:en, local=pair=>pair[+zh];
    const items=games.map((game,i)=>{
      const [x,y,w,a,b,c,r]=layout[i];
      return `<button type="button" class="cart" style="--x:${x}%;--y:${y}%;--w:${w}%;--mx:${a}%;--my:${b}%;--mw:${c}%;--r:${r}deg" data-cart="${i}" data-game="${game.id}" aria-label="${local(game.name)}">
      <div class="case-solid">${shell(game,i,local(game.name))}</div></button>`;
    }).join('');
    root.innerHTML=`<div class="mat">
      ${drawings}
      <div class="pocket">
        ${machine()}
        ${readout}
        <div class="socket"></div>
        <button class="hw left" aria-label="${t('Previous project','上一个项目')}" data-hw="prev"></button>
        <button class="hw right" aria-label="${t('Next project','下一个项目')}" data-hw="next"></button>
        <button class="hw a" aria-label="${t('Insert cartridge','插入卡带')}" data-hw="go"></button>
        <button class="hw b" aria-label="${t('Cancel','取消')}" data-hw="cancel"></button>
        <button class="hw select" aria-label="${t('Select','选择')}" data-hw="next"></button>
        <button class="hw start" aria-label="${t('Start','开始')}" data-hw="go"></button>
      </div>
      ${items}
    </div>
    <div class="deck-message"><span>✦</span>${t('Drag a cartridge into the console','拖动卡带插入游戏机')}<span>✦</span></div>
    <div class="cart-info" id="cart-info" role="tooltip" hidden></div>
    <div class="start-iris" aria-hidden="true"></div>`;
    const $=s=>root.querySelector(s), box=$('.pocket'), slot=$('.socket'), popup=$('.cart-info');
    const cards=[...root.querySelectorAll('.cart')];
    const events=new AbortController();
    const on=(el,key,fn)=>el.addEventListener(key,fn,{signal:events.signal});
    const still=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
    let selected=-1, held, busy=false, effect, ghost, job=0;
    function unpick(){
      // A hidden hover must not become the starting point for the next key or button.
      selected=-1;
      popup.hidden=true;
      cards.forEach(c=>{c.classList.remove('picked');c.removeAttribute('aria-describedby')});
    }
    function position(card){
      const rect=card.getBoundingClientRect(), p=popup.getBoundingClientRect();
      const x=Math.max(10,Math.min(innerWidth-p.width-10,rect.x+rect.width/2-p.width/2));
      const below=rect.y-p.height<89;
      const y=below?rect.bottom+14:rect.top-p.height-16;
      popup.style.left=x+'px';popup.style.top=Math.min(innerHeight-p.height-8,y)+'px';
      popup.classList.toggle('below',below);
      popup.style.setProperty('--pin',(rect.x+rect.width/2-x)+'px');
    }
    function pick(i,tip=true){
      if(held||busy)return;
      unpick();
      selected=(i+games.length)%games.length;
      const card=cards[selected],p=games[selected];
      card.classList.add('picked');
      if(tip){
        card.setAttribute('aria-describedby','cart-info');
        popup.innerHTML='<div><em>'+String(selected+1).padStart(2,'0')+'</em><b>'+local(p.name)+'</b></div><span>'+local(p.genre)+'</span>'+(p.role?'<small>'+local(p.role)+'</small>':'')+
          (hooks[p.id]?'<p>'+local(hooks[p.id])+'</p>':'');
        popup.hidden=false;position(card);
      }
    }
    function reset(){
      ++job;
      effect?.cancel();effect=null;
      held=null;busy=false;
      ghost?.remove();ghost=null;
      unpick();selected=-1;
      cards.forEach(c=>c.classList.remove('lifted'));
      root.classList.remove('over-slot','carrying','booting','reading','power-up');
    }
    function lift(i){
      const c=cards[i],b=c.getBoundingClientRect();
      ghost=document.createElement('div');ghost.className='held-cart';
      ghost.setAttribute('aria-hidden','true');ghost.innerHTML=c.innerHTML;
      ghost.style.width=b.width+'px';
      ghost.style.transform='translate3d('+b.x+'px,'+b.y+'px,0)';
      ghost.style.setProperty('--r',getComputedStyle(c).getPropertyValue('--r'));
      root.append(ghost);
      c.classList.add('lifted');unpick();
    }
    async function insert(i){
      if(busy)return;
      // The actual trusted gesture happens before the insert animation awaits.
      arm?.(i);
      const id=++job;
      busy=true;held=null;
      if(!ghost)lift(i);
      root.classList.remove('carrying');
      root.classList.add('over-slot','booting');
      const s=slot.getBoundingClientRect(), r=ghost.getBoundingClientRect();
      const x=s.x+s.width*.5-r.width*.5, scale=s.width*.8/r.width;
      const rest=s.y+s.height*.62-r.height;
      const start=ghost.style.transform;
      const target='translate3d('+x+'px,'+rest+'px,0) rotate(-3deg) scale('+scale+')';
      const end='translate3d('+x+'px,'+(rest+r.height*scale*.86)+'px,0) rotate(-3deg) scale('+scale+')';
      ghost.classList.add('align');
      const instant=still();
      const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      effect=ghost.animate([
        {transform:start,clipPath:'inset(-15% -15% -30%)'},
        {transform:target,clipPath:'inset(-15% -15% -30%)',offset:.55},
        {transform:target,clipPath:'inset(-15% -15% 0)',offset:.66},
        {transform:end,clipPath:'inset(-15% -15% 86%)'}],
        {duration:instant?1:735,easing:'cubic-bezier(.31,.5,.52,1)',fill:'forwards'});
      try{await effect.finished}catch{return}
      if(job!==id)return;
      root.classList.add('reading');
      play(i);
      await sleep(instant?35:870);
      if(job!==id)return;
      root.classList.add('power-up');
      await sleep(instant?1:260);
      if(job===id)open(i);
    }
    function inRange(e){
      const r=box.getBoundingClientRect(),s=slot.getBoundingClientRect();
      return e.clientX>r.left-r.width*.09&&e.clientX<r.right+r.width*.09&&e.clientY>s.top-r.height*.10&&e.clientY<r.bottom;
    }
    function move(e){
      if(!held||held.pointer!==e.pointerId)return;
      if(!ghost){
        if(Math.hypot(e.clientX-held.x,e.clientY-held.y)<5)return;
        lift(held.i);
        root.classList.add('carrying');
      }
      const x=e.clientX-held.dx,y=e.clientY-held.dy;
      ghost.style.transform='translate3d('+x+'px,'+y+'px,0)';
      root.classList.toggle('over-slot',inRange(e));
    }
    function release(e){
      if(!held||e.pointerId!==held.pointer)return;
      const i=held.i;held=null;
      if(!ghost||inRange(e))insert(i);
      else{
        const b=cards[i].getBoundingClientRect(),from=ghost.style.transform;
        const loose=ghost;ghost=null;
        root.classList.remove('carrying','over-slot');
        cards[i].classList.remove('lifted');
        const c=cards[i].querySelector('.case-solid');
        const drop=loose.getBoundingClientRect();
        loose.remove();
        if(!still())c.animate([{translate:(drop.x-b.x)+'px '+(drop.y-b.y)+'px'},{translate:'0 0'}],{duration:345,easing:'cubic-bezier(.18,.74,.2,1.16)'});
      }
    }
    cards.forEach((card,i)=>{
      on(card,'pointerenter',e=>{if(e.pointerType==='mouse')pick(i)});
      on(card,'pointerleave',()=>{if(!held&&!busy&&selected===i&&!card.matches(':focus-visible'))unpick()});
      on(card,'focus',()=>{if(card.matches(':focus-visible')&&!card.classList.contains('picked'))pick(i)});
      on(card,'blur',()=>{if(!held&&!busy&&selected===i)unpick()});
      on(card,'pointerdown',e=>{
        if(busy||held||e.button!==0||!e.isPrimary)return;
        e.preventDefault();card.setPointerCapture(e.pointerId);
        const r=card.getBoundingClientRect();
        held={i,pointer:e.pointerId,x:e.clientX,y:e.clientY,dx:e.clientX-r.x,dy:e.clientY-r.y};
        popup.hidden=true;
      });
      on(card,'pointermove',move);on(card,'pointerup',release);
      on(card,'pointercancel',()=>{if(held)reset()});
      on(card,'lostpointercapture',()=>{if(held)reset()});
      on(card,'click',e=>{if(!e.detail&&!busy)insert(i)});
    });
    const step=d=>pick(selected<0?d>0?0:games.length-1:selected+d);
    on(box,'click',e=>{
      const action=e.target.closest('[data-hw]')?.dataset.hw;
      if(action==='cancel'){reset();return}
      if(busy||held)return;
      if(action==='prev'||action==='next')step(action==='prev'?-1:1);
      else if(action==='go'||e.target.closest('.crt,.socket'))insert(Math.max(0,selected));
    });
    on(window,'resize',()=>{if(!popup.hidden)position(cards[selected]);if(held)reset()});
    on(window,'blur',()=>{if(held)reset()});
    on(document,'keydown',e=>{
      if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return;
      if(e.key==='Escape'){reset();return}
      if(busy||held)return;
      if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
        e.preventDefault();step(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
        cards[selected].focus({preventScroll:true});
      }else if(e.key==='Enter'&&!e.target.closest('button,a')){
        e.preventDefault();insert(Math.max(0,selected));
      }
    });
    return ()=>{events.abort();reset();root.replaceChildren()};
  };
})();

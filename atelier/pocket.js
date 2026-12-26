(() => {
  const {shell,machine,display}=window.pocketArt;
  const readout = '<div class="crt">'+display()+'<div class="insert"><i></i> INSERT CART</div><div class="loader"><strong>LOADING</strong><span><i></i></span></div></div>';
  const hooks={
    zhuguang:["Slip past the guards and return to the gallery before the projection fades.","趁替身投影还在，避开巡逻的保安，回到展厅的灯光下。"],
    wonder:["Investigate a folk tale with cards and dice. Even your notes can be wrong.","用卡牌和骰子调查民间怪谈，辨出笔记里的误判。"],
    court:["Expose a rival’s secrets before your own reach the throne.","趁自己的秘密还没传到君王耳中，先揭开政敌的把柄。"],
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
    // Read across each row. Keep the insertion path clear above the screen.
    [10.2,24.6,13.8, 17.5,20.2,26.4,-10],
    [26.9,18.1,13.6, 50,17.5,27,6],
    [73.3,21.7,13.6, 82.5,20.2,26.3,-7],
    [90,24.8,13.2, 13.3,40.2,21.6,9],
    [18.2,49,14.7, 86.7,40.1,21.6,7],
    [81.6,50.1,14.4, 13.3,60.1,21.6,-8],
    [9.6,73.4,13.1, 86.7,60,21.6,-7],
    [25.6,77.4,13.2, 17.5,79.9,26.1,8],
    [74.1,77,13.4, 50,82.1,27,-9],
    [90,74.1,13.1, 82.5,79.7,26.4,7]
  ];
  const drawings=`<svg class="desk-ink" viewBox="0 0 1600 920" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#fcf5dd" stroke-linecap="round">
    <path d="M566 146C649 218 759 158 734 106C717 72 674 110 719 138S866 91 824 196" stroke-width="3.6" stroke-dasharray="10 13"/>
    <path d="M808 182L820 208L847 191" stroke-width="5"/>
    <g stroke-width="4">
      <path d="M433 541l19 4m-22 11l18 12m-37 6l6 16 M1145 351l31 -16m-27 33l25 -3m-40 -30l11 -19"/>
      <path d="M486 354Q490 385 513 390Q485 395 483 423Q479 395 452 391Q477 385 483 362L481 369 M985 108L993 128L1011 134L992 142L986 166L978 142L954 135L976 128Z"/>
      <path d="M101 456l10 -22 14 20 24 1 -18 17 6 24 -21 -13 -22 13 8 -24 -18 -15 25 -2 M111 434l-17 57"/>
      <path d="M1471 554l-12 15m30 -11l6 27m8 -37l13 6 M272 333l8 13m8 -30l21 15"/>
    </g>
    <path d="M583 66L598 76 619 72 610 90 615 111 596 103 578 111 584 88 572 73Z M1125 551L1134 569L1154 575L1132 581L1124 599L1120 581L1100 575L1118 569Z" fill="#ffdb87" stroke-width="1"/>
    <path d="M446 840 Q395 907 369 869 Q351 842 379 844 Q407 846 436 859 M1184 855q22 20 48 -1q18 -15 0 -23q-21 -5 -10 18q11 22 47 13" stroke-width="2.8"/>
  </svg>
  <svg class="pocket-ink" viewBox="0 0 390 690" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#fcf5dd" stroke-linecap="round">
    <g class="guide">
    <path d="M122 203C162 219 195 194 175 187C152 180 165 215 206 194Q242 181 224 225" stroke-dasharray="5 6" stroke-width="1.8"/>
    <path d="M216 217L222 231L234 224" stroke-width="2"/>
    </g>
    <path d="M99 465L104 476L114 479L103 483L99 495L94 483L82 479L94 476Z M292 476L301 471M296 483L307 484" stroke-width="2"/>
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

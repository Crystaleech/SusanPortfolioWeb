(() => {
  const icon=id=>'<svg class="ic" aria-hidden="true"><use href="#'+id+'"/></svg>';
  // Lay down the same ink washes as the title. Leave the water empty:
  // the original printed cards occupy the place of the bridal procession.
  function night(canvas){
    const scene=window.PocketScenes?.wonder;
    if(!scene)return;
    let seed=[...'wonder'].reduce((n,s)=>(Math.imul(31,n)+s.charCodeAt(0))>>>0,113);
    const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const sheet=document.createElement('canvas');
    sheet.width=canvas.width=1600;sheet.height=canvas.height=900;
    const p=sheet.getContext('2d'),c=canvas.getContext('2d');
    let depth;
    scene({
      rand,
      layer(d,paint){
        depth=d;
        if(d===.48)return;
        p.clearRect(0,0,1600,900);p.save();paint(p);p.restore();
        window.PocketPrint?.(p,d,'wonder');
        c.drawImage(sheet,0,0);
      },
      live(x,y,w,h,paint){
        if(depth===.48)return;
        p.save();p.beginPath();p.rect(x,y,w,h);p.clip();paint(p,3,1);p.restore();
      }
    });
    sheet.width=sheet.height=1;
  }
  window.mountWonder=(root,zh)=>{
    const t=(en,cn)=>zh?cn:en;
    const cards=[
      t('Musician with a lute','怀抱琵琶的乐师'),
      t('Figure in white','白衣人'),
      t('Swordsman in a broad hat','戴斗笠的剑客')
    ];
    root.innerHTML=`<div class="journal moonfolio">
      <div class="card-shore" aria-hidden="true"><canvas></canvas><i></i></div>
      <div class="folio">
      <section class="paper"><div class="paper-in">
        <div class="paper-head"><span>${t('Paper prototype & design notes','纸面原型与玩法设计')}</span><i aria-hidden="true">卷壹</i></div>
        <div class="written"><article>
          <h1>${t('Wonder Tales','鬼神奇谭')}</h1>
          <p>${t('You arrive in China in the late eighteenth century to investigate a local legend. As an outsider, you have to ask about customs that everyone around you takes for granted.','十八世纪末，你从海外来到中国，追查一桩民间怪谈。要弄清发生了什么，你得先向当地人请教，读懂他们习以为常的风俗。')}</p>
          <p>${t('Equip yourself and your companion with cards, choose a skill and roll to investigate. Your journal preserves clues and mistakes alike. At the end of each chapter, decide which entries to trust and piece together what happened. Your conclusions shape the ending.','为自己和同伴搭配卡牌，选择技能，掷骰调查。笔记里既有线索，也有误判。章末，你要从中挑出可信的记录，还原事情的经过。不同的推论会把故事引向不同的结局。')}</p>
        </article></div>
        <a class="case-link" href="../wonder-tales.html?lang=${t('en','zh')}">${t('Full case study','完整设计记录')} ${icon('arrow')}</a>
      </div></section>
      <section class="table-art" aria-label="${t('Original card gallery','原作卡面')}">
        <div class="deck"><div class="water-mark" aria-hidden="true"></div>
          ${cards.map((name,i)=>`<button type="button" class="folio-card" data-card="${i}" aria-label="${name}"><img draggable="false" alt="" src="art/ink${i+1}.webp"></button>`).join('')}
        </div>
        <div class="art-pager"><button type="button" data-turn="-1" aria-label="${t('Previous card','上一张')}">${icon('arrow')}</button><span aria-live="polite"></span><button type="button" data-turn="1" aria-label="${t('Next card','下一张')}">${icon('arrow')}</button></div>
      </section></div></div>`;
    const canvas=root.querySelector('.card-shore canvas');
    night(canvas);
    const art=root.querySelector('.deck'),reflection=art.querySelector('.water-mark');
    const deck=root.querySelectorAll('[data-card]');
    const counter=root.querySelector('.art-pager span');
    let card=0;
    function turn(n){
      card=(n+deck.length)%deck.length;
      deck.forEach((el,i)=>{
        el.dataset.order=(i+deck.length-card)%deck.length;
        el.setAttribute('aria-pressed',card===i);
      });
      reflection.style.backgroundImage='url("'+deck[card].querySelector('img').src+'")';
      if(!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        reflection.getAnimations().forEach(a=>a.cancel());
        reflection.animate([{opacity:0,translate:'0 -7px'},{opacity:.26,offset:.58},{opacity:.14,translate:'0 0'}],{duration:900});
      }
      counter.textContent=t('Card art','原作卡面')+'  ·  0'+(card+1)+' / 0'+deck.length;
    }
    function act(event){
      const el=event.target.closest('[data-card],[data-turn]');
      if(!el)return;
      const {turn:step,card:index}=el.dataset;
      if(step!==undefined)turn(card+Number(step));
      else turn(Number(index)===card?card+1:Number(index));
    }
    turn(0);
    const events=new AbortController(),on={signal:events.signal};
    let start,swiped=false;
    art.addEventListener('pointerdown',e=>{
      swiped=false;
      if(e.isPrimary)start=e.clientX;
    },on);
    art.addEventListener('pointerup',e=>{
      const dx=e.clientX-start;
      start=undefined;
      if(Math.abs(dx)>38){swiped=true;turn(card+(dx<0?1:-1))}
    },on);
    root.addEventListener('click',e=>{
      if(swiped&&e.detail&&art.contains(e.target)){swiped=false;return}
      act(e);
    },on);
    document.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();turn(card+(e.key==='ArrowLeft'?-1:1));
      }
    },on);
    return ()=>{events.abort();canvas.width=canvas.height=1};
  };
})();

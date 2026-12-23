// Text sources and paragraph references are listed in reels/README.md.
// The film and book share a session so the viewer can return to a paused shot.
(()=>{
'use strict';
const asset=key=>key.startsWith('../')?key:'reels/'+(key.includes('.')?key:'evacuation-extra-'+key+'.webp');
function lab(t,summary){
  const image=(file,cn,en)=>[file,t(cn,en)];
  return [
    {
      title:'Evacuation',hero:'overview',
      label:t('第一人称生存恐怖','First-person survival horror'),
      paragraphs:[
        [t('逃出研究所','Escape the lab'),summary],
        [t('哪些东西值得带走？','What’s worth carrying out?'),t('我设计了研究所两层的路线、拆解与合成系统，以及两阶段追逐。玩家要靠零件做工具才能脱身，又得带走值钱的东西，才能买到离开地球的船票。背得越多，逃得越慢。','I designed the routes through both floors, the salvage and crafting system, and the two-stage pursuit around one dilemma. You need parts to make tools to escape, but you also need valuables to pay for passage off Earth. The more you carry, the slower you run.')]
      ]
    },
    {
      title:t('熟悉的路还安全吗？','Is the way back still safe?'),nav:t('关卡设计','Level design'),
      text:t('我让玩家先在一楼熟悉出口和楼梯的位置，到了二楼再自己选路。回程时，设施受损，水位上涨。玩家还记得出口在哪儿，却得重新判断哪条路能安全地走过去。','I laid out the ground floor so players could learn where the exit and stairs were before choosing a route upstairs. On the way back, damage and rising water change which paths are safe. Players still know where the exit is. How do they get there now?'),
      art:[image('primitive-floor-1-cutaway','一楼的撤离路线','Ground-floor escape route'),image('primitive-floor-2-cutaway','二楼相互连通的研究室','Interconnected labs upstairs')]
    },
    {
      title:t('一个零件，两种用途','One part, two uses'),nav:t('拆解与合成','Salvage and crafting'),
      text:t('试玩时，玩家花了很多时间找指定的零件，找到了却没什么可选的。我把组装从固定工作台移到背包里，又让每个房间都有能拆的设备。这样一来，玩家刚拿到零件就要做决定。现在用掉，还是带出去？','In playtests, players spent a long time searching for specific parts and had little choice in how to use them. I moved assembly from the fixed workbench to the backpack and made equipment in every room salvageable. Now every find prompts a decision. Use it here or take it out?'),
      art:[image('evacuation-gdd-3.jpg','早期的固定工作台','Early fixed workbench'),image('evacuation-radio.jpg','在背包里组装无线电','Assembling the radio in the backpack')]
    },
    {
      title:t('声音在两段追逐中有什么用？','Using sound to clear a path'),nav:t('追逐设计','Pursuit'),
      text:t('去程遇到的怪物会循声搜寻，玩家可以制造声响把它引开。回程时，追来的是虫群。我想让玩家用上刚学会的办法，只是这次要在不同方向制造声响，让虫群暂时散开，趁机穿过去。','On the way in, players can make a noise to lure the creature away. On the way back, a swarm gives chase. I wanted players to build on what they’d learned. This time, sounds from different directions split the swarm just long enough to slip through.'),
      art:[image('lighting-containment','收容区','Containment'),image('painted-wet-floor','回程','The return route')]
    },
    {
      title:t('如果能早点试玩完整流程','Testing the full escape sooner'),nav:t('试玩复盘','Playtest reflection'),label:t('试玩复盘','Playtest reflection'),
      paragraphs:[
        [t('第一次试玩暴露的问题','What the first playtest revealed'),t('第一次试玩时，玩家还没弄懂怎么用背包、怎么合成工具，就已经遇到了危险。我把起点改成一间能安全练习组装的房间。想走出房间，得先用上自己做的工具。','In the first playtest, players ran into danger while still figuring out the inventory and crafting controls. I turned the starting room into a safe place to practice assembly. To leave, players have to use a tool they made themselves.')],
        [t('如果重来','What I would change'),t('我花了太多时间打磨氛围，留给开场复测的时间很少。如果重来一次，我会在灰盒阶段就让玩家从头到尾跑一遍，看看他们能不能自己选工具、找准时机、改换路线。','I spent so long refining the atmosphere that I had little time to retest the opening. Next time I’d have players try the entire escape while the level was still a greybox and watch how they chose tools, spotted openings and changed routes.')]
      ],art:[image('evacuation-exit.jpg','撤离结算','End-of-run results')]
    }
  ];
}
function remedy(t,summary){
  return [
    {
      title:t('苦药','Bitter Remedy'),hero:'bitter-extra-storm-booth.webp',
      label:t('第一人称 · 回合制地牢探索','First-person turn-based dungeon crawler'),
      paragraphs:[
        [t('接单与制药','Taking orders and making medicine'),summary],
        [t('这份药给谁？','Who gets the medicine?'),t('把药交给病人，完成订单就能进入下一层。留给自己服用，能帮你对付更强的怪物，但你还得给病人再配一份。','Deliver the medicine to complete the order and reach the next floor. Taking it yourself can help you fight stronger monsters, but you’ll have to make another dose for the patient before you can move on.')]
      ]
    },
    {
      title:t('为什么要接这通电话？','Why answer the phone?'),nav:t('叙事设计','Narrative'),label:t('设计心路历程 · 叙事','Design journey · Narrative'),
      paragraphs:[
        [t('药剂师忘了什么？','What has the pharmacist forgotten?'),t('一次配药失误夺走了一个孩子的生命。药剂师忘了这件事，却总觉得自己欠了谁。困在由旧居和药房拼成的地牢里，他仍像往常上班时那样，接起电话，替人配药。','A dispensing error cost a child their life. The pharmacist has forgotten the accident, but he still feels he owes someone something. Trapped in a dungeon pieced together from his old home and pharmacy, he falls back on his familiar routine of answering calls and filling orders.')],
        [t('为什么交了药才能前进？','Why does a delivery open the way?'),t('我想让玩家在一次次交药的过程中，体会药剂师想要弥补过错的心情。每帮到一个人，他就离出口更近一步。可是那份宽慰很快就消退了，下一通电话又响了。','I wanted players to feel the pharmacist’s need to make amends each time they delivered medicine. Every person he helps brings him closer to the exit. The relief soon fades. Then the phone rings again.')]
      ],art:[['bitter-hall.jpg',t('地牢里的电话亭','The phone booth in the dungeon')]]
    },
    {
      title:t('玩家为什么要听完这通电话？','A reason to keep listening'),nav:t('试玩与修改','Playtesting and revisions'),label:t('设计心路历程 · 叙事与界面','Design journey · Writing and UI'),
      paragraphs:[
        [t('试玩发现','Playtest findings'),t('玩家喜欢听来电者讲述症状，可订单上已经写明了药名。哪怕一句也没听，他们照样能交对药。','Players enjoyed the calls, but the order already named the medicine. They could skip the entire conversation and still deliver the right one.')],
        [t('我的改动','What I changed'),t('我让来电者和药品说明用不同的说法描述同一种症状，又在 Unity 里重做了订单界面，方便玩家回看线索，自己判断该配什么药。在背包里，我把药能缓解的症状和玩家自己服用后的效果分开写。','I described the same symptoms differently in the calls and the medicine descriptions. I rebuilt the order screen in Unity so players could review clues and choose the medicine themselves. In the inventory, I separated the symptoms each medicine treats from the effects of taking it yourself.')]
      ],art:[['bitter-extra-new-booth.webp',t('接听来电','Taking a call')]]
    },
    {
      title:t('熟悉的房间，陌生的危险','When familiar rooms turn hostile'),nav:t('环境叙事','Environmental storytelling'),label:t('设计心路历程 · 环境','Design journey · Environment'),
      text:t('团队决定把重心放在探索和逃生上。我开始想，如果不用旁白，光靠房间的变化能讲多少故事？起初，药剂师还能把眼前的一切当成普通的工作日。等怪物出现，他压下去的恐惧和愧疚也有了形状，熟悉的空间开始扭曲。','When our team focused on exploration and escape, I asked how much of the story the changing rooms could tell without a narrator. At first, the pharmacist can explain everything away as part of an ordinary workday. Then his buried fear and guilt take the form of monsters, and familiar rooms begin to distort.'),
      art:[['bitter-extra-bedroom.webp',t('记忆中的家','Home as he remembers it')],['bitter-encounter.jpg',t('怪物出现后','After the monsters appear')]]
    }
  ];
}

function mount(view,zh,game,mode,onSpread,coverMark){
  const t=(cn,en)=>zh?cn:en, id=game.id, ev=id==='evacuation';
  const demo=ev?t('实机演示','Gameplay'):t('Beta 实机演示','Beta demo');
  const events=new AbortController(), listen=(target,name,fn)=>target.addEventListener(name,fn,{signal:events.signal});
  const title=game.name[+zh];
  view.className='feature-film '+(ev?'lab':'remedy');
  if(mode==='play'){
    const film='reels/'+id+'.mp4?v=25';
    view.innerHTML=`<div class="screening">
        <video src="${film}" playsinline preload="metadata" controls poster="reels/${id}-film.jpg" aria-label="${title} · ${demo}">
          ${ev?'<track kind="subtitles" srclang="zh" label="中文 · 设计说明" src="reels/evacuation-zh.vtt"><track kind="subtitles" srclang="en" label="English · Design notes" src="reels/evacuation-en.vtt">':''}
        </video>
        <div class="screen-caption"><h1>${title}</h1><span>${ev?'Unity Alpha 2':demo}</span>
          <button type="button" data-case="design">${t('设计心路历程','Design journey')} <b aria-hidden="true">→</b></button>
        </div>
      </div>`;
    const video=view.querySelector('video'), more=view.querySelector('[data-case]');
    listen(video,'ended',()=>{more.focus({preventScroll:true})});
    listen(video,'error',()=>{
      const a=document.createElement('a');a.href=film;a.textContent=t('打开视频文件','Open video file');
      view.querySelector('.screen-caption span').replaceChildren(a);
    });
    return ()=>{events.abort();video.pause();video.removeAttribute('src');video.load()};
  }
  const journal=window.designJournals[id];
  let footer='<button data-case="play"><svg aria-hidden="true" class="ic"><use href="#play"/></svg>'+demo+'</button>';
  let pages;
  if(!journal && (id==='bitter'||ev)){
    const record=ev?'evacuation':'bitter-remedy';
    const href='../'+record+'.html?lang='+t('zh','en');
    footer='<div class="film-links"><a href="'+href+'">'+t('完整设计记录','Full design notes')+'</a>'+footer+'</div>';
  }
  if(journal){
    view.className='feature-film project-story journal-'+id;
    view.dataset.print=id;
    const file=game.files?.[+zh]||{
      wonder:'wonder-tales',court:t('tyrants-court-zh','tyrants-court'),moderator:'moderator',magnets:'one-inches-away',vere:'vere'
    }[id];
    const site={vere:'forestw.itch.io/vere',moderator:'crystaleech.itch.io/moderator',magnets:'fhwang.itch.io/one-inch-away'}[id];
    footer='<div class="reader-links"><a href="../'+file+'.html?lang='+t('zh','en')+'">'+t('完整设计记录','Full design notes')+'</a>'+
      (site?'<a href="https://'+site+'" target="_blank" rel="noopener">itch.io ↗</a>':'')+'</div>';
    pages=[{
      label:game.genre[+zh],title,hero:true,
      paragraphs:[['',game.line[+zh]],[t('我的工作','My role'),t(...journal.role)]]
    },...journal.sections.map(({head,body,sub,detail,art,caption,nav})=>({
      title:t(...head),nav:t(...nav),label:title+' · '+t(...nav),
      paragraphs:detail?[['',t(...body)],[t(...sub),t(...detail)]]:[['',t(...body)]],art:[['../'+art,t(...caption)]]
    }))];
  }else pages=(ev?lab:remedy)(t,game.line[+zh]);
  let i=0;
  view.innerHTML=`<div class="portfolio-talk">
    <article aria-live="polite" aria-atomic="true"></article>
    <nav aria-label="${t('设计页导航','Presentation controls')}">
      ${footer}
      <button data-prev aria-label="${t('上一页','Previous page')}">←</button>
      <span class="talk-page"></span>
      <button data-next></button>
    </nav>
    <dialog aria-label="${t('查看原图','View image')}"><button aria-label="${t('关闭','Close')}">×</button><img alt=""><p></p></dialog>
  </div>`;
  const el=q=>view.querySelector(q);
  const article=el('article'),prev=el('[data-prev]'),next=el('[data-next]'),dialog=el('dialog');
  const overlay=document.getElementById('overlay');
  function turn(n){
    i=Math.max(0,Math.min(pages.length-1,n));
    const {title:heading,hero,label,paragraphs,text,art}=pages[i];
    const kind=hero?'intro':paragraphs?'report':'spread';
    const kicker=label||(ev?t('设计过程','Designing the escape'):title);
    article.className='talk-'+kind;
    article.innerHTML=`${hero&&!journal&&!coverMark?'<img class="talk-bg" alt="" src="'+asset(hero)+'">':''}
      <div class="talk-copy">
        ${kicker!==heading?'<div class="talk-label">'+kicker+'</div>':''}
        <h1>${heading}</h1>
        ${paragraphs?paragraphs.map(([head,body])=>(head?'<h2>'+head+'</h2>':'')+'<p>'+body+'</p>').join(''):'<p>'+text+'</p>'}
      </div>
      ${art?'<div class="talk-frames" style="--columns:'+art.length+'">'+art.map(([key,cap])=>'<figure><button aria-label="'+t('放大','Enlarge')+' · '+cap+'"><img alt="'+cap+'" src="'+asset(key)+'" decoding="async"></button><figcaption>'+cap+'</figcaption></figure>').join('')+'</div>':''}`;
    if(journal){
      if(i===0){
        const titleUnit=document.createElement('div');
        titleUnit.className='ed-lettering';
        titleUnit.innerHTML='<div class="ed-mark" aria-hidden="true"></div>';
        titleUnit.append(article.querySelector('h1'));
        article.prepend(titleUnit);
      }
    }else if(coverMark && i===0){
      const h=article.querySelector('h1');
      h.setAttribute('aria-label',heading);
      h.innerHTML=coverMark;
    }
    if(journal||coverMark){
      view.classList.toggle('on-cover',i===0);
      onSpread?.(i===0);
    }
    prev.disabled=i===0;
    el('.talk-page').textContent=(i+1)+' / '+pages.length;
    next.innerHTML=(pages[i+1]?.nav||t('回到概览','Overview'))+' <b aria-hidden="true">→</b>';
    overlay.scrollTop=0;
    if(!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      article.animate([{opacity:.32,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
  }
  listen(prev,'click',()=>turn(i-1));
  listen(next,'click',()=>turn((i+1)%pages.length));
  listen(article,'click',e=>{
    const img=e.target.closest('figure button')?.querySelector('img');if(!img)return;
    const large=dialog.querySelector('img');large.src=img.src;large.alt=img.alt;
    dialog.querySelector('p').textContent=img.alt;dialog.showModal();
  });
  listen(dialog,'click',()=>dialog.close());
  listen(window,'keydown',e=>{
    if(view.hidden||e.altKey||e.metaKey||e.ctrlKey)return;
    if(dialog.open){
      if(e.key==='Escape'){e.preventDefault();dialog.close()}
      return;
    }
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();turn(i+(e.key==='ArrowRight'?1:-1));
    }
  });
  let x,y;
  listen(article,'touchstart',e=>{if(e.touches.length===1){x=e.touches[0].clientX;y=e.touches[0].clientY}else x=null});
  listen(article,'touchend',e=>{
    const finger=e.changedTouches[0];
    if(x==null||!finger)return;
    const dx=finger.clientX-x,dy=finger.clientY-y;x=null;
    if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))turn(i+(dx<0?1:-1));
  });
  turn(0);
  return ()=>{events.abort();if(dialog.open)dialog.close()};
}
window.mountJournal=window.mountEvacuation=window.mountBitter=mount;
})();

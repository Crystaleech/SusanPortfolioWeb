// Two manuscripts use the cartridge art and the shared long-form reader.
// Section names in the index are the source headings, including the original numbering.
(()=>{
  'use strict';
  const root=document.documentElement, id=root.dataset.edition;
  const cn=root.lang.startsWith('zh'), lang=cn?'zh':'en', bitter=id==='bitter';
  const $=selector=>document.querySelector(selector);
  const $all=selector=>Array.from(document.querySelectorAll(selector));
  const index=$('#ms-index'), toggle=$('#chapters'), rail=$('#ms-contents');
  const modal=$('#plate'), still=matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=matchMedia('(max-width: 990px)');
  if(!cn){
    for(const el of $all('[data-en]')) el.textContent=el.dataset.en;
    $('.lang-switch').textContent='中文';
    $('.lang-switch').lang='zh-CN';
    index.setAttribute('aria-label','Contents');
    $('#plate button').setAttribute('aria-label','Close');
  }
  // The longer Chinese Evacuation manuscript is a separate work. Its old
  // section links still open that edition. The translation shares EN anchors.
  const original=!bitter && cn && (new URLSearchParams(location.search).get('version')==='original'
    || location.hash.startsWith('#zh-ev-'));
  for(const doc of $all('.ms-text')){
    const wanted=original?doc.hasAttribute('data-original'):cn?doc.hasAttribute('data-translation'):doc.lang==='en';
    if(!wanted) doc.remove();
    else doc.hidden=false;
  }
  const article=$('.ms-text');
  for(const h of article.querySelectorAll('[data-anchor]')) h.id=h.dataset.anchor;
  index.lang=article.lang;
  $('.lang-switch').href='?lang='+(cn?'en':'zh')+(original?'':location.hash);
  if(cn&&!bitter){
    const other=document.createElement('a');
    other.className='ms-edition-link';
    other.href=original?'?lang=zh#en-ev-cover':'?lang=zh&version=original#zh-ev-cover';
    other.textContent=original?'游戏设计文档（中译）':'游戏设计与氛围说明书（中文原稿）';
    rail.append(other);
  }
  for(const a of $all('[data-route]')){
    a.href='atelier/index.html?lang='+lang+'#'+id+(a.dataset.route==='demo'?'':'-design');
  }
  if(bitter){
    $('h1').innerHTML=window.remedyMark(cn);
    if(cn)$('h1').setAttribute('aria-label','苦药 Bitter Remedy');
    if(still.matches){
      const camera=window.createDiorama($('.ed-scene'),$('.ed-paint>canvas'));
      camera.set(id,true,true);
      still.addEventListener('change',()=>camera.set(id,true,false),{once:true});
    }
  }else{
    // The evacuation shot is photographic. Its camera uses the CSS backdrop.
    window.PocketScenes ||= {};
    window.PocketScenes.evacuation ||= ()=>{};
  }
  document.title=$('h1').getAttribute('aria-label')+' · '+$('.ed-sub').textContent;
  const groups=cn?['','概述','竞品分析','游戏玩法','用户界面','游戏对象','关卡设计','叙事设计','声音设计']:
    ['','Overview','Competitive Analysis','Gameplay','User Interface','Game Objects','Level Design','Narrative Design','Sound Design'];
  const headings=$all('.ms-text h2[id]');
  const links=new Map();
  const lists=new Map();
  for(const h of headings){
    const a=document.createElement('a');
    const label=h.textContent;
    let container=index;
    a.href='#'+h.id;
    a.textContent=label;
    if(bitter){
      const num=/^br-([1-8])\b/.exec(h.id)?.[1];
      if(num){
        if(!lists.has(num)){
          const details=document.createElement('details');
          const title=document.createElement('summary');
          title.textContent=num+'. '+groups[num];
          details.append(title);
          details.name='chapter';
          lists.set(num,details);
          index.append(details);
        }
        container=lists.get(num);
      }
      const number=label.match(/^\d+(?:\.\d+)*\.\s/);
      if(number){
        const s=document.createElement('span');
        s.className='ms-num';s.textContent=number[0];
        h.replaceChildren(s,label.slice(number[0].length));
      }
    }
    container.append(a);links.set(h,a);
  }
  let active;
  function follow(){
    const cutoff=$('.case-nav').offsetHeight+Math.max(105,innerHeight*.23);
    const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
    const h=atEnd?headings.at(-1):headings.findLast(el=>el.getBoundingClientRect().top<=cutoff)||headings[0];
    if(h===active){if(!original&&active===headings[0])syncLanguageLink();return}
    links.get(active)?.removeAttribute('aria-current');
    const link=links.get(h);
    link.setAttribute('aria-current','location');
    active=h;
    if(!original)syncLanguageLink();
    if(rail.classList.contains('expanded'))return;
    const parent=link.closest('details');
    if(parent)parent.open=true;
    if(!narrow.matches){
      const y=link.getBoundingClientRect().top-rail.getBoundingClientRect().top;
      if(y<0||y>rail.clientHeight-link.offsetHeight)rail.scrollTop+=y-rail.clientHeight*.35;
    }
  }
  function syncLanguageLink(){
    // A table-of-contents link has priority over live scroll tracking during
    // font loading, resizing, and focus movement inside the navigation.
    const selected=document.getElementById(location.hash.slice(1));
    const top=selected?.getBoundingClientRect().top;
    let anchor=active?'#'+active.id:'';
    if(selected&&top>-96&&top<innerHeight*.85)anchor=location.hash;
    if(scrollY<$('.ed-front').offsetHeight/2)anchor='';
    $('.lang-switch').href='?lang='+(cn?'en':'zh')+anchor;
  }
  if(!original)window.addEventListener('hashchange',syncLanguageLink);
  let pending;
  const queue=()=>{if(!pending)pending=requestAnimationFrame(()=>{pending=0;follow()})};
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  window.addEventListener('pageshow',queue);
  follow();
  function menu(on){
    rail.classList.toggle('expanded',on);
    toggle.setAttribute('aria-expanded',String(on));
    if(on)index.querySelector('summary,a')?.focus({preventScroll:true});
  }
  toggle.onclick=()=>menu(!rail.classList.contains('expanded'));
  document.addEventListener('click',e=>{
    if(e.target===toggle||!rail.classList.contains('expanded'))return;
    if(!rail.contains(e.target)||e.target.closest('a'))menu(false);
  });
  addEventListener('keydown',e=>{
    if(e.key==='Escape'&&rail.classList.contains('expanded')){
      menu(false);toggle.focus();
    }
  });
  narrow.addEventListener('change',()=>menu(false));
  // Keep large multi-column tables legible without widening the page.
  for(const table of article.querySelectorAll('table')){
    const count=table.rows[0].cells.length;
    table.style.setProperty('--cols',count);
    const fields=Array.from(table.rows[0].cells,c=>c.textContent.trim());
    if(count>3)table.classList.add('wide');
    if(count>2 && table.tHead && fields.some(Boolean)){
      table.classList.add('stack');
      for(const row of table.tBodies[0].rows){
        for(const cell of row.cells)cell.dataset.field=fields[cell.cellIndex]||'';
      }
    }
    const head=table.parentElement.previousElementSibling;
    if(head?.matches('h2,h3,h4'))table.parentElement.setAttribute('aria-label',head.textContent);
  }
  for(const img of article.querySelectorAll('figure img')){
    const btn=document.createElement('button');
    btn.setAttribute('aria-label',(cn?'放大查看':'Enlarge')+' '+(img.alt||img.closest('figure').querySelector('figcaption')?.textContent||''));
    img.replaceWith(btn);btn.append(img);
    btn.onclick=()=>{
      const big=modal.querySelector('img');
      big.alt=img.alt;
      big.src=img.src;
      modal.classList.remove('magnified');
      modal.showModal();
    };
  }
  modal.onclick=e=>{
    if(e.target.nodeName==='IMG')modal.classList.toggle('magnified');
    else modal.close();
  };
  // Wait for the final type metrics and the browser's initial scroll restoration.
  const anchor=location.hash;
  const initHeading=document.getElementById(anchor.slice(1));
  if(initHeading){
    let moved=false;
    const touched=()=>{moved=true};
    const actions=['wheel','keydown','pointerdown','touchstart'];
    for(const event of actions)window.addEventListener(event,touched,{passive:true,once:true});
    const align=()=>{
      if(!moved&&anchor===location.hash){initHeading.scrollIntoView();queue()}
    };
    addEventListener('pageshow',()=>{
      document.fonts.ready.then(()=>requestAnimationFrame(()=>{
        align();
        for(const event of actions)window.removeEventListener(event,touched);
      }));
    },{once:true});
    align();
  }
})();

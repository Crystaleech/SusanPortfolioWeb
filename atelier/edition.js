// The same seeded scene, planes and camera as the cartridge. The unlettered
// plate remains underneath for reduced motion, printing and slow devices.
(()=>{
  const root=document.documentElement, id=root.dataset.edition;
  const front=document.querySelector('.ed-front'), bar=document.querySelector('.case-nav');
  if(!front||!bar)return;
  const read=document.querySelector('.ed-lead') || document.querySelector('.project-facts');
  const scene=front.querySelector('.ed-scene'), air=front.querySelector('canvas');
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let camera, top=true;
  if(typeof window.labelInk==='function' && read && id!=='milk'){
    const cut=document.createElement('div');
    cut.className='ed-drawing';cut.setAttribute('aria-hidden','true');
    cut.innerHTML=window.labelInk(id);
    const drawing=cut.querySelector('svg');
    if(drawing){
      // A little line spread at print size. Keep it local to the opening vignette.
      drawing.innerHTML='<defs><filter id="pen-grain" x="-15%" y="-20%" width="130%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="21" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#pen-grain)">'+drawing.innerHTML+'</g>';
    }
    read.prepend(cut);
  }
  const titleLink=bar.querySelector('.case-nav__back');
  if(titleLink){
    const route=()=>{titleLink.href='atelier/index.html?lang='+(root.lang.startsWith('zh')?'zh':'en')+'#title-'+id};
    route();
    new MutationObserver(route).observe(root,{attributes:true,attributeFilter:['lang']});
  }
  const back=bar.querySelector('svg');
  if(back){
    back.setAttribute('viewBox','0 0 44 18');
    back.innerHTML='<path stroke-width="1.45" d="M43 9H1M14 2Q8 7 1 9Q6 10 14 16M38 6L34 9 38 12"/>';
  }
  if(read){
    const scroll=document.createElement('button');
    scroll.className='ed-page-turn'; scroll.type='button';
    const name=()=>scroll.setAttribute('aria-label',document.documentElement.lang.startsWith('zh')?'向下阅读':'Read on');
    name();new MutationObserver(name).observe(root,{attributes:true,attributeFilter:['lang']});
    scroll.innerHTML='<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M23 2Q27 6 24 43L28 38Q34 32 39 32Q28 40 23 49Q18 39 7 33Q12 32 22 42Q23 18 23 2M19 7L23 13L28 6L24 17Z"/></svg>';
    scroll.onclick=()=>read.scrollIntoView({behavior:still.matches?'instant':'smooth',block:'start'});
    front.append(scroll);
  }
  const links=[...bar.querySelectorAll('.case-nav__link')].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(v=>v[1]);
  const position=()=>{
    const y=bar.offsetHeight;
    const cover=front.getBoundingClientRect().bottom>y+30 && window.scrollY<y;
    bar.classList.toggle('reading',!cover);
    const active=cover?null:links.filter(([,e])=>e.getBoundingClientRect().top<y+innerHeight*.22).pop()?.[0];
    for(const [a] of links)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  };
  position();
  let ticket;
  const update=()=>{if(!ticket)ticket=requestAnimationFrame(()=>{ticket=0;position()})};
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
  addEventListener('pageshow',update);
  const sync=()=>{
    // Wonder's moonlit version is painted by the scene itself. Even a
    // motionless reader should see that image rather than the daylight plate.
    if(!top||(still.matches && id!=='wonder')){camera?.set(id,true,true);return}
    if(!window.PocketScenes?.[id]||!window.createDiorama)return;
    if(!camera){
      camera=window.createDiorama(scene,air);
      camera.set(id,true,true);
    }
    camera.set(id,still.matches,true);
  };
  still.addEventListener('change',sync);
  new IntersectionObserver(entries=>{
    top=entries[0].isIntersecting;sync();
  }).observe(front);
})();

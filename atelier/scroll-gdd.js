// The GDD remains the source of truth. The score points at its permanent IDs,
// including the original Chinese lab manuscript and both translated editions.
(() => {
  'use strict';
  const root=document.documentElement;
  const article=document.querySelector('.ms-text:not([hidden])');
  if (!article) return;
  const bitter=root.dataset.edition==='bitter';
  const original=article.hasAttribute('data-original');
  // A spread starts at a real heading. The source, translation, illustrations,
  // tables and expandable sections stay in their original reading order.
  const treatment=[
    ['cover','glass right','storm-booth@39'],
    ['1-2','page'],
    ['1-3','mist left','bedroom@41'],
    ['1-4','page'],
    ['1-6','glass left','new-booth@43'],
    ['1-7','page'],
    ['2-1','horizon','mirror'],
    ['2-2-1','page'],
    ['2-2-2','mist right','corridor'],
    ['2-2-3','page'],
    ['2-2-4','page'],
    ['2-3','glass left','mirror'],
    ['3-1','horizon','hall.jpg'],
    ['3-2','page'],
    ['3-3','page'],
    ['3-3-1','horizon','light2.png'],
    ['3-3-2','plate','workbench-ready'],
    ['3-3-3','plate','orders'],
    ['3-4','glass right','floor-plan-opening@73'],
    ['3-4-1','page'],
    ['3-4-2','horizon','first-person'],
    ['3-5','page'],
    ['3-5-1','mist left','field-bag-calm@32'],
    ['3-5-2','page'],
    ['4-1','horizon','workbench-awake@15'],
    ['4-2','plate','dispense'],
    ['4-3','page'],
    ['4-4','page'],
    ['5-1','horizon','encounter.jpg'],
    ['5-3','apparitions'],
    ['5-4','page'],
    ['6-1','horizon','corridor'],
    ['6-2','plate','floor-plan-opening'],
    ['6-3','page'],
    ['7-1','glass right','newspaper-desk@51'],
    ['7-2','page'],
    ['7-3','horizon','light3.png@36'],
    ['7-4','page'],
    ['7-5','plate','call.jpg'],
    ['7-6','horizon','new-booth@42'],
    ['8','horizon','storm-booth@44'],
    ['8-1','page'],
    ['after','horizon','mirror']
  ];
  const escape=[
    ['01','page prologue'],
    ['02','mist right','lighting-stairwell'],
    ['03','page'],
    ['04','workshop left','white-desk',{'04-02':'white-relay-lit','04-03':'painted-desk','04-04':'realism-desk'}],
    ['05','page epilogue']
  ];
  const lab=[
    ['cover','page prologue'], ['01','page'],
    ['02','horizon','lighting-stairwell'],
    ['03','page'], ['04','page'],
    ['05','horizon','patina'], ['06','page'],
    ['07','page'], ['08','page'], ['09','page'],
    ['10','horizon','painted-coolant-ripples'], ['11','page'],
    ['12','page epilogue']
  ];
  const prefix=bitter?'br-':original?'zh-ev-':'en-ev-';
  const groups=bitter?treatment:original?lab:escape;
  const heading=id=>document.getElementById(prefix+id);
  const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
  const starts=new Map();
  const spreads=[];
  for(const [id,layout,asset,changes={}] of groups){
    const title=heading(id);
    if(!title)continue;
    const start=title.closest('.ms-cover')||(title.previousElementSibling?.matches('.ms-label')?title.previousElementSibling:title);
    const section=el('section','gdd-spread '+layout),prose=el('div','gdd-prose');
    section.setAttribute('aria-labelledby',title.id);
    starts.set(start,prose);
    if(asset || layout==='apparitions'){
      const art=el('div','gdd-art'),frame=el('div','gdd-frame');
      art.setAttribute('aria-hidden','true');
      art.append(frame);
      if(layout.startsWith('glass'))frame.append(el('div','gdd-glass'));
      if(layout==='apparitions'){
        for(const file of ['overdose','ptsd','depression']){
          const specter=el('img','specter');
          specter.loading='lazy';specter.alt='';
          specter.src='atelier/reels/bitter-extra-monster-'+file+'.webp';
          frame.append(specter);
        }
      }
      section.append(art);
      const cues=asset?[{title,src:asset}]:[];
      for(const [key,src] of Object.entries(changes)){
        const h=heading(key);
        if(h)cues.push({title:h,src});
      }
      spreads.push({section,prose,frame,cues});
    }else spreads.push({section,prose});
    section.append(prose);
  }
  if(!spreads.length)return;
  if(!bitter&&!original){
    // Set the title, original document label and author in a single shot.
    // Keep the original heading for the index and anchor links.
    const cover=article.querySelector('.ms-cover');
    document.querySelector('.ed-lettering').append(cover);
    document.querySelector('.ed-sub').hidden=true;
  }
  if(!starts.has(article.firstElementChild))return;
  let target;
  for(const node of [...article.children]){
    target=starts.get(node)||target;
    target.append(node);
  }
  for(const {section,prose,cues} of spreads){
    if(section.classList.contains('plate')){
      // Native-resolution screenshots belong next to the interface described.
      prose.firstElementChild.after(section.querySelector('.gdd-art'));
    }
    if(section.getAttribute('aria-labelledby')==='br-7-1'){
      const beats=prose.querySelectorAll('h3');
      for(const [i,src] of [[2,'light3.png'],[3,'new-booth@42'],[4,'mirror'],[5,'light1.png']]){
        if(beats[i])cues.push({title:beats[i],src});
      }
    }
    article.append(section);
  }
  // A single room under three lighting studies, interleaved with the
  // chapter about using the architecture to guide the player.
  if(bitter){
    const place=heading('6-1')?.closest('.gdd-prose')?.querySelectorAll('h3')[2];
    if(place){
      const wall=el('div','gdd-light');
      wall.setAttribute('aria-hidden','true');
      for(const tone of [3,1,2]){
        const still=el('img','');
        still.loading='lazy';still.alt='';
        still.src='atelier/reels/bitter-extra-light'+tone+'.png';
        wall.append(still);
      }
      place.before(wall);
    }
  }
  const end=el('div','gdd-return');
  end.setAttribute('aria-hidden','true');
  article.after(end);
  // Use the very same ink planes as the title for the mirror fragments.
  // A single still serves all fragments. No second animation loop is needed.
  if(bitter){
    const stage=document.querySelector('.ed-scene');
    function reflect(){
      const ink=[...stage.querySelectorAll('canvas.vista')];
      if(!ink.length)return false;
      const plate=document.createElement('canvas');
      plate.width=1440;plate.height=810;
      const ctx=plate.getContext('2d');
      for(const layer of ink)ctx.drawImage(layer,0,0,1440,810);
      plate.toBlob(blob=>{
        if(blob)article.parentElement.style.setProperty('--reflection','url("'+URL.createObjectURL(blob)+'")');
      },'image/webp',.92);
      return true;
    }
    if(!reflect()){
      const observer=new MutationObserver(()=>{if(reflect())observer.disconnect()});
      observer.observe(stage,{childList:true});
    }
  }
  root.classList.add('gdd-reader');
  const desktop=matchMedia('(min-width: 961px) and (min-height:550px) and (prefers-reduced-motion:no-preference)');
  const active=new Set();
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const view=bySection.get(entry.target);
      if(entry.isIntersecting)active.add(view);
      else active.delete(view);
    }
    refresh();
  },{rootMargin:'50% 0px'});
  const bySection=new Map(spreads.map(view=>[view.section,view]));
  function setFrame(view,src){
    if(view.src===src)return;
    const [name,x]=src.split('@');
    const img=el('div','gdd-still');
    img.style.setProperty('--focus',(x||50)+'%');
    const show=()=>{
      if(view.src!==src)return;
      view.frame.prepend(img);
      // Cross-dissolve only the illustration. Never animate the reading surface.
      const old=view.frame.querySelectorAll('.gdd-still');
      for(const shot of [...old].slice(2))shot.remove();
      if(old[1]){
        old[1].classList.add('gdd-fade');
        setTimeout(()=>old[1].remove(),940);
      }
    };
    view.src=src;
    if(name==='mirror'){
      img.style.setProperty('--still','var(--reflection)');
      img.style.setProperty('--focus','76%');
      show();
    }else{
      const file=name.endsWith('.jpg')?name:'extra-'+(name.endsWith('.png')?name:name+'.webp');
      const url=new URL('atelier/reels/'+root.dataset.edition+'-'+file,document.baseURI).href;
      const photo=new Image();
      photo.onload=()=>{
        img.style.setProperty('--still','url("'+url+'")');
        show();
      };
      photo.src=url;
    }
  }
  function refresh(){
    const cut=innerHeight*.48;
    for(const view of active){
      const {cues}=view;
      let cue=cues[0];
      if(desktop.matches)for(const c of cues){
        if(c.title.getBoundingClientRect().top<=cut)cue=c;
      }
      setFrame(view,cue.src);
    }
  }
  let pending;
  function schedule(){
    if(!pending)pending=requestAnimationFrame(()=>{pending=0;refresh()});
  }
  for(const {section,cues} of spreads)if(cues?.length)observer.observe(section);
  desktop.addEventListener('change',schedule);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  article.addEventListener('toggle',schedule,true);
  // Contents stays within reach, but only covers the artwork on demand.
  const contents=document.getElementById('ms-contents');
  document.getElementById('chapters').addEventListener('click',()=>{
    if(!contents.classList.contains('expanded'))return;
    const link=contents.querySelector('[aria-current]');
    if(!link)return;
    const group=link.closest('details');
    if(group)group.open=true;
    contents.scrollTop+=link.getBoundingClientRect().top-contents.getBoundingClientRect().top-contents.clientHeight*.3;
  });
})();

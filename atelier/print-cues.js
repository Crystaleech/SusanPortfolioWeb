// A change of focus moves the existing printed marks. No extra labels,
// full-page filters or scroll-driven camera moves.
(() => {
  const book=document.documentElement.dataset.edition;
  const menu=document.getElementById('game-menu');
  const logo=document.getElementById('game-type');
  const cover=document.querySelector('.ed-front');
  const low=matchMedia('(prefers-reduced-motion: reduce)');
  if(!Element.prototype.animate||(!book&&!menu))return;

  const running=new Set();
  const off=()=>low.matches||document.body.classList.contains('still');
  function play(node,frames,options){
    if(!node||off())return;
    const anim=node.animate(frames,options);
    running.add(anim);
    anim.onfinish=anim.oncancel=()=>running.delete(anim);
    return anim;
  }
  function stop(){
    for(const anim of running)anim.cancel();
    running.clear();
  }
  low.addEventListener('change',()=>{if(low.matches)stop()});
  // An ink wash passes over the letters, not the rectangle containing them.
  // Text stays visible while the light travels, even during fast navigation.
  const profiles={
    wonder:[180,1720,12],court:[112,1300,5],five:[-76,1410,8],
    evacuation:[179,1000,2],bitter:[61,1170,4],vere:[90,780,2],
    sushi:[114,1080,6],moderator:[90,930,3],magnets:[-105,1220,6],
    milk:[74,870,6],zhuguang:[120,1520,9]
  };
  function print(node,id,delay=0,heading=false){
    if(!node||off()||!profiles[id]||getComputedStyle(node).maskImage!=='none')return;
    const [angle,duration,edge]=profiles[id];
    const v=angle===180||angle===179;
    const a=heading?'#000b':'#0008',gap=id==='bitter'||id==='vere'?','+a+' 53%,#000 54%':'';
    const maskImage='linear-gradient('+angle+'deg,#000 '+(50-edge)+'%,'+a+' 50%,#000 '+(50+edge/2)+'%'+gap+')';
    const stops=v?['50% 100%','50% 0%']:angle>0?['100% 50%','0% 50%']:['0% 50%','100% 50%'];
    play(node,stops.map(maskPosition=>({maskImage,maskPosition,maskSize:v?'100% 320%':'320% 100%',maskRepeat:'no-repeat'})),
      {delay,duration:heading?duration*.78:duration,easing:'cubic-bezier(.29,.13,.29,.99)'});
  }

  // The eye drawn into 苦 answers the watchers in the mirror, one beat late.
  function sigil(root){
    const lid=root?.querySelector('.bit-lid'),pupil=root?.querySelector('.bit-pupil');
    if(!pupil||!lid||off())return;
    const frames=[[0,-6,1],[.17,-6,1],[.21,11,.8],[.4,11,.8],[.5,-2,.65],[.64,-2,1],[.86,-10,.9],[1,-6,1]];
    const options={duration:6800,iterations:Infinity};
    play(pupil,frames.map(([offset,x,s])=>({offset,transform:'translate('+x+'px,'+(-x*.14)+'px) scale('+s+')'})),options);
    play(lid,[[0,1],[.41,1],[.429,.045],[.441,.045],[.477,1],[1,1]].map(([offset,s])=>({offset,transform:'rotate(-10deg) scaleY('+s+') rotate(10deg)'})),options);
  }

  if(menu&&logo){
    let selected=menu.querySelector('.selected'),markers=[];
    const refresh=()=>{
      stop();selected=menu.querySelector('.selected');
      if(document.body.dataset.page!=='title'||off())return;
      print(logo,document.body.dataset.world,740);sigil(logo);
    };
    new MutationObserver(refresh).observe(logo,{childList:true});
    new MutationObserver(()=>{
      if(off()||document.body.dataset.page!=='title')stop();
      else if(!running.size&&document.body.dataset.world==='bitter')sigil(logo);
    }).observe(document.body,{attributes:true,attributeFilter:['class','data-page']});
    refresh();
    if(window.KeyframeEffect&&'pseudoElement' in KeyframeEffect.prototype){
      new MutationObserver(()=>{
        const next=menu.querySelector('.selected');
        if(!next||next===selected)return;
        const prev=selected;selected=next;
        if(!prev||prev.hidden||off()||document.body.dataset.page!=='title')return;
        const a=prev.getBoundingClientRect(),b=next.getBoundingClientRect();
        if(!a.width||!b.width)return;
        for(const anim of markers)anim.cancel();
        markers=[];
        for(const pseudo of ['::before','::after']){
          const style=getComputedStyle(next,pseudo);
          if(style.content==='none'||style.position!=='absolute')continue;
          const side=pseudo==='::before'?'left':'right';
          const dx=(a[side]-b[side])*.68,dy=(a.top-b.top)*.78;
          const damp=Math.min(1,57/Math.max(1,Math.hypot(dx,dy)));
          const from=dx*damp+'px '+dy*damp+'px';
          const anim=play(next,[{translate:from,opacity:.22},{translate:'0px 0px',opacity:1}],
            {duration:260,easing:'cubic-bezier(.19,.68,.27,1)',pseudoElement:pseudo});
          if(anim)markers.push(anim);
        }
      }).observe(menu,{subtree:true,attributes:true,attributeFilter:['class']});
    }
  }
  if(cover&&book){
    const mark=cover.querySelector('.ed-mark')||cover.querySelector('h1');
    const arrow=cover.querySelector('.ed-page-turn svg');
    const onStart=()=>{
      stop();
      if(off())return;
      print(mark,book,230);sigil(cover);
      play(arrow,[{translate:'0 -4px',opacity:.5},{translate:'0 4px',opacity:1},{translate:'0 0',opacity:1}],
        {delay:790,duration:1040,easing:'ease-in-out'});
    };
    let visible=false;
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible)onStart();else stop();
    }).observe(cover);
    low.addEventListener('change',()=>{if(visible)onStart()});
    const chapters=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){
        chapters.unobserve(e.target);
        if(!off()&&e.target.getBoundingClientRect().height<innerHeight*.24)print(e.target,book,30,true);
      }
    },{rootMargin:'0px 0px -15% 0px'});
    document.querySelectorAll('main h2,article h2').forEach(node=>chapters.observe(node));
  }
})();

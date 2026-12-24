/* Follow a fracture in the mirror, or restore the lab circuit.
   All positions below belong to the actual manuscript, including translated
   and expanded sections. Only the small pool of light has any inertia. */
(()=>{
  'use strict';
  const root=document.documentElement, article=document.querySelector('.ms-text:not([hidden])');
  if(!article || !root.classList.contains('gdd-reader'))return;
  const mirror=root.dataset.edition==='bitter',cover=document.querySelector('.ed-front');
  const pages=[...article.querySelectorAll('.gdd-spread')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const layer=document.createElement('canvas'),c=layer.getContext('2d');
  layer.setAttribute('aria-hidden','true');
  layer.className='ms-current';
  cover.after(layer);
  const clamp=x=>Math.max(0,Math.min(1,x)),mix=(x,y,p)=>x+(y-x)*p;
  const ease=(a,b,t)=>{const v=clamp((t-a)/(b-a));return v*v*(3-2*v)};
  const box=el=>{const b=el.getBoundingClientRect();return {x:b.left,y:b.top+scrollY,w:b.width,h:b.height}};
  const PI=Math.PI,TAU=2*PI;
  const art=[],nodes=[],points=[],splinters=[];
  let W,H,compact,span,frame,invalid=true,lead,last,mouseX=.5,mouseY=.5,px=.5,py=.5;
  function ink(col,d,width=0){
    const path=new Path2D(d);
    if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke(path)}
    else {c.fillStyle=col;c.fill(path)}
  }
  function light(x,y,r,tint,stretch=1){
    c.save();c.translate(x,y);c.scale(1,stretch);
    const g=c.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
    c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore();
  }
  function flare(x,y,r,alpha=1){
    c.save();c.translate(x,y);c.globalAlpha*=alpha;
    light(0,0,5*r,mirror?'#70faff66':'#89edc44a');
    light(0,0,2*r,'#a7ffedbb',.32);
    c.rotate(mirror?-.4:0);c.scale(r,r);
    ink('#ecfff7','M-1.8 0Q0 0 0-1.05Q0 0 1.8 0Q0 0 0 1.05Q0 0-1.8 0');
    c.restore();
  }
  function cable(x,y){
    const a=points.at(-1);
    if(a&&y<=a.y)return;
    points.push({x,y});
  }
  // Keep the conduit on the wall. Bends are made in the blank spaces
  // between paragraphs; the cracked edges are never cast across the type.
  const subjects={1:'extra-new-booth.webp',2:'extra-bedroom.webp',3:'extra-workbench-awake.webp',
    4:'extra-field-bag-calm.webp',5:'extra-monster-ptsd.webp',6:'extra-corridor.webp',
    7:'extra-newspaper-desk.webp',8:'extra-storm-booth.webp'};
  const reflections=new Map();
  function build(){
    invalid=false;
    W=root.clientWidth;H=innerHeight;compact=W<=960||H<550;
    const dpr=Math.min(1.6,devicePixelRatio);
    layer.width=Math.round(W*dpr);layer.height=Math.round(H*dpr);
    c.setTransform(layer.width/W,0,0,layer.height/H,0,0);
    span=W*.032;
    for(const list of [art,nodes,points,splinters])list.length=0;
    const head=box(cover);
    let seed=27;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    let right=true,lastFlake=-Infinity;
    const range=document.createRange();
    const start=head.y+head.h*(W<710?.95:mirror?.59:.77);
    if(mirror && W>=710){
      cable(W*.587,start);cable(W*.584,start+head.h*.11);
      cable(W*.606,start+head.h*.16);cable(W*.598,start+head.h*.23);
    }else {
      cable(W-(W<710?span:W*.185),start);
      if(!mirror&&W>=710)cable(W*.873,start+head.h*.096);
    }
    for(const [i,s] of pages.entries()){
      const id=s.getAttribute('aria-labelledby');
      const t=box(s),prose=s.querySelector('.gdd-prose'),p=box(prose);
      const shot=s.querySelector('.gdd-art'),split=s.matches('.glass,.workshop,.mist');
      const y=t.y,base=t.y+t.h;
      // A thread can change sides in a full bleed illustration or the
      // breathing room above a section. It stays in one gutter on phones.
      if(mirror&&!compact){
        if(split)right=s.matches('.right');
        else if(s.matches('.horizon,.apparitions')||id==='br-3-3-2')right=!right;
      }
      const direction=right?-1:1,X=d=>right?W-d:d;
      let gutter=right?W-p.x-p.w:p.x;
      if(split||compact)gutter=span*1.8;
      const margin=Math.max(6,Math.min(W*.145,gutter*.53)),spare=Math.min(margin-2,gutter-margin-3);
      const track=X(margin);
      const arrival=points.at(-1);
      const join=Math.min(50,Math.max(14,(p.y-y)*.7));
      if(Math.abs(arrival.x-track)>W*.4){
        const mid=y+(s.matches('.horizon,.apparitions')?Math.min(shot.offsetHeight*.28,98):0);
        cable(mix(arrival.x,track,.27),mid-join*.23);
        cable(mix(arrival.x,track,.57),mid+join*.12);
        cable(mix(arrival.x,track,.78),mid+join*.19);
        cable(track,mid+join);
      }else if(!mirror){
        const lastX=points.at(-1).x;
        cable(lastX,y-join*.28);cable(track,y+join);
      }else cable(track,y+join*.32);
      const breaks=[];
      const header=s.querySelector('h2');
      if(header)breaks.push(header);
      // In the denser sections, use each real subsection (not a timer)
      // as a place for a glint, a watcher or an electrical connector.
      for(const el of s.querySelectorAll('.gdd-prose>h3,.gdd-prose>h4,.gdd-prose>.ms-table,.ms-figure,.gdd-light,.plate .gdd-art')){
        if(el.offsetWidth)breaks.push(el);
      }
      let lastWatch=-Infinity;
      const bends=[];
      for(const el of breaks){
        const b=box(el),big=el.matches('figure,.ms-table,.gdd-light,.gdd-art');
        const offset=big?Math.min(margin,Math.max(5,(right?W-b.x-b.w:b.x)*.45)):margin;
        if(big){
          bends.push([b.y-14,X(offset)],[b.y+b.h+8,X(offset)]);
          if(!mirror&&el.matches('figure')){
            const pic=el.querySelector('img');
            if(pic)art.push({kind:'film',rect:box(pic),name:pic.src.split('/').pop()});
          }
          if(el.matches('.gdd-light'))art.push({kind:'light',el,rect:b});
          continue;
        }
        const cy=b.y+Math.min(35,b.h*.46);
        // On a phone the margin is too narrow for a full reflection.
        // Hang one from the blank end of a heading, only if the measured
        // glyphs on every line leave enough room after translation.
        if(mirror&&compact&&cy-lastFlake>940){
          const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
          let textNode,lastInk=0;
          while((textNode=walker.nextNode())){
            range.selectNodeContents(textNode);
            for(const line of range.getClientRects())lastInk=Math.max(lastInk,line.right);
          }
          const r=Math.min(36,Math.max(22,W*.057),b.h*.58+4);
          const x=track-r*1.57;
          if(x-r*1.7>lastInk+12&&lastInk>0&&b.h>20){
            const lens=el.tagName==='H4'?subjects[id.split('-')[1]]:null;
            nodes.push({x,y:b.y+b.h*.48,r,lens,turn:-.23,branch:track,major:true});
            lastFlake=cy;
          }
        }
        if(el.tagName==='H4')continue;
        const depth=spare>54&&!split&&!compact;
        const watch=mirror && depth && cy-lastWatch>2310 && (el===header||cy-y>1350);
        if(watch)lastWatch=cy;
        const x=track+direction*(mirror?(rand()-.5)*spare*.47:0);
        bends.push([cy,x]);
        const lens=watch && (el!==header || i%3!==1) ? subjects[id.split('-')[1]] : null;
        nodes.push({x,y:cy,r:watch?Math.min(spare*.55,85):0,lens,turn:rand()-.5,major:el===header});
      }
      if(shot){
        const kind=['glass','mist','workshop','apparitions','horizon','plate'].find(k=>s.classList.contains(k));
        const rect=box(shot);
        if(!compact&&(kind==='glass'||kind==='workshop'))rect.y=y+parseFloat(getComputedStyle(s).paddingTop);
        art.push({el:shot,kind,rect,id,base});
      }
      bends.push([base-join*.84,track]);
      for(const [ey,ex] of bends.sort((a,b)=>a[0]-b[0])){
        const prev=points.at(-1);
        if(ey<=prev.y)continue;
        const distance=ey-prev.y;
        if(mirror){
          const steps=Math.max(1,Math.ceil(distance/104));
          for(let j=1;j<steps;j++){
            const u=(j+(rand()-.5)*.53)/steps;
            const x=mix(prev.x,ex,u)+(rand()-.5)*Math.min(76,Math.min(prev.x,W-prev.x,ex,W-ex)*.64);
            const sy=prev.y+distance*u;
            cable(x,sy);
            if(rand()>.52)splinters.push({x,y:sy,k:Math.min(1,Math.min(x,W-x)/93),dir:rand()>.5?1:-1,n:rand()});
          }
        }else if(distance>150){
          const length=Math.min(14,margin*.36);
          cable(prev.x,prev.y+distance*.38);cable(prev.x-length,prev.y+distance*.38+length);
          cable(prev.x-length,prev.y+distance*.64);cable(ex,prev.y+distance*.64+length);
        }
        cable(ex,ey);
      }
    }
    const exit=box(document.querySelector('.gdd-return'));
    cable(mirror?W*.71:W*.79,exit.y+exit.h*.23);cable(mirror?W*.64:W*.78,exit.y+exit.h*.54);
  }

  // Re-use the painted eye plane from the cover. Two independently moving
  // eyelids and a tracked reflection make it look back from a broken edge.
  function watcher(n,focus){
    const iris=document.querySelectorAll('.ed-scene canvas.vista')[3];
    if(!iris||!iris.width)return;
    const {x,y,r,turn}=n;
    const f=ease(0,1,focus);
    if(n.branch){
      c.save();
      c.globalAlpha=.36+f*.55;
      ink('#818dcc','M'+n.branch+' '+(y-r*.93)+'L'+(x+r*.76)+' '+(y-r*.48)+' '+(x+r*.57)+' '+(y+r*.68)+' '+n.branch+' '+(y+r*.91),1);
      c.restore();
    }
    const gazeX=(px-.5)*18,gazeY=(py-.5)*16;
    c.save();c.translate(x,y);c.rotate(turn*.72);c.scale(r/100,r/100);
    light(0,0,179,'#403d7480',.81);
    c.globalAlpha=.7;
    ink('#281744','M-67 -91L62 -64 106 4 54 102 23 135 -95 45Z');
    ink('#04081c','M-74 -88L49 -59 101 7 32 124 -92 41Z');
    ink('#213556','M-112 30L-80 -111 -77 -48ZM42 129L83 70 120 26ZM44 -77L89 -55 106 -8Z');
    ink('#68dfd199','M-94 41L-74 -88 -86 8ZM28 125L100 9 67 70ZM61 -65L86 -56 91 -46Z');
    c.globalAlpha=.29+.71*f;
    if(n.lens){
      // Reveal a second scene inside the broken mirror. The two facets
      // converge as the reader approaches, without moving the page.
      if(!reflections.has(n.lens)){
        const img=new Image();
        reflections.set(n.lens,img);img.onload=queue;
        img.src='atelier/reels/bitter-'+n.lens;
      }
      const photo=reflections.get(n.lens);
      if(photo.naturalWidth){
        c.save();c.clip(new Path2D('M-69 -82L48 -56 96 7 31 119 -86 39Z'));
        const scale=238/photo.naturalHeight;
        const w=photo.naturalWidth*scale;
        c.globalAlpha=.33+.67*f;
        c.drawImage(photo,-w*.5+gazeX,-105+gazeY,w,238);
        c.clip(new Path2D('M42 -72L11 11 -77 65 -144 0 -72 -126Z'));
        c.drawImage(photo,-w*.5+gazeX+(1-f)*52,-107+gazeY,w,238);
        c.restore();
        ink('#75cee49e','M44 -57L11 11 -62 56 13 13Z');
        flare(11,11,10,f);c.restore();return;
      }
    }
    const open=4+65*f;
    const gap=new Path2D('M-99 18Q-14 '+(-open*1.45)+' 97 -16Q10 '+open*1.35+' -99 18');
    c.save();c.clip(gap);
    c.drawImage(iris,787/1600*iris.width,162/900*iris.height,658/1600*iris.width,406/900*iris.height,-127+gazeX,-79+gazeY,254,158);
    c.restore();
    c.lineWidth=1.3;c.strokeStyle='#a2ffefb0';c.stroke(gap);
    ink('#6065c8','M-89 37L-71 60 -29 84 29 126 -23 80ZM-72 -86L-40 -81 23 -64Z');
    flare(-9+gazeX,-6+gazeY,5,f);
    c.restore();
  }
  function signal(top,bottom){
    let a=0;
    while(a+1<points.length&&points[a+1].y<top-90)a++;
    const start=points[0],end=points.at(-1);
    if(top>end.y||bottom<start.y)return;
    const path=new Path2D();
    path.moveTo(points[a].x,points[a].y);
    let head,brightness=1;
    for(let j=a+1;j<points.length;j++){
      const prev=points[j-1],cur=points[j];
      path.lineTo(cur.x,cur.y);
      if(prev.y<=lead&&cur.y>lead){
        head=mix(prev.x,cur.x,(lead-prev.y)/(cur.y-prev.y));
        // A ray can cross a page in a very short vertical gap. Let it
        // refract into the seam rather than race across the field of view.
        brightness=ease(5,.8,Math.abs(cur.x-prev.x)/(cur.y-prev.y));
      }
      if(cur.y>bottom+90)break;
    }
    const power=mirror?'#7df9f3':'#c2f6cc';
    const guide=c.createLinearGradient(0,lead-300,0,lead+70);
    const stops=mirror?['#5579a952','#9181d7a3','#78edede6','#dbcaffec','#69559d3d']:['#61998c80','#82bab098','#b3eab3c9','#daefcaeb','#59726c45'];
    [0,.51,.72,.81,1].forEach((x,i)=>guide.addColorStop(x,stops[i]));
    c.save();
    c.lineJoin='round';
    if(!mirror){
      c.strokeStyle='#010505e0';c.lineWidth=6;c.stroke(path);
      c.translate(-2,0);c.lineWidth=1.1;c.strokeStyle='#688a783c';c.stroke(path);c.translate(2,0);
    }else{
      c.translate(2,0);c.lineWidth=3.1;c.strokeStyle='#46285947';c.stroke(path);c.translate(-2,0);
      for(const {x,y,k,dir,n} of splinters){
        if(y<top-132||y>bottom+36)continue;
        c.save();c.translate(x,y);c.scale(dir*k,k*(.46+n));
        c.globalAlpha=.35+.45*ease(200,0,Math.abs(lead-y));
        ink('#333464','M0 0L26 26 28 68 61 109 22 65 20 31Z');
        ink('#62e4e9','M25 26L27 59 23 48Z');
        ink('#967fb699','M0 0L26 26 42 22 54 30M24 52L1 92 -6 107',1);
        c.restore();
      }
    }
    c.lineWidth=mirror?1.45:1.75;c.strokeStyle=guide;c.stroke(path);
    if(head!==undefined){
      const amp=brightness*ease(start.y,start.y+120,lead)*ease(end.y,end.y-130,lead);
      c.save();c.globalAlpha=amp;
      light(head,lead,Math.min(57,W*.06),power+'28',1.29);
      flare(head,lead,Math.min(8,W*.012));c.restore();
    }
    for(const n of nodes){
      if(n.y<top-170||n.y>bottom+170)continue;
      const d=lead-n.y;
      const f=ease(-H*.36,-H*.055,d)*ease(H*.5,H*.19,d);
      if(n.r){watcher(n,f);continue}
      if(mirror&&!n.major&&W<710)continue;
      c.save();c.translate(n.x,n.y);
      const size=Math.min(n.major?1:.6,W/820);
      c.scale(size,size);
      if(mirror){
        c.rotate(n.turn);
        ink('#5e5591','M0 -22L9 -3 -2 20 -7 3Z');
        ink('#0a142d','M0 -21L7 -4 -2 16 -6 2Z');
        ink('#99f5ed','M0 -19L-6 2 -2 12Z');
        c.globalAlpha=f;
        ink('#a69ada','M0 -14L5 -4 -1 12 -4 2Z');
        flare(0,0,8);
      }else{
        // A small sprung knife switch closes as the supply reaches it.
        ink('#0b1415','M-12 -24H11L15 -20V19L10 24H-11L-14 19V-21Z');
        ink('#4a615e','M-12 17V-22H10L13 -19M12 0V20H-10',1.4);
        const live=ease(-60,52,d);
        c.fillStyle='#ba6044';c.fillRect(-6,-16,12,4);
        c.globalAlpha=live;
        c.fillStyle='#d7ffd1';c.fillRect(-6,-16,12,4);
        light(0,-14,27,'#90ffc58a');c.globalAlpha=1;
        c.translate(0,6);c.rotate((1-live)*-.92);
        ink('#8b9a8d','M-3 1L-2 -15H3L3 1Z');ink('#253238','M-6 -12H6V-7H-6Z');
        light(0,0,4,'#dbe4c9');
      }
      c.restore();
    }
    c.restore();
  }

  // These are paths in the source artwork, not decorative progress bars.
  // Letterboxing and captions are excluded before projecting the coordinates.
  function develop(scene,top){
    const {el,kind,rect:b,id,name}=scene;
    if(top+H<b.y-140||top>(scene.base||b.y+b.h)+120)return;
    const u=ease(.88,.43,(b.y+b.h*.32-lead+H*.58)/H);
    const q=clamp((lead-b.y)/b.h);
    if(kind==='glass'||kind==='light'||kind==='apparitions'){
      el.style.setProperty('--arrive',u.toFixed(4));
      el.style.setProperty('--read',q.toFixed(4));
      if(kind==='glass'){
        const frame=el.querySelector('.gdd-frame');
        const glint=clamp((lead-b.y+b.h*.51)/(scene.base-b.y));
        frame.style.setProperty('--pass',glint.toFixed(4));
      }
    }
    if(kind==='film'){
      const ratio=name==='en-02.jpg'?16/9:1.6,w=Math.min(b.w,b.h*ratio),h=w/ratio;
      c.save();c.translate(b.x+(b.w-w)/2,b.y+(b.h-h)/2);c.scale(w/1000,w/1000);
      c.globalCompositeOperation='screen';
      const f=ease(-.15,.27,(lead-b.y)/b.h)*ease(1.44,1,(lead-b.y)/b.h);
      c.globalAlpha=f;
      if(name==='en-01.jpg'){
        // The specimen emerges as the lamp above its tank comes on.
        light(523,99,156,'#89ffb976',.46);
        const lit=c.createLinearGradient(0,99,0,490);
        lit.addColorStop(0,'#b3fdbc45');lit.addColorStop(1,'#39865c02');
        ink(lit,'M478 99L553 99 633 480 389 480Z');
        for(let j=0;j<22;j++){
          const x=392+((j*67)%226)+4*Math.sin(q*4+j),y=183+(j*113%281)-q*43;
          light(x,y,1.2+j%5,'#b8ffc59e');
        }
      }else if(name==='en-02.jpg'){
        const on=ease(.23,.69,q);
        c.globalAlpha=on;
        for(const [x,y] of [[813,398],[945,449]]){
          light(x,y,45,'#edab5188');light(x,y,9,'#ffdf8fcd');
        }
        light(867,285,102,'#6ce7c852',.6);
        c.save();c.translate(865,320);c.rotate(.06);c.scale(.78,.40);
        const pulse=new Path2D('M-76 20H-31L-23 17 -17 23 -8 -12L-2 34 5 20H25L30 13 36 20H80');
        c.beginPath();c.rect(-78,-18,160*on,55);c.clip();c.strokeStyle='#95ebb390';c.lineWidth=2;c.stroke(pulse);
        c.restore();
      }else if(name==='en-03.jpg'){
        light(365+q*57,281,240,'#e8ce8f36',.73);
      }
      c.restore();
    }
    if(id==='en-ev-02'&&kind==='mist'){
      // A torch descends the stair treads, then steadies on the landing.
      c.save();c.globalCompositeOperation='screen';
      c.globalAlpha=ease(0,.53,u)*ease(1.6,.92,(lead-b.y)/b.h);
      const x=b.x+b.w*(.497+(px-.5)*.083),y=b.y+b.h*(.38+.29*u+.04*(py-.5));
      light(x,y,b.w*.36,'#a6dabb28',.82);light(x,y,b.w*.21,'#d5f2cd21');
      c.restore();
    }
    if(id==='br-3-3-2'){
      const w=Math.min(b.w,b.h*16/9),s=w/1000;
      c.save();c.translate(b.x+(b.w-w)/2,b.y+(b.h-562.5*s)/2);c.scale(s,s);
      const steps=[[400,298],[386,265],[411,237],[395,207],[377,194]];
      const t=ease(-.02,.61,(lead-b.y)/b.h)*4;
      let prev=steps[0];
      for(let i=1;i<steps.length;i++){
        const [x,y]=steps[i],p=clamp(t-i+1),X=mix(prev[0],x,p),Y=mix(prev[1],y,p);
        ink('#ff933b','M'+prev+'L'+X+' '+Y,2.3);
        if(t<i){flare(X,Y,4.5);break}
        prev=steps[i];
      }
      if(t>3.1){
        c.globalCompositeOperation='screen';c.globalAlpha=ease(3.1,4,t);
        light(378,193,49,'#ff5e3ca1');flare(382,186,4.5);
      }
      c.restore();
    }
  }
  function run(now){
    frame=0;if(reduced.matches||document.hidden)return;
    if(invalid)build();
    const top=scrollY,target=top+H*.58,dt=Math.min(64,now-(last||now));
    last=now;
    // Instant placement on a jump. Dampen a short wheel notch, never the
    // document. Stop scheduling entirely as soon as the after-light settles.
    if(lead==null||Math.abs(target-lead)>H*.4)lead=target;
    const rate=1-Math.exp(-dt/94);
    lead=mix(lead,target,rate);
    px=mix(px,mouseX,rate);py=mix(py,mouseY,rate);
    c.clearRect(0,0,W,H);
    c.save();c.translate(0,-top);
    for(const scene of art)develop(scene,top);
    signal(top,top+H);
    c.restore();
    if(Math.abs(lead-target)>.35||Math.abs(px-mouseX)+Math.abs(py-mouseY)>.006)queue();
  }
  function queue(){
    if(!frame&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(run);
  }
  function reflow(){invalid=true;lead=null;queue()}
  function configure(){
    if(reduced.matches){
      if(frame)cancelAnimationFrame(frame);
      frame=0;layer.width=1;layer.height=1;
    }else reflow();
  }
  new ResizeObserver(reflow).observe(article);
  for(const name of ['resize','pageshow','visibilitychange'])addEventListener(name,reflow);
  addEventListener('scroll',queue,{passive:true});
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!W||!H||reduced.matches)return;
    mouseX=e.clientX/W;mouseY=e.clientY/H;
    if(mirror?nodes.some(n=>n.r&&Math.abs(lead-n.y)<H*.62):art.some(a=>a.id==='en-ev-02'&&Math.abs(lead-a.rect.y)<H))queue();
  },{passive:true});
  reduced.addEventListener('change',configure);
  article.addEventListener('toggle',reflow,true);
  document.fonts.ready.then(reflow);
  configure();
})();

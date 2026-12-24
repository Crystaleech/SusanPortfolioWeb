// Seven printed planes. Each can carry small animated patches at the same depth.
// The DOM title, description and controls are outside this stack.
window.createDiorama = (scenery, air) => {
  const sky = air.getContext('2d');
  const pool = [], patches = [];
  // Patches are clipped canvases in the painting's original coordinate system.
  // They share the crop and camera transform of their own plane, even on mobile.
  function removePatches(){
    for(const p of patches){p.node.remove();p.node.width=p.node.height=1}
    patches.length=0;
  }
  function fitPatches(){
    if(!patches.length)return;
    const style=getComputedStyle(pool[0]);
    const [ox,oy]=style.objectPosition.split(' ').map(s=>parseFloat(s)/100);
    const w=parseFloat(style.width),h=parseFloat(style.height),s=Math.max(w/1600,h/900);
    const x=parseFloat(style.left)+(w-1600*s)*ox,y=parseFloat(style.top)+(h-900*s)*oy;
    for(const p of patches)Object.assign(p.node.style,{
      left:(x+p.x*s)+'px',top:(y+p.y*s)+'px',width:p.w*s+'px',height:p.h*s+'px'
    });
  }
  function animatePatches(t,phase=1){
    for(const {node,ctx,x,y,w,h,draw} of patches){
      ctx.save();
      ctx.clearRect(0,0,node.width,node.height);
      ctx.scale(node.width/w,node.height/h);ctx.translate(-x,-y);
      ctx.beginPath();draw(ctx,t,phase);ctx.restore();
    }
  }
  let id, active = false, paused = true, frame, previous = 0, seconds = 0;
  let width = 0, height = 0, artHeight = 0, x = 0, y = 0, targetX = 0, targetY = 0;
  let start, touching = false, particles = [], lastAir = 0;
  const clamp = u => Math.max(-1,Math.min(1,u));
  const colors = {zhuguang:'#fff3bc',wonder:'#162b37',court:'#ffe391',moderator:'#fff3ce',milk:'#ffffeb',
    five:'#fffef9',magnets:'#fffdda',sushi:'#ffce80',vere:'#fff1f4',bitter:'#c5dcff',evacuation:'#a3ffde',arrival:'#fffdd4',post:'#ffecae'};
  function seeded(name) {
    let n = [...name].reduce((v,s) => (Math.imul(31,v) + s.charCodeAt(0))>>>0, 113);
    return () => {
      n = (Math.imul(1664525,n) + 1013904223) >>> 0;
      return n / 4294967296;
    };
  }
  function measure(){
    if(!active)return;
    width=air.clientWidth; height=air.clientHeight;artHeight=scenery.clientHeight;
    const ratio=Math.min(1.5,devicePixelRatio);
    air.width=Math.round(width*ratio); air.height=Math.round(height*ratio);
    sky.setTransform(ratio,0,0,ratio,0,0);
    fitPatches();position();
  }
  function paint(){
    const rand=seeded(id);
    removePatches();
    let index=0,after;
    const live=(x,y,w,h,draw,density=0)=>{
      const anchor=pool[index];
      const node=document.createElement('canvas'),pixels=Math.max(density,anchor.width/1600);
      node.className='moving-ink';
      node.width=Math.ceil(w*pixels); node.height=Math.ceil(h*pixels);
      after.after(node); after=node;
      patches.push({node,anchor,ctx:node.getContext('2d'),x,y,w,h,draw});
    };
    const layer=(depth, draw)=>{
      let node=pool[index];
      if (!node) {
        node=document.createElement('canvas');
        node.className='vista';
        node.width=innerWidth<780?1600:1920; node.height=node.width*9/16;
        pool.push(node);
        scenery.append(node);
      }
      after=node;
      const c=node.getContext('2d');
      c.resetTransform();c.clearRect(0,0,node.width,node.height);
      c.save(); c.scale(node.width/1600,node.height/900);
      draw(c); c.restore();
      window.PocketPrint?.(c,depth,id);
      node.dataset.depth=depth;
      index++;
    };
    // The corridor is a still from the Unity build. Move it under the film grain
    // instead of allocating the seven painted layers used by the other scenes.
    if(id!=='evacuation')window.PocketScenes[id]({layer,rand,live});
    while(pool.length>index){
      const retired=pool.pop(); retired.remove(); retired.width=retired.height=1;
    }
    fitPatches();animatePatches(0);
    particles=Array.from({length:id==='wonder'?11:('moderator'===id||id==='bitter'?5:10)},()=>({
      a:rand(), b:rand(), radius:rand(), drift:rand(), phase:rand()*Math.PI*2
    }));
    scenery.dataset.scene=id;
    scenery.getAnimations().forEach(a => a.cancel());
    if (!paused) scenery.animate([{opacity:0},{opacity:1}],{duration:850,easing:'ease-out'});
  }
  function position(){
    const ax=Math.min(49,width*.025), ay=Math.min(28,artHeight*.024);
    if(id==='evacuation')scenery.style.setProperty('--dolly',(-ax*x*.45)+'px,'+(-ay*y*.45)+'px');
    for (const node of pool) {
      const d=Number(node.dataset.depth);
      const dx= -ax*x*d, dy= -ay*y*d;
      node.style.transform='translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0)';
    }
    for(const p of patches)p.node.style.transform=p.anchor.style.transform;
  }
  function motes(){
    sky.clearRect(0,0,width,height);
    const h=artHeight, t=seconds, ash=id==='wonder';
    sky.fillStyle=colors[id];
    for(const dot of particles) {
      const {a,b,radius,drift,phase}=dot;
      const u=(a+(drift+.15)*t*.007)%1;
      const v=((b+(ash?1:-1)*t*(.006+.01*radius))%1+1)%1;
      const dx=u*width - x*width*.022*radius + Math.cos(t*.44+phase)*12;
      const dy=v*h - y*h*.018*radius + Math.sin(t*.78+phase)*7;
      const r=(.38+1.62*radius)*Math.min(1,width/890+.3);
      sky.globalAlpha=(.4+.22*Math.cos(t*1.5+phase))*Math.min(1,v*9,(1-v)*5,u*13,(1-u)*13);
      sky.beginPath();
      if(id==='vere')sky.rect(dx,dy,2*r,2*r);
      else sky.ellipse(dx,dy,r,r*(ash?1:.77),phase+t*.29,0,Math.PI*2);
      sky.fill();
    }
  }
  function tick(now){
    const dt=Math.min(.065,(now-previous)/1000);
    previous=now; seconds+=dt;
    // Once the pointer settles only local scenery moves. No idle camera bob.
    const delta=1-Math.exp(-dt*6.8), u=targetX*.88, v=targetY*.85;
    if(Math.abs(u-x)+Math.abs(v-y)>.0001){
      x+=(u-x)*delta; y+=(v-y)*delta;
      position();
    }
    if(now-lastAir>=39){animatePatches(seconds);motes();lastAir=now}
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!active||document.hidden)return;
    if(paused){
      scenery.getAnimations().forEach(a => a.cancel());
      targetX=targetY=x=y=0; position();
      sky.clearRect(0,0,width,height); return;
    }
    previous=performance.now(); frame=requestAnimationFrame(tick);
  }
  function pointer(e){
    if(!active||paused || (e.pointerType==='touch' && !touching))return;
    if(e.pointerType==='touch' && start){
      targetX=clamp((e.clientX-start.x)/52);
      targetY=clamp((e.clientY-start.y)/72);
    } else {
      targetX=clamp(2*e.clientX/width-1);targetY=clamp(2*e.clientY/height-1);
    }
  }
  const release=()=>{start=null;touching=false;targetX=targetY=0};
  window.addEventListener('pointermove',pointer,{passive:true});
  scenery.parentElement.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'){touching=true; start={x:e.clientX,y:e.clientY}}
  },{passive:true});
  window.addEventListener('pointerup',e=>{if(e.pointerType==='touch')release()},{passive:true});
  window.addEventListener('pointercancel',release);
  window.addEventListener('blur',release);
  document.documentElement.addEventListener('pointerleave',release);
  window.addEventListener('resize',measure);
  document.addEventListener('visibilitychange',sync);
  // Expose the actual plate stack, including inks attached to their parent plane.
  // The principal point and parallax offsets are all in uncropped paper units.
  function pan(c,cx=800,cy=450,zoom=1,px=0,py=0,paintPlane){
    const z=Math.max(1,zoom);
    for(const node of pool){
      const depth=+node.dataset.depth;
      const dx=Math.min(0,Math.max(1600*(1-z),800-(cx-depth*px)*z));
      const dy=Math.min(0,Math.max(900*(1-z),450-(cy-depth*py)*z));
      let replaced=false;
      if(typeof paintPlane==='function'){
        c.save();c.translate(dx,dy);c.scale(z,z);
        replaced=paintPlane(c,depth,node,z);
        c.restore();if(replaced===true)continue;
      }
      if(replaced!=='patches')c.drawImage(node,dx,dy,1600*z,900*z);
      for(const p of patches)if(p.anchor===node)
        c.drawImage(p.node,dx+p.x*z,dy+p.y*z,p.w*z,p.h*z);
    }
  }
  function exposure(){
    const plate=document.createElement('canvas');
    plate.width=1600;plate.height=900;
    pan(plate.getContext('2d'));
    return plate;
  }
  // Match the last frame to the browser's exact object-fit, including portrait crops.
  function framing(){
    const rect=scenery.getBoundingClientRect(),photo=id==='evacuation';
    const css=photo?getComputedStyle(scenery,':before'):getComputedStyle(pool[0]);
    const [ox,oy]=(photo?css.backgroundPosition:css.objectPosition).split(' ').map(n=>parseFloat(n)/100);
    const w=parseFloat(css.width),h=parseFloat(css.height);
    const size=Math.max(w,h*16/9);
    return {w:size,x:rect.left+parseFloat(css.left)+(w-size)*ox,
      y:rect.top+parseFloat(css.top)+(h-size*9/16)*oy};
  }
  // The opening and pointer camera share a timeline. A waving flag or ripple
  // keeps its phase when the HTML title takes over, even after a seek.
  function projectTime(next,force=false,phase=1){
    if(!active||(id!=='wonder'&&!force&&Math.abs(seconds-next)<.032))return;
    seconds=next;
    animatePatches(seconds,phase);
    if(force)motes();
  }
  return { exposure, pan, framing, projectTime, set(world,stop,on) {
    const refresh=world!==id||!active;
    active=on;paused=stop;
    if(!active){
      release();sync();
      for(const node of pool){node.width=node.height=1;node.remove()}
      removePatches();pool.length=0;
      air.width=air.height=1;
      return;
    }
    if(refresh){
      id=world;x=y=seconds=0;release();measure();paint();position();
    }
    if(!refresh&&id==='wonder')animatePatches(seconds);
    sync();
  }};
};

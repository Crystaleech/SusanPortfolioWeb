// Fixed-step platform physics, painted scenery and multi-touch controls shared by the two cartridges.
export function stage({root, zh, tone, detail, exit}, game, build) {
  const T=(cn,en)=>zh?cn:en, mag=game==='magnets', W=1280,H=720;
  const shell=document.createElement('section');
  shell.className='j-game j-'+game;
  root.append(shell);
  shell.innerHTML='<canvas class="j-canvas"></canvas><div class="j-actions"></div><div class="j-dock"></div><div class="j-end" hidden></div>';
  const [canvas,actions,dock,end]=shell.children;
  const caption=document.createElement('p');
  caption.className='j-caption';caption.setAttribute('aria-live','polite');shell.append(caption);
  function hint(line){
    if(line!==caption.textContent)caption.textContent=line
  }
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const portable=()=>matchMedia('(max-aspect-ratio:5/6)').matches;
  const touchMode=()=>matchMedia('(any-pointer:coarse),(max-width:850px)').matches;
  const c=canvas.getContext('2d'), paper=document.createElement('canvas');
  paper.width=1600;paper.height=900;
  const g=paper.getContext('2d');
  let seed=4512;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const live=[];
  window.PocketScenes[game]({
    rand,layer:(z,paint)=>{if(z<.41){g.save();paint(g);g.restore()}},
    live:(x,y,w,h,fn)=>live.push(fn)
  });
  window.PocketPrint?.(g,.27,game);
  const color=mag?'#183851':'#473065', cream='#fff9de';
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function path(d,col,outline,width=2){
    const p=new Path2D(d);
    if(col){c.fillStyle=col;c.fill(p)}
    if(outline){c.lineWidth=width;c.strokeStyle=outline;c.stroke(p)}
  }
  function text(str,x,y,size=20,ink=color,align='center',font='var(--game-font)'){
    c.fillStyle=ink;c.textAlign=align;c.textBaseline='middle';
    c.font='bold '+size+'px '+(font==='var(--game-font)'?'"Trebuchet MS","Microsoft YaHei",sans-serif':font);
    c.fillText(str,x,y);
  }
  function oval(x,y,w,h,col){
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
  }
  function grad(y,y2,...ink){
    const a=c.createLinearGradient(0,y,0,y2);
    ink.forEach((v,i)=>a.addColorStop(i/(ink.length-1),v));return a;
  }
  function place(x,y,draw,s=1,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);draw();c.restore();
  }
  const keys=new Set(),touch=new Map(),parts=[],ac=new AbortController(),opts={signal:ac.signal};
  let complete=false,frame,last=0,acc=0,elapsed=0,run;
  const on=(node,ev,fn)=>node.addEventListener(ev,fn,opts);
  function held(k){
    if(keys.has(k))return true;
    for(const button of touch.values())if(button===k)return true;
    return false
  }
  const clamp=(n,l,r)=>Math.max(l,Math.min(n,r));
  function bind(label,key,parent=actions,title=label){
    const b=document.createElement('button');
    b.type='button';b.textContent=label;b.setAttribute('aria-label',title);b.title=title;
    parent.append(b);
    if(typeof key==='function'){on(b,'click',e=>{if(e.detail)b.blur();key(e)});return b}
    const starts=new Map();
    const drop=e=>{touch.delete(e.pointerId);starts.delete(e.pointerId);b.classList.remove('held')};
    on(b,'pointerdown',e=>{
      e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('held');
      touch.set(e.pointerId,key);starts.set(e.pointerId,e.clientY);press(key)
    });
    // A sliding thumb can jump without releasing its direction.
    on(b,'pointermove',e=>{
      if(!starts.has(e.pointerId)||!['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(key))return;
      if(e.clientY<starts.get(e.pointerId)-20){
        press(key.startsWith('Arrow')?'ArrowUp':'KeyW');starts.delete(e.pointerId)
      }
    });
    for(const event of ['pointercancel','lostpointercapture','pointerup'])on(b,event,drop);
    on(b,'click',e=>{if(e.detail===0)press(key)});
    return b
  }
  function control(group,buttons){
    const host=document.createElement('div');host.className='j-'+group;dock.append(host);
    for(const [txt,k,label] of buttons)bind(txt,k,host,label||txt);
  }
  function press(k){
    if(k==='KeyR')reset();
    else if(!complete)run.press(k);
  }
  function keyboard(e){
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(!['Space','Enter','KeyR','KeyP','KeyW','KeyA','KeyD','ArrowLeft','ArrowUp','ArrowRight'].includes(e.code))return;
    if(e.target.tagName==='BUTTON'&&(e.code==='Enter'||e.code==='Space')&&e.target.matches(':focus-visible'))return;
    e.preventDefault();e.stopPropagation();
    if(e.type==='keydown'){
      keys.add(e.code);if(!e.repeat)press(e.code)
    }else keys.delete(e.code)
  }
  function release(){keys.clear();touch.clear();last=0;shell.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
  function cinematic(yes=true){
    shell.classList.toggle('j-cinema',yes);
    if(yes)release()
  }
  function reset(){
    release();parts.length=0;elapsed=acc=0;complete=false;end.hidden=true;
    cinematic(false);run.reset()
  }
  function dust(x,y,col,n=6,v=90){
    for(let i=0;i<n;i++){
      const t=.28+rand()*.34;
      parts.push({x,y,col,t,life:t,vx:(rand()-.5)*v*2,vy:-rand()*v*1.8,r:rand()*3+1.5})
    }
  }
  function runner(x,floor){return {x,y:floor.y,vx:0,vy:0,face:1,floor,grace:.09,jump:0,step:0,squash:0}}
  function move(p,dt,dir,platforms,span,speed,jump,fx=0,fy=0){
    p.grace=p.floor ? .1 : Math.max(0,p.grace-dt);
    p.squash=Math.max(0,p.squash-dt);
    if(p.floor){p.x+=p.floor.dx||0;p.y=p.floor.y}
    if(dir)p.face=dir;
    const accel=(p.floor?3100:1690)*dt;
    p.vx=clamp(p.vx+clamp(dir*speed-p.vx,-accel,accel)+fx*dt,-550,550);
    if(p.jump>0&&p.grace>0){
      p.vy=-jump;p.jump=p.grace=0;p.floor=null;
      tone(370,.09,.025);dust(p.x,p.y,cream)
    }
    p.jump=Math.max(0,p.jump-dt);
    const start=p.y;
    p.vy=Math.min(1050,p.vy+(1810+fy)*dt);
    p.x=clamp(p.x+p.vx*dt,20,span-20);p.y+=p.vy*dt;
    const old=p.floor;p.floor=null;
    for(const f of platforms){
      if(p.x<f.x-9||p.x>f.x+f.w+9||(start>(f.old??f.y)+.8&&f!==old)||p.y<f.y||p.vy<0)continue;
      p.floor=f;p.y=f.y;
      if(!old&&p.vy>230){dust(p.x,p.y,cream);p.squash=.14;tone(158,.06,.023)}
      p.vy=0;
    }
    if(p.floor)p.step+=p.vx*dt*.06;
  }
  function finish(title,desc){
    complete=true;release();tone(782,.55,.045);
    end.hidden=false;end.replaceChildren();
    const cap=document.createElement('div');end.append(cap);
    for(const [tag,txt] of [['h2',title],['p',desc]]){
      const el=document.createElement(tag);el.textContent=txt;cap.append(el)
    }
    const row=document.createElement('div');cap.append(row);
    bind(T('再玩一次','Replay'),reset,row).focus({preventScroll:true});
    bind(T('设计记录','Design notes'),detail,row);
    bind(T('回到标题','Title'),exit,row)
  }
  function draw(){
    const s=canvas.width/W;c.setTransform(s,0,0,s,0,0);
    c.lineCap='round';c.lineJoin='round';
    const offset=Math.min(64,(run.camera||0)*.011);
    c.save();c.translate(-offset,0);c.scale(.84,.8);
    c.drawImage(paper,0,0);
    for(const fn of live){c.save();fn(c,elapsed,1);c.restore()}
    c.restore();
    run.draw(elapsed);
    for(const p of parts){
      c.globalAlpha=p.t/p.life;
      place(p.x-(run.camera||0),p.y,()=>box(-p.r,-p.r*.7,p.r*2,p.r*1.45,p.col),1,p.t*6);
    }
    c.globalAlpha=1;
  }
  function jumpFrame(now){
    acc+=last?Math.min(.07,(now-last)/1000):0;last=now;
    const dt=1/120;
    while(acc>=dt){
      if(!complete){elapsed+=dt;run.step(dt)}
      for(let i=parts.length-1;i>=0;i--){
        const p=parts[i];p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;
        if(p.t<=0)parts.splice(i,1)
      }
      acc-=dt
    }
    if(!complete)draw();frame=requestAnimationFrame(jumpFrame)
  }
  function resize(){
    const w=clamp(Math.round(canvas.clientWidth*devicePixelRatio/16)*16,960,2048);
    if(canvas.width!==w){canvas.width=w;canvas.height=w*9/16;if(complete)draw()}
  }
  on(window,'keydown',keyboard);on(window,'keyup',keyboard);on(window,'blur',release);
  on(document,'visibilitychange',release);
  on(canvas,'pointerdown',e=>{
    const r=canvas.getBoundingClientRect();
    if(!complete)run.click?.((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)
  });
  on(caption,'pointerdown',()=>run.click?.(-1,-1));
  bind('↻','KeyR',actions,T('重新开始 (R)','Restart (R)'));
  run=build({c,T,tone,cinematic,reduce,hint,portable,touchMode,box,path,oval,grad,place,text,color,cream,rand,held,clamp,bind,control,runner,move,dust,finish,actions,shell,on});
  const observer=new ResizeObserver(resize);observer.observe(canvas);
  resize();reset();frame=requestAnimationFrame(jumpFrame);
  return ()=>{ac.abort();observer.disconnect();cancelAnimationFrame(frame);shell.remove();paper.width=canvas.width=1}
}

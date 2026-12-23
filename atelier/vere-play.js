// A short playable interpretation of Vere's falling interface.
(() => {
  window.mountVere = function(view,zh,game){
    const L=(a,b)=>zh?a:b;
    view.innerHTML=`<section class="vere-run">
      <canvas aria-label="${L('跳上坠落的界面，抵达裂口','Jump onto the fallen interface and reach the rift')}"></canvas>
      <div class="vr-foot"><span class="vr-keys"><kbd>A</kbd> <kbd>D</kbd> ${L('移动','Move')}　 <kbd>SPACE</kbd> ${L('跳跃','Jump')}</span>
        <span class="vr-goal">${L('跳上坠落的界面，进入裂口 →','Jump on fallen UI to enter the rift →')}</span></div>
      <div class="vr-pad"><button data-dir="left" aria-label="${L('向左','Left')}">◀</button><button data-dir="right" aria-label="${L('向右','Right')}">▶</button><button data-dir="jump" aria-label="${L('跳跃','Jump')}">▲</button></div>
      <div class="vr-end" hidden><strong>${L('已穿越裂口','RIFT CROSSED')}</strong><button>${L('重新开始','Replay')}</button></div>
    </section>`;
    const root=view.firstElementChild, canvas=root.querySelector('canvas'), ctx=canvas.getContext('2d');
    const end=root.querySelector('.vr-end'),pad=root.querySelector('.vr-pad'),foot=root.querySelector('.vr-foot');
    const handler=new AbortController(), on=(el,key,fn)=>el.addEventListener(key,fn,{signal:handler.signal});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('still');
    const keys=new Map(), clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
    const town=new Image(), hero=new Image();
    town.src='../Vere/Screenshot (86).png';hero.src='../Vere/Screenshot (88).png';
    const silhouette=new Path2D('M15 42 Q22 40 27 29 Q39 12 54 20 Q62 21 68 40 L58 47 L59 54 L54 61 L45 62 L49 70 L51 97 L47 101 L46 115 L54 126 L53 129 L31 129 L32 113 L38 102 L28 98 L36 81 L35 65 L41 61 L38 56 Q25 54 15 42Z');
    let t,x,y,vx,vy,standing,coyote,queue,face,cam,win,fall,raf,last=0,safe;
    const floor=[
      {l:-100,r:326,h:584},
      {l:430,r:676,h:500},
      {l:780,r:892,h:411},
      {l:1000,r:1270,h:488},
      {l:1375,r:1800,h:400}
    ];
    const reset=()=>{
      t=0;x=150;y=584;vx=vy=cam=win=fall=queue=safe=0;standing=0;coyote=.1;face=1;
      floor.forEach(p=>{p.dropAt=null});
      end.hidden=true;pad.hidden=foot.hidden=false;clearKeys();
    };
    const clearKeys=()=>{keys.clear();pad.querySelectorAll('button').forEach(b=>b.classList.remove('vr-hot'))};
    reset();
    const controls={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'jump',KeyW:'jump',ArrowUp:'jump'};
    const push=(id,dir)=>{keys.set(id,dir);if(dir==='jump')queue=.14};
    on(window,'keydown',e=>{
      if(!controls[e.code]||e.metaKey||e.ctrlKey||e.altKey||!end.hidden)return;
      e.preventDefault();if(!e.repeat)push(e.code,controls[e.code]);
    });
    on(window,'keyup',e=>keys.delete(e.code));on(window,'blur',clearKeys);
    on(end.querySelector('button'),'click',reset);
    pad.querySelectorAll('button').forEach(b=>{
      on(b,'pointerdown',e=>{
        e.preventDefault();b.setPointerCapture(e.pointerId);
        b.classList.add('vr-hot');push(e.pointerId,b.dataset.dir);
      });
      on(b,'lostpointercapture',e=>{keys.delete(e.pointerId);b.classList.remove('vr-hot')});
    });
    let W=1600,H=850,scale=1;
    function resize(){
      const {width:w,height:h}=root.getBoundingClientRect();
      if(!w||!h)return;
      const dpr=Math.min(2,devicePixelRatio);
      canvas.width=w*dpr;canvas.height=h*dpr;
      H=clamp(1630*h/w,760,1030);W=H*w/h;
      scale=canvas.height/H;
    }
    const observer=new ResizeObserver(resize);observer.observe(root);resize();
    function step(dt){
      t+=dt;
      for(const [i,p] of floor.entries()){
        const from=[584,104,66,125,400][i];
        // At first the UI is still attached to the sky. Each piece drops as you approach.
        if(p.dropAt===null && (i===1?t>.54:x>[0,0,330,678,0][i]))p.dropAt=t;
        const progress=reduced?1:p.dropAt===null?0:clamp((t-p.dropAt)/.47,0,1);
        p.y=from+(p.h-from)*progress**2;
        if(!reduced&&progress>0&&progress<1)p.y=Math.round(p.y);
      }
      if(win){
        win+=dt;if(win>.55&&end.hidden){end.hidden=false;pad.hidden=foot.hidden=true;end.querySelector('button').focus({preventScroll:true})}
        return;
      }
      const held=[...keys.values()],dir=Number(held.includes('right'))-Number(held.includes('left'));
      if(dir)face=dir;
      vx+=clamp(336*dir-vx,-2700*dt,2700*dt);
      if(standing>=0)coyote=.102;
      if(queue>0&&coyote>0){vy=-791;coyote=0;queue=0;standing=-1}
      coyote-=dt;queue-=dt;
      const prev=y;
      x=clamp(x+vx*dt,25,1725);vy+=1790*dt;y+=vy*dt;
      standing=-1;
      if(vy>=0)floor.forEach((p,i)=>{
        if(x>=p.l-8&&x<=p.r+8&&prev<=p.y+.1&&y>=p.y&&p.y===p.h){
          standing=safe=i;vy=0;y=p.y;
        }
      });
      if(y>H+50){const p=floor[safe];x=safe?(p.l+p.r)/2:150;y=p.h;standing=safe;vy=vx=queue=0;fall=.24}
      fall-=dt;
      cam+=((W>1760?(1760-W)*.5:clamp(x-W*.32,0,1760-W))-cam)*Math.min(dt*9,1);
      if(x>1500&&Math.abs(y-360)<112)win=.001;
    }
    const rect=(a,b,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(a,b,w,h)};
    function box(a,b,w,h,bg){
      rect(a+4,b+6,w,h,'#0f1328');rect(a,b,w,h,'#ecf0f8');rect(a+3,b+3,w-6,h-6,bg)
    }
    const letter=(label,a,b,size,c)=>{ctx.fillStyle=c;ctx.font='bold '+size+'px monospace';ctx.fillText(label,a,b)};
    function scenery(){
      const bgw=Math.max(W+80,1910), bgh=Math.max(610,bgw*.35);
      ctx.save();
      ctx.globalAlpha=1;
      if(town.naturalWidth){
        ctx.drawImage(town,0,0,2560,880,-Math.max(0,cam)*.14,610-bgh,bgw,bgh);
      }
      const fade=ctx.createLinearGradient(0,0,0,610);
      fade.addColorStop(0,'#17111e17');fade.addColorStop(.4,'#24183011');fade.addColorStop(.78,'#24162ab8');fade.addColorStop(1,'#111223');
      rect(0,0,W,H,fade);rect(0,0,W,H,'rgba(20,24,68,'+.35*clamp((x-500)/870,0,1)+')');
      ctx.restore();
      // A few pixels are already detaching from the town at the bottom edge of the screen.
      const phase=reduced?0:t;
      for(let i=0;i<65;i++){
        const u=Math.sin(i*971)*.5+.5;
        const a=(Math.cos(i*311)*.5+.5)*W;
        const b=H-((u*(H-525)+phase*(6+u*13))%(H-525));
        rect(a,b,i%8===2?32:3+4*u,3+4*u,i%3===0?'#e5b2b51c':'#a368990f')
      }
    }
    function ground(p,i){
      ctx.save();ctx.translate(p.l,p.y);
      const w=p.r-p.l;
      if(i===0||i===4){
        const span=H-p.y+100;
        rect(0,0,w,span,'#151328');
        // Fragmented edges on the vertical walls, fading into the void.
        for(let j=0;j<22;j++){
          const amount=3+(Math.sin(j*71)+1)*9;
          const a=i===0?w-2:2-amount;
          rect(a,j*22+50,amount,11+(j%4)*3,'#19162a');
          if(j%3===0)rect(i===0?w+amount+5:-amount-12,j*22+56,6,6,'#493243');
        }
        for(let r=0;r<8;r++) for(let j=0;j<9;j++){
          const a=j*60+(r%2?-25:0);
          if(a>=w)continue;
          rect(Math.max(0,a),r*31,Math.min(w,a+58)-Math.max(a,0),29,'rgba(153,94,75,'+Math.max(0,(.77-r*.115)*(.8+.2*Math.sin(j*14+r*9)))+')');
        }
        rect(-4,0,w+8,19,'#56302d');rect(-4,0,w+8,12,'#c78042');rect(-4,0,w+8,4,'#ffcc86');
        for(let j=35;j<w;j+=55)rect(j,0,3,12,'#764534');
      }else if(i===1){
        box(0,0,w,38,'#381832');
        rect(6,7,w-20,23,'#b73843');rect(6,7,w-20,6,'#ff8a63');
        letter('HP',15,27,23,'#ffeed0');letter('♥',w-39,32,39,'#ffeddf');
      }else if(i===2){
        box(0,0,w,76,'#2b354a');
        for(const a of [36,63])rect(a,17,13,42,'#eff5fd')
      }else{
        box(0,0,w,82,'#36538c');rect(6,26,w-12,50,'#e9e7e6');
        letter('— □ ×',w-68,20,18,'white');letter('● ▶',10,19,15,'white');
        letter(L('这里……出了什么问题？','Something is wrong.'),15,59,20,'#181830')
      }
      ctx.restore();
    }
    function rift(){
      ctx.save();ctx.translate(1562,318);
      const time=reduced?0:t;
      for(let i=0;i<75;i++){
        const u=Math.sin(i*37.2+1),v=Math.cos(i*12);
        const a=116*u,b=132*v;
        rect(a,b,3+8*Math.abs(v),3,i%3?'#1e1421':'#e8dee4');
      }
      for(let j=0;j<3;j++){
        ctx.save();ctx.translate([5,-5,0][j],0);ctx.beginPath();
        for(let i=0;i<105;i++){
          const a=i/105*Math.PI*2,r=68+Math.sin(i*17)*9+Math.sin(i*13+time*2)*6+(i%9===0?47:0);
          ctx.lineTo(Math.cos(a)*r*.92,Math.sin(a)*r*1.31)
        }
        ctx.closePath();ctx.fillStyle=['#99163c','#34a3a6','#06040d'][j];ctx.fill();ctx.restore()
      }
      for(let i=0;i<19;i++)rect(Math.sin(i*8+time)*87,i*8-80,26,2,i%3?'#050516':'#756089');
      letter('▶',-13,12,35,'#faf5dd');ctx.restore()
    }
    function drawPlayer(){
      ctx.save();ctx.translate(x,y);
      if(standing>=0){ctx.fillStyle='#130f204d';ctx.beginPath();ctx.ellipse(0,0,26,5,0,0,7);ctx.fill()}
      const run=standing>=0&&Math.abs(vx)>30;
      ctx.translate(0,run?-Math.abs(Math.sin(t*14))*6:0);ctx.scale(face,1);
      if(run)ctx.rotate(.06*Math.sin(t*14));
      if(win)ctx.scale(Math.max(0,1-win*3),Math.max(0,1-win*3));
      ctx.translate(-30,-87);ctx.scale(.67,.67);
      if(hero.naturalWidth){
        ctx.save();ctx.strokeStyle='#3c2137';ctx.lineWidth=3;ctx.stroke(silhouette);
        ctx.clip(silhouette);ctx.drawImage(hero,1230,900,84,132,0,0,84,132);ctx.restore();
      }
      rect(4,-19,80,11,'#201229');rect(7,-16,74,5,'#ff3a47');
      ctx.restore()
    }
    function render(){
      ctx.setTransform(scale,0,0,scale,0,0);
      ctx.imageSmoothingEnabled=false;scenery();
      ctx.save();ctx.translate(-cam,0);floor.forEach(ground);rift();drawPlayer();ctx.restore();
      if(!reduced&&x>460){
        for(let i=0;i<6;i++){
          const k=Math.floor(t*4)+i*45;
          const a=(.5+.48*Math.sin(k*9))*W,b=(.5+.41*Math.sin(k*21))*H;
          rect(a,b,24+120*Math.abs(Math.cos(k)),3+i%3,i%2?'#00072544':'#ff57932e')
          if(x>780&&b<565&&i<3){
            const y0=Math.round(b*scale);
            ctx.drawImage(canvas,0,y0,canvas.width,7,(i-1)*11,b,W,7/scale)
          }
        }
      }
      if(fall>0)rect(0,0,W,H,'rgba(18,9,27,'+fall*2+')');
    }
    function loop(stamp){
      let dt=Math.min(.06,(stamp-last)/1000);last=stamp;
      do{step(Math.min(dt,1/120));dt-=1/120}while(dt>0);
      render();raf=requestAnimationFrame(loop)
    }
    raf=requestAnimationFrame(loop);
    return ()=>{cancelAnimationFrame(raf);handler.abort();observer.disconnect();root.remove()}
  }
})();


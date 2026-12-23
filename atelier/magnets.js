/* A small, illustrative platforming vignette. Distances here use logical
   screen pixels, independent of the original Unity tuning. */
window.mountMagnets = function (root, zh) {
  const t = (en, cn) => zh ? cn : en;
  const signal = new AbortController();
  const bind = (node, type, fn) => node.addEventListener(type, fn, {signal: signal.signal});
  const find = selector => root.querySelector(selector);
  const wordmark=window.mountMagnets.wordmark;
  const heart = '<svg class="mg-heart" viewBox="0 0 22 20" aria-hidden="true"><path fill="#fb8590" stroke="#213e57" stroke-linejoin="round" stroke-width="2" d="M10 18 Q-3 8 3 3 Q7 0 11 5 Q19 -2 20 6 Q21 10 10 18Z"/></svg>';
  const arrow = '<svg viewBox="0 0 22 18" aria-hidden="true"><path stroke="currentColor" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" d="M2 10Q11 9 20 9 M12 2L20 9L13 16"/></svg>';
  const hint = t('Move the pink magnet closer to launch its partner.', '让粉色磁铁靠近，把同伴弹过山谷。');
  root.innerHTML = `
    <section class="mg-world" lang="${zh ? 'zh' : 'en'}">
      <div class="mg-sky">
        <div class="mg-intro">
          <div class="mg-kicker">${heart}ArtCenter Game Jam &nbsp; 2025 &nbsp; / &nbsp; ${t('42 HRS', '42 小时')}${heart}</div>
          <h1 class="mg-logo" aria-label="${t('One Inch Away','一寸之遥')}">${zh ? '<span>一寸之遥</span>' : wordmark}</h1>
          <p>${t('Two magnets want a hug. Their only power is pushing each other away.', '两块磁铁想要一个拥抱，可它们唯一的能力是把对方推开。')}</p>
        </div>
        <div class="mg-scene">
          <canvas tabindex="0" role="group" aria-label="${t('Repulsion demo. Use the left and right arrows, or drag the pink magnet.', '斥力演示。使用左右方向键，或拖动粉色磁铁。')}"></canvas>
        </div>
      </div>
      <div class="mg-bottom">
        <div class="mg-controls">
          <div class="mg-dpad">
            <button type="button" data-step="-1" aria-label="${t('Move left', '向左移动')}">${arrow}</button>
            <button type="button" data-step="1" aria-label="${t('Move right', '向右移动')}">${arrow}</button>
          </div>
          <div class="mg-help">
            <strong>${t('Repulsion demo', '斥力演示')}</strong>
            <div aria-live="polite" class="mg-hint">${hint}</div>
          </div>
          <button type="button" class="mg-reset" aria-label="${t('Reset demo', '重置演示')}" title="${t('Reset demo', '重置演示')}">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2 2v5h5M2 7a6 6 0 1 1 1 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>
          </button>
        </div>
        <div class="mg-credits">
          <div class="mg-bio">
            <h2>${t('Associate Director &amp; Gameplay Developer', '副导演 · 玩法开发')}</h2>
            <p>${t('I programmed movement, magnetic repulsion and level interactions in Unity. I tuned the push so that one player’s position changes where the other can land.', '我在 Unity 中实现了移动、磁力排斥和关卡交互。通过调整推力，让一名玩家的站位改变另一名玩家的落点。')}</p>
          </div>
          <div class="mg-links">
            <a href="../one-inches-away.html?lang=${zh ? 'zh' : 'en'}">${t('Case study', '设计详解')}${arrow}</a>
            <a href="https://fhwang.itch.io/one-inch-away" target="_blank" rel="noopener">${t('Game on itch.io', 'itch.io 下载')}${arrow}</a>
          </div>
        </div>
      </div>
    </section>`;
  const canvas = find('.mg-scene canvas'), g = canvas.getContext('2d');
  const stage = find('.mg-scene'), help = find('.mg-hint');
  const reduce = { get matches(){return document.body.classList.contains('still')} };
  const base = document.createElement('canvas'), bg = base.getContext('2d');
  const ink = '#213e57', paper = '#fbf9ec', yellow = '#ffda7f';
  const coral = '#fb8590', lake = '#59c5df', grass = '#96c9a1';
  const floor = 116;
  let width, mid, frame, time = 0, last = 0;
  let pink, blue, launch, won, dir = 0, target = null, sparks = [];

  // Bézier silhouettes use the same coordinates as the motion model.
  const shapes = new Map();
  function mark(c, d, fill, stroke = ink, pen = 1.35) {
    if (!shapes.has(d)) shapes.set(d,new Path2D(d));
    const p = shapes.get(d);
    if (fill) {c.fillStyle = fill; c.fill(p);}
    if (stroke) {c.lineWidth = pen; c.strokeStyle = stroke; c.stroke(p);}
  }
  function dot(c,x,y,rx,ry,color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    c.fill();
  }
  function gleam(c,x,y,r,fill) {
    c.save();c.translate(x,y);c.scale(r,r);
    mark(c,'M0 -1 Q.08 -.12 .84 .02 Q.16 .12 0 1 Q-.1 .15 -.82 0 Q-.15 -.1 0 -1Z',fill,null);
    c.restore();
  }
  function tuft(x,y,scale) {
    bg.save();bg.translate(x,y);bg.scale(scale,Math.abs(scale));
    mark(bg,'M-7 0Q-9 -4 -13 -6Q-5 -6 -3 -2Q-7 -9 -4 -13Q1 -10 1 -3Q4 -10 10 -9Q8 -2 4 0',grass,ink,1.15);
    mark(bg,'M-7 1L-2 -.3L4 .5L7 1Z',ink,null);
    bg.restore();
  }
  function ledge(sign) {
    bg.save();
    bg.translate(sign===1 ? 18 : 65, floor);
    bg.scale(sign,1);
    bg.fillStyle=ink;
    bg.fillRect(-mid-80,7,mid+64,44);
    mark(bg,'M-19 6 Q-6 4 -3 6 L-5 18 L-3 24 L-8 34 L-7 45 H-21Z',ink,null);
    mark(bg,'M-25 10 Q-23 20 -26 24 L-22 24 L-25 32 L-19 26 L-18 12Z M-8 17L-10 30L-7 25Z','#3c6075',null);
    bg.fillStyle=grass;
    bg.fillRect(-mid-80,0,mid+26,9);
    bg.fillStyle=ink;
    bg.fillRect(-mid-80,-.7,mid+26,1.5);
    mark(bg,'M-56 0Q-27 -.7 -4 -.2 Q1 -.1 .8 4.2 Q1.8 11 -4 10 L-13 9.5 Q-15 14 -19 12.5 Q-24 10 -30 10 L-56 9',grass,ink,1.5);
    mark(bg,'M-51 1 L-27 .6 L-7 1.5 Q-3 1.4 -2 2.4 L-32 2.2Z',paper,null);
    mark(bg,'M-42 8 Q-38 6 -33 7 M-10 6L-6 4 M-9 8L-5 6',null,ink,.56);
    bg.restore();
  }
  function backdrop() {
    const {clientWidth:w,clientHeight:h} = stage;
    if (!w || !h) return;
    const ratio = Math.min(window.devicePixelRatio||1,2);
    width = Math.max(322,160*w/h);
    mid = width/2;
    canvas.width = base.width = Math.round(w*ratio);
    canvas.height = base.height = Math.round(h*ratio);
    for(const c of [bg,g]) {
      c.lineCap='round';c.lineJoin='round';
      c.setTransform(canvas.width/width,0,0,canvas.height/160,canvas.width/2,0);
    }
    // Off-centre paper cutouts create depth without drawing a landscape.
    bg.save();
    bg.scale(width/500,1);
    mark(bg,'M-250 48 Q-210 25 -160 62 C-83 108 -19 82 29 92 Q185 118 250 61V160H-250Z','#d9ede6',null);
    mark(bg,'M-250 104 Q-145 66 -39 113 T250 75 V160 H-250Z','#aacdd7',null);
    mark(bg,'M-250 129 Q-86 97 73 142 Q182 158 250 90V160H-250Z','#749eb2',null);
    bg.restore();
    ledge(1);ledge(-1);
    tuft(-147,floor,-.77);tuft(144,floor,.94);tuft(77,floor,.47);
    if(mid>203) {tuft(196,floor,-.61);tuft(-190,floor,.94);}
    // This static arc previews the direction of the jump.
    bg.save();
    bg.setLineDash([1.4,4.2]);
    mark(bg,'M13 85 C31 57 72 53 91 80',null,'#396880',1.15);
    bg.restore();
    mark(bg,'M83 77 L89.5 78.3 L89.3 71.5 L93 82.8Z',ink,null);
    draw();
  }
  function magnet(x,y,red,moving) {
    const progress = !won&&launch?Math.sin(launch*Math.PI):0;
    const motion = reduce.matches?0:1;
    const lift = moving ? Math.abs(Math.sin(time*13))*2.3*motion : 0;
    g.save();
    g.translate(x+(red?-3:3),y-17-lift);
    g.scale(red?1:-1,1);
    g.rotate((red ? .1 : .075) + motion*(Math.sin(time*2+(red?0:1))*.037 + (red && moving ? .085 : 0) + (red?0:progress*.6)));
    const shell = 'M13.6 -14.5 L-1 -14.8 C-21.9 -15.5 -22 15.3 -1.8 15.2 L13.2 15 L13.6 5.8 L-.6 5.9 C-9.9 6 -9.8 -6.4 -.3 -6.2 L13.7 -6Z';
    mark(g,shell,red?coral:lake,ink,1.65);
    mark(g,'M-16.3 -1.7 Q-14.6 11.5 -2 11.5 L13.1 11.5 L13.1 14.6 L-1.8 14.7 Q-16 14 -16.3 -1.7 M-6.8 1 Q-8 -9 -.9 -9.7 L12 -9.3 L13 -6.5 L-1 -6.5 Q-6 -6.6 -6.8 1','#213e5745',null);
    mark(g,'M-13 -5 Q-9 -13 -2 -12 L3 -12 L-3 -11 Q-9 -10 -13 -5Z',paper,null);
    mark(g,'M6 -14.8 L14 -14.6 L13.7 -6 L6.1 -6.2Z M6 5.9 L13.6 5.8 L13.4 15 L5.7 15Z',paper,ink,1.15);
    mark(g,'M6.8 -9 L13.2 -9.1 L13 -6.6 L6.9 -6.7 Z M6.7 11.5 L13 11.6 L12.8 14.5 L6.5 14.4Z','#aacdd7',null);
    mark(g,'M-11 4L-13 5.5 M-10 5.4L-12.3 7 M-9 6.6L-11 8',null,ink,.65);
    mark(g,shell,null,ink,1.6);
    if(red&&!launch) {
      mark(g,'M-22 -6 L-30 -10 L-26 -6Z M-24 0Q-33 -2 -36 .3 L-33 1Z M-22 5 L-29 7 L-29 9Z',ink,null);
    }
    g.restore();
  }
  function field() {
    if(launch) return;
    const center = (pink+blue.x)*.5;
    const distance = blue.x-pink;
    const power = 1-Math.min(1,(distance-27)/75);
    g.save();
    g.translate(center,floor-17);
    for(const sign of [-1,1]) {
      g.save();
      g.scale(sign,1);
      g.translate(-(distance-22)*.5,0);
      for(let i=0;i<3;i++) {
        const phase = ((time*(.57+power*.37)+i/3)%1);
        g.save();
        g.globalAlpha = .18+.74*Math.sin(Math.PI*phase);
        g.scale(Math.max(1,(distance-24)*.5)*(.28+phase*.64)/6,.82+phase*.44);
        mark(g,'M0 -14 C7 -9 7 9 0 14',null,sign===1?'#c94a68':'#19769b',Math.min(2,.75+18/distance));
        g.restore();
      }
      g.restore();
    }
    g.translate(0,-23-2*Math.sin(time*2.4));
    g.rotate(-.1);
    g.scale(.9+power*.3,.9+power*.3);
    mark(g,'M0 5 C-3 2 -9 -2 -6 -5 Q-3 -8 .2 -4 C4 -9 9 -5 6 -1 Q4 2 0 5Z',coral,ink,1.1);
    g.restore();
  }
  function key() {
    const y = floor-(won?55:32)+Math.sin(time*3)*2;
    g.save();
    g.translate(108,y);
    g.rotate(-.65+Math.sin(time*2.5)*.07);
    mark(g,'M.4 -3 Q-2 -10 -9 -9 C-21 -8 -19 9 -8 8 Q-2 8 0 3 H5 V6.5 L9 6 V3 H11 V8 L16 8 L16 -3 Z',yellow,ink,1.6);
    dot(g,-8.2,-.45,4,4,ink);dot(g,-8.2,-.45,2.7,2.7,paper);
    mark(g,'M-14 -3Q-12 -7 -9 -6.5 M1 -1L12 -1',null,paper,1);
    g.restore();
    gleam(g,97,y-15,3+Math.cos(time*4),ink);
    gleam(g,129,y-5,2.5+Math.sin(time*3),ink);
  }
  function reset() {
    pink = -82; blue = {x:-3,y:floor}; launch = 0; won = false;
    dir = 0; target = null; sparks = [];
    help.textContent = hint;
    if(width) draw();
  }
  function tick(dt) {
    if(!reduce.matches) time += dt;
    if(!won && !launch) {
      if(target!==null){
        const dif = target-pink;
        pink += Math.sign(dif)*Math.min(Math.abs(dif), dt*117);
        if (Math.abs(dif)<.5) target=null;
      } else pink += dir * dt * 96;
      pink = Math.max(-126, Math.min(-30,pink));
      if(pink>=-30) {
        launch = .001; dir=0; target=null;
      }
    }
    if(launch && !won) {
      launch += dt * (reduce.matches ? 5 : 1.2);
      const t = Math.min(1,launch);
      blue.x = -3 + t*111;
      blue.y = floor - (reduce.matches ? 0 : 4*36*t*(1-t));
      if(t===1) {
        won = true;
        help.textContent = zh ? '拿到钥匙了！按重置再来一次。' : 'Key collected! Reset to play again.';
        if(!reduce.matches) for(let i=0;i<24;i++) {
          const a = Math.PI*2*i/24;
          sparks.push({x:108, y:floor-22, dx:Math.cos(a)*48, dy:Math.sin(a)*56-30, age:0});
        }
      }
    }
    for(const s of sparks) {s.age+=dt; s.x+=s.dx*dt; s.y+=s.dy*dt; s.dy+=115*dt;}
    sparks = sparks.filter(s=>s.age<.75);
  }
  function draw() {
    if (!width) return;
    g.clearRect(-mid,0,width,160);
    g.drawImage(base,-mid,0,width,160);
    dot(g,pink-4,floor,18,2.4,'#213e5738');
    if(!launch||won) dot(g,blue.x+3,floor,17,2.5,'#213e5738');
    if(!won && launch && !reduce.matches) {
      for(let i=1;i<6;i++) {
        const t=launch-.047*i;
        if(t>0) gleam(g,111*t,floor-18-144*t*(1-t),5-.7*i,i%2?paper:yellow);
      }
    }
    field();
    magnet(pink,floor,true,!!dir||target!==null);
    magnet(blue.x,blue.y,false,false);
    key();
    for(const s of sparks) gleam(g,s.x,s.y,3*(.8-s.age),s.dx>0?paper:yellow);
  }
  function animate(ms) {
    const dt = Math.min(.05,(ms-last)/1000);
    if (dt>=.016) {
      last=ms;
      if(!reduce.matches || dir || target!==null || (launch && !won)) {
        tick(dt); draw();
      }
    }
    frame=requestAnimationFrame(animate);
  }
  function walk(event) {
    if(launch) return;
    const bounds = canvas.getBoundingClientRect();
    target = Math.max(-126,Math.min(-30,(event.clientX-bounds.left)*width/bounds.width-mid));
    dir=0;
  }
  bind(canvas,'pointerdown',event=>{
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(event.pointerId);
    walk(event);
  });
  bind(canvas,'pointermove',event=>{if(canvas.hasPointerCapture(event.pointerId)) walk(event);});
  const move = n => {
    if(launch) return;
    dir = n;
    target = null;
  };
  const stop = () => {
    if(dir && !launch) tick(.001);
    dir=0;
    draw();
  };
  for(const btn of root.querySelectorAll('[data-step]')) {
    const n = Number(btn.dataset.step);
    bind(btn,'pointerdown',e=>{btn.setPointerCapture(e.pointerId);move(n);});
    bind(btn,'lostpointercapture',stop);
    bind(btn,'click',()=>{if(!launch) target=Math.max(-126,Math.min(-30,(target ?? pink)+n*18));});
  }
  bind(find('.mg-world'),'keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();e.stopPropagation();
    if(!dir && !e.repeat && !launch) pink = Math.max(-126, Math.min(-30, pink + (e.key==='ArrowRight' ? 8 : -8)));
    move(e.key==='ArrowRight'?1:-1);
  });
  bind(window,'keyup',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))stop();});
  bind(window,'blur',stop);
  bind(find('.mg-world'),'focusout',e=>{if(!root.contains(e.relatedTarget)) stop();});
  bind(find('.mg-reset'),'click',reset);
  reset(); backdrop();
  const observer = new ResizeObserver(backdrop);
  observer.observe(stage);
  frame=requestAnimationFrame(animate);
  return () => {cancelAnimationFrame(frame); observer.disconnect(); signal.abort();};
};


// A shared hand-lettered title. The shapes have a single baseline
// with small shifts between letters to keep the original 8:1 lockup.
window.mountMagnets.wordmark = (() => {
  const letters = [
    'M26 13C2 11 -2 65 25 62C48 61 50 9 26 13Z',
    'M62 61L64 13Q80 38 95 60L97 11',
    'M150 14L119 13L117 60L149 60M119 37L144 36',
    'M193 14L217 13 M205 14L204 61 M192 61L216 60',
    'M238 60L239 11L270 59L272 13',
    'M326 20C315 2 291 14 292 39C293 60 311 69 325 54',
    'M347 12L345 59M379 13L378 61M348 36L378 35',
    'M422 61L442 13L459 61M431 46L453 45',
    'M471 11L482 60L497 32L509 60L521 12',
    'M533 60L551 12L570 59M541 45L564 44',
    'M583 13L601 37L619 11M601 37L600 60'
  ].join('');
  return '<svg viewBox="-6 -1 640 81" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">'+
    '<path d="'+letters+'" transform="translate(0,5)" stroke="#213e57" stroke-width="19"/>'+
    '<path d="'+letters+'" transform="translate(0,5)" stroke="#fb8590" stroke-width="13"/>'+
    '<path d="'+letters+'" stroke="#213e57" stroke-width="18.5"/>'+
    '<path d="'+letters+'" stroke="#ffefb9" stroke-width="12"/></g></svg>';
})();


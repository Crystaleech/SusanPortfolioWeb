/* The red and blue pennants from the title, now at the bend in the river.
   The little boats repel each other. Only their wakes meet. */
(() => {
  'use strict';
  window.MagnetDusk = host => {
    const scene = document.createElement('div');
    scene.className = 'sp-dusk';
    scene.setAttribute('aria-hidden', 'true');
    function layer() {
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 800;
      scene.append(canvas);
      return canvas.getContext('2d');
    }
    const land = layer(), lake = layer();
    if (!land || !lake) return;
    host.prepend(scene);
    const {sin, cos, PI} = Math;
    let seed = 4242;
    function rand() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    function fill(c, ink, path) {
      c.fillStyle = ink;
      c.fill(new Path2D(path));
    }
    function oval(c, ink, x, y, rx, ry) {
      c.fillStyle = ink;
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, PI*2);
      c.fill();
    }
    function wash(top, bottom, stops) {
      const g = land.createLinearGradient(0, top, 0, bottom);
      for (const [pos,ink] of stops) g.addColorStop(pos, ink);
      land.fillStyle = g;
      land.fillRect(0, top, 1600, bottom-top);
    }
    function light(x, y, width, height, color) {
      land.save();
      land.translate(x,y);
      land.scale(width,height);
      const g = land.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
      land.fillStyle=g;
      land.fillRect(-1,-1,2,2);
      land.restore();
    }
    function pine(x,y,h,ink) {
      land.fillStyle = ink;
      land.beginPath();
      for (const side of [-1,1]) {
        land.moveTo(x,y-h);
        for (let i=1; i<=12; i++) {
          const l=i*h/12, w=side*l*(.12+rand()*.105);
          land.lineTo(x+w*.52, y-h+l-h*.052);
          land.lineTo(x+w, y-h+l);
          land.lineTo(x+w*.35, y-h+l-h*.012);
        }
        land.lineTo(x,y);
      }
      land.fill();
    }
    function ridge(points, ink, rough, trees=0) {
      const rim = new Path2D();
      rim.moveTo(points[0],384);
      for(let i=2;i<points.length;i+=2) {
        const [x0,y0,x1,y1] = points.slice(i-2,i+2);
        for(let x=x0;x<x1;x+=2+rand()*2) {
          const y=y0+(y1-y0)*(x-x0)/(x1-x0)+rough*(.3*sin(x*.19)+rand()-.5);
          rim.lineTo(x,y);
          if (trees) pine(x,y+4,4+trees*(.23+rand()*.77),ink);
        }
      }
      rim.lineTo(points.at(-2),384);
      land.fillStyle=ink;
      land.fill(rim);
    }

    // Separate colour passes for distance, treeline, broken reflections and near bank.
    function landscape() {
      wash(0,385,[[0,'#12334a'],[.36,'#466b8b'],[.67,'#c08885'],[.9,'#f7b680'],[1,'#f7d28e']]);
      light(664,288,510,229,'#ffbc647d');
      light(680,266,133,101,'#ffde867d');
      oval(land,'#ffe2a2',680,266,27,27);
      // Thin scumbles of cloud, with the last sunlight along their undersides.
      for(const [x,y,w] of [[140,206,294],[423,249,226],[727,212,123],[945,179,387],[1310,238,270],[580,278,94]]){
        for(let i=0;i<64;i++) {
          const u=rand(), l=w*(1-u)*rand()*.66;
          const top=y-w*.07*sin(u*PI)*rand();
          oval(land, i<40?'#78698932':'#ffc28f44',x+u*w, i<40?top:y+rand()*4,l,1+rand()*(i<40?5:1.6));
        }
      }
      ridge([0,250,222,195,363,268,403,248,499,295,548,265,579,275,609,267,716,327,774,300,853,315,956,242,992,257,1076,195,1193,268,1286,245,1487,303,1600,280],'#957986',7);
      fill(land,'#ffcc9caf','M1076 193L968 275 1042 230 1029 250 1068 217 1082 226 1078 208 1125 242Z M956 241L876 301 914 281 947 256 937 277 959 251 984 258Z M608 266L578 276 590 278 608 272 659 300Z');
      fill(land,'#543f723f','M1076 195L1196 270 1161 329 1136 284 1084 234 1109 242Z');
      light(680,313,322,121,'#ffbc7988');
      ridge([0,188,225,274,303,256,391,279,480,310,519,301,595,317,663,342,752,317,809,330,925,295,1022,315,1258,214,1455,252,1600,174],'#665f79',6);
      light(704,357,441,74,'#f3a57bcb');
      ridge([0,283,249,321,404,293,479,319,635,343,697,352,848,325,916,328,1004,309,1121,322,1303,258,1600,226],'#475671',4,6);
      light(708,378,450,77,'#f6ad80ac');
      ridge([0,271,160,288,396,329,470,324,555,337,655,360,804,371,982,342,1160,326,1256,287,1395,279,1600,208],'#284763',6,13);
      light(758,380,465,56,'#e59f8289');
      ridge([0,216,110,254,145,232,311,305,382,329,496,354,626,376,809,380,950,372,1068,347,1248,316,1330,303,1600,229],'#17394f',6,22);
      light(760,380,380,32,'#f6b58296');
      // Mirror the painted valley, breaking it up into strokes further from shore.
      const water=382;
      const reflection = document.createElement('canvas');
      reflection.width=1600;
      reflection.height=water;
      reflection.getContext('2d').drawImage(land.canvas,0,0);
      for(let y=0;y<water;y+=2) {
        const dx=1+rand()*(5+y*.27);
        land.drawImage(reflection,0,water-y-2,1600,2,(rand()-.5)*dx,water+y,1600,2);
      }
      reflection.width=reflection.height=0;
      wash(water,800,[[0,'#e3b28945'],[.1,'#4c7792c4'],[.3,'#184463ed'],[.67,'#0d253c'],[1,'#102a39']]);
      light(682,402,288,123,'#efa17f8d');
      light(680,445,58,85,'#ffb9795e');
      for(let i=0;i<860;i++) {
        const v=rand()**1.6, y=384+v*214, hot=i<196;
        const x=hot?680+(rand()-rand())*(31+v*140):rand()*1600;
        oval(land,hot?'#ffce8597':i%3?'#95cad635':'#012c4e4a',x,y,2+rand()*(hot?17:56),.26+rand()*.82);
      }
      // Stagger the two banks and leave undisturbed water between them.
      for(const sign of [1,-1]) {
        land.save();
        if(sign<0) {land.translate(1600,0);land.scale(-1,1)}
        land.translate(0,sign<0?26:0);
        const end=sign<0?458:516;
        fill(land,'#142f44','M0 240 Q260 370 '+end+' 406L0 414Z');
        for(let x=0;x<end;x+=4+rand()*8) {
          const k=1-x/end;
          const y=406-110*k**2;
          pine(x,y,6+k*(45+rand()*155),'#142f44');
          oval(land,'#142f4488',x,410+rand()*25,rand()*48,rand()*2);
        }
        fill(land,'#0b2133','M0 385Q127 526 321 563T661 800H0Z');
        for(let i=0;i<135;i++) {
          const x=rand()*547,y=451+x*.41+rand()*60;
          const h=(6+rand()*77)*(1-x/700),dx=h*(rand()-.48);
          fill(land,i%5?'#0b2133':'#193b4c','M'+x+' '+y+'q0 -25 '+dx+' '+(-h)+'q'+(-dx*.54)+' 22 '+(-dx+8)+' '+h);
          if (i%13===0) oval(land,'#e69c6d',x+dx,y-h,2,3);
        }
        land.restore();
      }
      // Swallows in the open sky.
      fill(land,'#283d50','M819 240q14 -2 20 7q3 -12 14 -14q-11 7 -13 20q-7 -11 -21 -13M865 259q10 -2 15 3q5 -7 12 -6q-8 3 -12 10q-7 -6 -15 -7');
      window.PocketPrint?.(land,1,'magnets');
    }

    const flecks = Array.from({length:56},()=>[rand()-rand(),rand(),rand()*6]);
    function boat(x, y, side, t, lean) {
      const red=side<0, sail=red?'#f35446':'#2875b9', lit=red?'#ffac68':'#9be7ec';
      // As each wake expands the two rings briefly intersect under the fold.
      for(let i=0;i<3;i++) {
        const f=(i/3+t*.14)%1;
        lake.globalAlpha=.6*(1-f);
        lake.strokeStyle='#ffeac4';
        lake.lineWidth=1.3;
        lake.beginPath();
        lake.ellipse(x,y+2,27+122*f,3+20*f,0,0,PI*2);
        lake.stroke();
      }
      for(let i=0;i<20;i++) {
        lake.globalAlpha=.63-i*.028;
        oval(lake,i%4?lit:sail,x+5*sin(t*1.9+i*8),y+3+i*2.6,23-i*.86+3*sin(i+t),1);
      }
      lake.globalAlpha=1;
      lake.save();
      lake.translate(x,y);
      lake.rotate(.044*sin(t*1.33+side)+lean*side);
      lake.scale(-side,1);
      // Folded paper, two flags with the opposite facing white cutouts from the title.
      fill(lake,'#0e2b42','M-53 -30L-19 -20L-3 -58L17 -18L52 -32L23 0L-26 1Z');
      fill(lake,'#b3785d','M-47 -27L-8 -19L46 -28L3 -8Z');
      fill(lake,sail,'M-23 -13L-3 -56L19 -15L-4 -9Z');
      fill(lake,lit,'M-3 -56L-6 -15L-23 -13Z');
      fill(lake,'#fef5c8','M-3 -44L-2 -26L7 -28Z');
      fill(lake,'#fae0ae','M-50 -28L23 -2L-25 -1Z');
      fill(lake,'#fff6ce','M-25 -1L49 -30L22 -2Z');
      fill(lake,'#977469','M-4 -11L24 -20L-24 -1Z');
      fill(lake,'#cd905c','M22 -2L43 -22L33 -10Z');
      lake.restore();
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false, painted=false, frame=0, last=0, time=0, position=.5, target=.5;
    function sample() {
      const box=scene.getBoundingClientRect();
      target=Math.max(0,Math.min(1,(innerHeight-box.top)/(innerHeight+box.height)));
    }
    function render() {
      const t=time;
      lake.clearRect(455,345,690,234);
      for(const [spread,v,phase] of flecks) {
        const flash=.5+.5*sin(t*(1.1+v)+phase);
        lake.globalAlpha=.85*flash;
        oval(lake,'#ffe5af',680+spread*(28+80*v),389+128*v+cos(t+phase)*2,2+flash*10,.85);
      }
      lake.globalAlpha=1;
      const close=Math.exp(-((position-.45)**2)/.028);
      const distance=129-69*close+4*sin(t*.86);
      const drift=(position-.5)*94+sin(t*.6)*8;
      boat(800+drift-distance,440+sin(t*1.2)*2.7,-1,t,close*.096);
      boat(800+drift+distance,452+cos(t*1.3)*2.6,1,t,close*.096);
    }
    function play(now) {
      frame=requestAnimationFrame(play);
      if(now-last<38)return;
      const dt=Math.min((now-last)/1000,.085);
      last=now;
      time+=dt;
      position+=(target-position)*(1-Math.exp(-6*dt));
      render();
    }
    function sync() {
      cancelAnimationFrame(frame);
      removeEventListener('scroll',sample);
      if(!visible || document.hidden)return;
      if(!painted){ landscape();painted=true }
      sample();
      position=still.matches ? .51 : target;
      render();
      if(!still.matches) {
        addEventListener('scroll',sample,{passive:true});
        frame=requestAnimationFrame(play);
      }
    }
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scene);
    addEventListener('resize',()=>{if(visible && !still.matches) sample()});
    still.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
  };
})();

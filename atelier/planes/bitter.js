// Bitter Remedy · the pharmacy mirror. Seven transparent planes in 1600 × 900.
// The asymmetric cut and concentric ink bands echo the team's Watchers print.
(() => {
  'use strict';
  const scenes=window.PocketScenes ||= {};
  const {sin,cos,abs,sqrt,PI,exp}=Math, circle=PI*2;
  const dark='#030513',aqua='#9dfcef',white='#e4fff7',lilac='#bd9aff';
  const tau=t=>t*t*(3-2*t), sat=x=>Math.min(1,Math.max(0,x));
  const ramp=(g,col)=>{col.forEach((s,i)=>g.addColorStop(i/(col.length-1),s));return g};
  const fade=(c,x,y,u,v,...k)=>ramp(c.createLinearGradient(x,y,u,v),k);
  const tint=(c,x,y,r,...k)=>ramp(c.createRadialGradient(x,y,0,x,y,r),k);
  function spot(c,x,y,rx,ry,k,a=0){
    c.fillStyle=k;c.beginPath();c.ellipse(x,y,rx,ry,a,0,circle);c.fill();
  }
  function glow(c,x,y,rx,ry,k,a=0){
    c.save();c.translate(x,y);c.rotate(a);c.scale(rx,ry);
    spot(c,0,0,1,1,tint(c,0,0,1,k,k.slice(0,7)+'00'));c.restore();
  }
  function start(c,x,y,s=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)}
  const path=d=>typeof d==='string'?new Path2D(d):d;
  function paint(c,k,d){c.fillStyle=k;c.fill(path(d))}
  function trace(c,k,w,d){c.strokeStyle=k;c.lineWidth=w;c.stroke(path(d))}
  function stroke(c,k,x,y,u,v,w){
    c.fillStyle=k;c.beginPath();c.moveTo(x,y);
    const dx=u-x,dy=v-y,m=w/(sqrt(dx*dx+dy*dy)||1),a=-dy*m,b=dx*m;
    c.lineTo(x+.28*dx+a,y+.28*dy+b);c.lineTo(u,v);
    c.lineTo(x+.68*dx-a*.38,y+.68*dy-b*.38);c.fill();
  }
  // Turbulent pools of two pigments and hair-thin engraved contours beneath
  // the glass. The surface is baked only once; the caustics on it can move.
  let underpainting;
  function marbling(){
    if(underpainting)return underpainting;
    const sheet=document.createElement('canvas'),w=1104,h=621;
    sheet.width=w;sheet.height=h;
    const c=sheet.getContext('2d'),im=c.createImageData(w,h),data=im.data;
    let seed=1481;const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const dots=Float32Array.from({length:65536},()=>r()-.5);
    function n(x,y){
      const a=Math.floor(x),b=Math.floor(y),m=tau(x-a),p=tau(y-b),
        i=(a&255)+(b&255)*256,j=((a+1)&255)+(b&255)*256;
      return (dots[i]*(1-m)+dots[j]*m)*(1-p)+(dots[(i+256)&65535]*(1-m)+dots[(j+256)&65535]*m)*p;
    }
    function wash(x,y){return n(x,y)+.47*n(x*2.09-17,y*2.09+2)+.18*n(x*4.13+5,y*4.13-11)}
    for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){
      const u=x/w,v=y/h,xx=(u-.688)*4.16,yy=(v-.462)*3.68;
      const cloud=wash(xx+.38,yy),pool=wash(xx+4.31,yy+10.4);
      const f=wash(xx+1.29*cloud,yy+.85*pool);
      const z=wash(xx-3.1+1.5*f,yy+3+.44*cloud+.55*pool);
      const d=sqrt(xx*xx+yy*yy*.80)+f*.55+z*.19;
      const track=d*56+cloud*19+z*4,etch=sin(track)*(1+sin(track*2.06)*.3);
      const bead=n(xx*72,yy*63),dust=r()-.5;
      const beam=sat(1.19-abs(d-.83)*1.52);
      const edge=sat((u-.2)*4.8)*sat(1.26-abs(v-.45)*.86);
      const ink=(.41+beam*.71)*edge*(.50+f*.65+z*.68+etch*.126+bead*.21);
      const blue=ink*sat(1.35-abs(z*2.9-.16));
      const green=ink*sat(.37+pool*1.97+f*.73);
      const purple=ink*sat(.64-pool*2.3+z*1.76);
      const vein=beam*edge*sat(1-18*abs(d-1.16+z*.08-bead*.014));
      const ripple=beam*edge*sat(.88-abs(sin(track*1.43))*4)*sat(.46+f+z);
      data[j]=3+purple*93+blue*6+vein*23+ripple*22+dust*5;
      data[j+1]=4+green*99+blue*15+vein*43+ripple*38+dust*5;
      data[j+2]=12+blue*59+green*43+purple*103+vein*64+ripple*47+dust*8;
      data[j+3]=255;
    }
    c.putImageData(im,0,0);
    underpainting=sheet;return sheet;
  }

  function sweep(c,r,x,y,ang,len,width,bend,col){
    // A dry, fan-shaped brush. The fibres turn through one broad curve.
    start(c,x,y,1,ang);
    for(let j=0;j<36;j++){
      const b=(r()-.5)*width,v=b+(r()-.5)*width*.38;
      const stop=len*(.57+r()*.52),from=len*.15*r();
      c.beginPath();c.moveTo(from,b);
      c.bezierCurveTo(stop*.4,b+bend,stop*.72,bend+v,stop,v*.34);
      c.lineWidth=.44+r()**2*width*.11;c.strokeStyle=col;c.stroke();
    }
    c.restore();
  }
  // Small irregular orbits, open at one or both ends, with variable pressure.
  function arc(c,k,x,y,rad,u,v,w,noise){
    const p=new Path2D();let i=0;
    for(let t=u;t<v;t+=.038,i++){
      const m=rad+noise*(sin(t*4)+.5*cos(t*7)+.19*sin(t*28)+.12*cos(t*46));
      const X=x+m*cos(t),Y=y+m*sin(t);
      i?p.lineTo(X,Y):p.moveTo(X,Y);
    }
    trace(c,k,w,p);
  }
  function iris(c,r,detail){
    // The pupil is left nearly empty. Reflections sit on two different radii.
    spot(c,0,0,106,105,tint(c,-7,-6,116,'#020418','#030619','#090c25','#101933','#070d22'));
    arc(c,'#161939',0,0,105,-.4,6,4,1.1);
    arc(c,'#1a505e',-1,1,108,.27,3.45,1.8,.84);
    arc(c,'#04051b',.5,1,110,2.59,5.92,1.6,1.1);
    arc(c,'#d3fff1',0,0,109,4.11,4.86,1.5,1.55);
    for(let j=0;j<(detail?246:78);j++){
      const a=circle*r(),q=105-r()*6,p=96-r()**3*27;
      const k=j%5===0?'#8eddd03b':j%4===0?'#a7a8ff25':'#03071b91';
      stroke(c,k,cos(a)*q,sin(a)*q,cos(a+.025)*p,sin(a+.025)*p,r()**3*2.1+.45);
    }
    glow(c,-45,-60,66,33,'#4886ac54',-.52);
    glow(c,42,75,79,26,'#7546c84a',-.37);
    spot(c,-4,-4,65,66,tint(c,-29,-24,91,'#101a39','#070a22','#020515','#020514'));
    arc(c,'#9af4f4a4',-4,-4,65,1.5,4.94,1.08,.86);
    arc(c,'#b8b4ff87',-5,-5,66,5.14,7.5,1.3,.92);
    arc(c,'#37c2ed78',-4,-4,69,2.7,4.23,1.6,1.53);
    arc(c,'#cee9ff85',-4,-4,61,.97,2.9,.94,1.17);
    arc(c,'#b59adc78',-5,-3,63,.27,.72,1.1,1.7);
    arc(c,'#8dd7e870',-5,-4,41,4.6,6.2,.9,.61);
    spot(c,-3,-5,37,37,'#020314');
    arc(c,'#9feafd45',-3,-5,36,1.63,3.32,.93,1.62);
    if(detail){
      for(let i=0;i<32;i++){
        const a=r()*6.28,z=52+r()*29;
        spot(c,cos(a)*z-3,sin(a)*z-6,.34+r()**3*1.34,.52+r(),i%3?'#acccfcaa':'#fffdee');
      }
    }
    glow(c,-15,-16,36,19,'#8398ea55',.35);
    stroke(c,'#dffffe',-23,-24,-6,-17,2.8);
    spot(c,-9,-17,2.2,2.1,'#c7ffff');
    spot(c,-27,-20,1.6,1,white);
    spot(c,1,-10,1.1,1.3,aqua);
    arc(c,'#7ea6cbaa',-33,19,45,5.11,5.68,1.17,1.07);
    arc(c,'#e4fffcc4',-9,-7,91,3.95,4.18,1.7,.6);
    arc(c,'#a0e7fbce',-9,-5,88,4.08,4.22,1.4,.7);
    stroke(c,'#fffdef',-63,-77,-40,-87,1.2);
    if(detail){
      for(let j=0;j<19;j++){
        const u=1.44+r()*2.41,v=u+r()**2*.5+.08;
        arc(c,j%4===0?'#6498cc84':'#759fea48',-3,-5,61+r()*8,u,v,.45+r()**3,.46+r()*.71);
      }
      arc(c,'#ffe9dfae',-3,-4,97,2.91,3.12,1.18,.9);
      arc(c,'#9760ccbe',1,1,96,-.27,.48,1.45,1.8);
      arc(c,'#73e7e4ab',1,1,103,1.2,2.15,1.02,2);
      mote(c,r,-53,-65,29,17,18,'#d5f4fbc1');
      stroke(c,'#f0ffffbc',-55,-79,-26,-90,2.4);
    }
  }
  const opening='M-261 42C-201 -66 -117 -146 -7 -143C87 -151 184 -75 249 -40C199 50 114 138 15 142C-116 153 -163 80 -261 42Z';
  const aperture=new Path2D(opening);
  const ease=(t,a,b)=>tau(sat((t-a)/(b-a)));
  // Every shard has its own scan direction, delay, and blink cycle.
  // The large eye shuts first, then contracts as the blue light reaches it.
  const glances=[
    [4.67,1.48,1.18, 2.3],[5.28,3.17,1.63,4.5],[3.88,.72,1.6,.47],
    [6.8,2.14,1.9,2.85],[4.59,3.52,1.29,5.7],[6.22,1.94,1.44,1.37]
  ];
  function film(w,h,ratio){
    const board=document.createElement('canvas');
    board.width=Math.ceil(w*ratio);board.height=Math.ceil(h*ratio);
    const brush=board.getContext('2d');
    brush.translate(board.width/2,board.height/2);brush.scale(board.width/w,board.height/h);
    return brush;
  }
  function watch(live,i,x,y,z,a,opacity,base,optic,shard){
    const [period,blinkAt,pace,angle]=glances[i],big=i===3;
    const w=Math.ceil(z*268),h=Math.ceil(z*(big?177:244));
    live(x-w,y-h,2*w,2*h,(p,t,phase)=>{
      const playing=ease(phase,.74,.99);
      if(!playing)return;
      const local=(t+period-blinkAt)%period;
      const blink=(ease(local,0,.105)-ease(local,.142,.376))*playing;
      const light=(t+6.8-2.29)%6.8;
      const contract=ease(light,.05,.34)*(1-ease(light,.53,1.64));
      const time=t/pace+angle,beat=Math.floor(time);
      const theta=angle+beat*2.4+2.4*ease(time-beat,.70,1)+.09*sin(t*1.7+angle);
      const dx=playing*(big?54:74)*cos(theta),dy=playing*(big?27:40)*sin(theta);
      const size=1-playing*(.085+.066*sin(t*1.73+angle)+(big ? .265:.185)*contract);
      if(shard)p.clip(path(shard));
      start(p,x,y,z,a);
      p.clip(aperture);
      // Both lids meet on the sloping seam between the original canthi.
      const U=-146+186*blink,V=144-104*blink;
      const cut=new Path2D();
      cut.moveTo(-261,42);
      cut.bezierCurveTo(-201,-66+109*blink,-117,U,-7,U+3);
      cut.bezierCurveTo(87,U-5,184,-75+78*blink,249,-40);
      cut.bezierCurveTo(184,50-47*blink,87,V-5,-7,V+3);
      cut.bezierCurveTo(-117,V,-201,89-46*blink,-261,42);
      p.fillStyle=fade(p,-12,-151,25,142,'#05091e','#0e2439','#11324a','#080a1f','#030518');
      p.fillRect(-275,-165,550,330);
      if(blink>0){
        p.save();p.globalCompositeOperation='screen';p.globalAlpha=.65;
        p.drawImage(marbling(),478,191,505,303,-275,-165,550,330);
        p.restore();
      }
      p.save();
      if(blink>0)p.clip(cut);
      p.drawImage(base,-275,-165,550,330);
      p.save();p.translate(dx,dy);p.rotate(.18*sin(theta)+.12*cos(t*1.2+angle));p.scale(size,size);
      p.drawImage(optic,-120,-120,240,240);
      p.globalAlpha=.52+.22*sin(t*.73+angle);
      glow(p,-66,-70,56,30,'#4bfff392',-.58);
      glow(p,92,61,68,48,'#aba1ff94',-.63);
      twinkle(p,-16-dx*.18,-21-dy*.25,big ? .52:.95,.34);
      p.restore();
      if(!big){
        p.fillStyle='rgba(5,10,37,'+(1-opacity*.86)+')';p.fillRect(-275,-165,550,330);
      }
      p.restore();
      if(blink>0){
        trace(p,'#04071eef',8,cut);trace(p,'#77caff9a',1.45,cut);
        for(let j=0;j<8;j++){
          const q=new Path2D();q.moveTo(-201,19-j*3);
          q.quadraticCurveTo(-91,U+19-j*7,168,-24-j*8);
          trace(p,j%3?'#15223899':'#699cd945',j%3?2:.84,q);
        }
      }
      p.restore();
    });
  }
  function cracklight(live,lines){
    // Reuse the uneven paths actually cut in the mirror. A radial wave
    // exposes each segment in order, never a second set of straight rays.
    live(576,0,1024,900,(p,t,phase)=>{
      const dt=(t+6.8-2.29)%6.8;
      if(dt>1.84||phase<.73)return;
      const front=10+710*(1-(1-dt/1.84)**2);
      p.globalAlpha=ease(phase,.73,1)*ease(dt,0,.16)*(1-ease(dt,.94,1.84));
      p.globalCompositeOperation='lighter';p.lineJoin='bevel';
      const wave=(k,col)=>{
        const g=p.createRadialGradient(944,515,Math.max(0,front-k),944,515,front+k*.12);
        g.addColorStop(0,'#1238ff00');g.addColorStop(.60,'#244fff3e');
        g.addColorStop(.87,col);g.addColorStop(1,'#5dcaff00');return g;
      };
      const rim=wave(182,'#307dff75'),ice=wave(102,'#a0fbffff'),blue=wave(224,'#0d4ff837');
      for(const line of lines){
        trace(p,blue,13,line);trace(p,rim,5,line);trace(p,ice,1.9,line);
      }
      paint(p,blue,'M944 515L884 331L912 453ZM944 515L1212 482L1316 404L1166 514ZM944 515L839 623L915 597ZM944 515L1050 579L1170 685Z');
      p.globalAlpha*=1-ease(dt,.26,.86);
      glow(p,944,515,210,155,'#1953fcac',-.37);
      glow(p,944,515,107,19,'#8dd9ffba',-.37);
      twinkle(p,944,515,2.1,-.38);
    });
  }
  function eye(c,r,x,y,z,a,opacity,detail,live,i,shard){
    start(c,x,y,z,a);c.globalAlpha=opacity;
    const curve=new Path2D(opening);
    glow(c,-12,0,354,228,'#3b64b08c',-.15);
    glow(c,37,-18,287,183,'#3de0d186');
    // Penumbra and a broken upper fold are deliberately not symmetrical.
    paint(c,'#050819','M-296 65Q-213 -93 -67 -152L-103 -131Q-6 -194 140 -115L109 -137L268 -50L227 33Q126 154 18 153Q-76 177 -168 99L-149 119Q-213 72 -296 65Z');
    c.save();c.clip(curve);
    paint(c,fade(c,-221,43,234,-39,'#274568','#a2e5e8','#edfdee','#dffff4','#74f4e3','#34718a'),curve);
    glow(c,-105,21,107,145,'#ffefdde8');
    glow(c,136,-48,106,132,'#53fff1ed');
    glow(c,120,87,167,62,'#fffce9f9',-.62);
    glow(c,-93,99,114,52,'#a4aeffae',.53);
    if(detail){
      for(let j=0;j<80;j++){
        const t=r()*circle,l=119+r()*79;
        spot(c,l*cos(t),l*.68*sin(t),5+r()**3*28,1+r()*8,j%2?'#fffada26':'#20758917',r()*circle);
      }
    }
    // Web of woodcut strokes following the perimeter. Keep bright openings
    // either side of the iris rather than outlining the whole almond evenly.
    const count=detail?192:89;
    for(let j=0;j<count;j++){
      const a=r()*circle,q=r()**2,d=164-54*q,b=a+(.27+.57*r())*(j%3===1?-1:1);
      const x0=cos(a)*269,y0=sin(a)*177,x1=cos(b)*d*1.28,y1=sin(b)*d*.96;
      const col=j%9===0?'#f9ffff':j%4===0?'#4e40759e':j%3===0?'#032e46c4':'#060c25c4';
      const m=(x0+x1)*.5+26*(r()-.5),n=(y0+y1)*.5+26*(r()-.5);
      stroke(c,col,x0,y0,m,n,r()**3*7+1.1);
      stroke(c,col,m,n,x1,y1,.64+2*r()**2);
      if(j%3===0)stroke(c,col,m,n,x1+33*(r()-.5),y1+44*(r()-.5),1.03);
    }
    trace(c,'#070520ac',19,curve);trace(c,'#140e31',6,curve);
    if(detail){
      // Broken indigo washes follow a few of the splintered capillaries.
      for(const [x0,y0,x1,y1] of [[-194,-112,-124,51],[-112,122,-216,-46],[75,-146,201,27],[-145,-21,-124,-121],[174,-117,213,25],[113,-123,180,-45],[152,98,235,-30]]){
        const p=new Path2D();
        p.moveTo(x0,y0);p.quadraticCurveTo((x0+x1)*.39,(y0+y1)*.30,x1,y1);
        trace(c,'#3c2b5428',7,p);trace(c,'#051333dc',1+r()*.9,p);
        mote(c,r,x1,y1,17,17,24,'#1416398f');
      }
      mote(c,r,-164,59,64,32,81,'#331e528c');
      mote(c,r,199,-55,58,34,80,'#03172494');
      mote(c,r,7,126,79,19,69,'#0738579c');
    }
    // Retain the printed artwork for the still cover and page reflections.
    const density=detail?1.4:.78;
    const base=film(550,330,density),optic=film(240,240,density);
    const inverse=c.getTransform().inverse();
    base.transform(inverse.a,inverse.b,inverse.c,inverse.d,inverse.e,inverse.f);
    base.drawImage(c.canvas,0,0);
    iris(optic,r,detail);
    c.drawImage(optic.canvas,-120,-120,240,240);
    watch(live,i,x,y,z,a,opacity,base.canvas,optic.canvas,shard);
    c.restore();
    // Long knife strokes along the lid, sharpening to ragged flicks at each canthus.
    for(let j=0;j<(detail?33:13);j++){
      const d=r()**2*42,t=r()*46;
      const k=j%5===0?'#4e5d9e96':j%8===0?'#459fa784':'#090720bd';
      const p=new Path2D();p.moveTo(-274-t,61+d*.21);
      p.bezierCurveTo(-167,-91-d*.7,-63,-171-d,62,-135-d*.49);trace(c,k,.72+3.8*r()**3,p);
      const q=new Path2D();q.moveTo(285+t,-74-d*.45);
      q.bezierCurveTo(188,37+d*.96,123,156+d*.66,-26,152+d*.74);trace(c,k,.76+3.1*r()**3,q);
    }
    trace(c,'#54c8c9d7',1.85,'M-250 12Q-170 -114 -64 -140M52 142Q160 116 217 20');
    trace(c,'#969dffa1',1.32,'M-155 113Q-65 189 76 143M100 -127L185 -77');
    stroke(c,'#d9fff4db',77,133,196,46,3.14);
    stroke(c,'#b1fcf0c4',-252,28,-184,-56,2);
    if(detail){
      for(let j=0;j<194;j++){
        const a=r()*circle,d=1+r()**2*.39,xx=cos(a)*241*d,yy=sin(a)*144*d;
        if(abs(xx)<155&&abs(yy)<150)continue;
        const k=j%4===1?'#7f73b776':j%9===0?'#cafff9b6':'#021223bc';
        spot(c,xx,yy,r()**3*3.2+.7,r()**2*3+.4,k,a);
      }
      mote(c,r,-227,-44,59,90,168,'#54b6b874');
      mote(c,r,171,86,43,73,102,'#939dfd72');
      mote(c,r,-183,-69,50,58,79,'#85e6d49e');
      mote(c,r,38,146,57,20,52,'#dcfff8a4');
      for(let i=0;i<26;i++){
        const t=r(),x=t*122+45,y=-146+46*t;
        stroke(c,'#020515aa',x,y+6,x+12+r()*52,y-25*r()**2,1+r()*2);
      }
    }
    c.restore();
  }

  // A fracture is one dark cut, an uneven silver edge and a second, much
  // thinner ghost edge displaced by the thickness of the glass.
  function split(c,r,points,k,weight=1){
    const p=new Path2D();p.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2){
      let x=points[i-2],y=points[i-1],u=points[i],v=points[i+1];
      const dx=u-x,dy=v-y,l=Math.hypot(dx,dy),n=Math.ceil(l/12);
      for(let j=1;j<n;j++){
        const t=j/n,a=(r()-.5)*weight*1.43+.52;
        p.lineTo(x+dx*t-a*dy/l,y+dy*t+a*dx/l);
      }
      p.lineTo(u,v);
      if(l>28&&weight>.88){
        const t=r()*.47,s=t+.15+.28*r(),sign=i%4===0?-1:1;
        const bx=x+dx*t,by=y+dy*t,ex=x+dx*s,ey=y+dy*s;
        const a=sign*weight*(1+r()*2.8);
        stroke(c,k,bx-a*dy/l,by+a*dx/l,ex,ey,a);
        if(r()>.45)stroke(c,'#dffcf7a1',bx+4,by,ex+dx*.18,ey+dy*.18,.75);
      }
    }
    c.save();c.translate(-weight,weight*1.6);
    trace(c,'#010517dd',weight*3.14,p);
    c.translate(weight*.6,weight);
    trace(c,weight>1?'#6967b4a3':'#0a1227af',weight*.78,p);c.restore();
    trace(c,k,weight,p);
    return p;
  }
  function splinter(c,r,x,y,len,h,ang,k,alpha){
    start(c,x,y,1,ang);c.globalAlpha=alpha;
    c.scale(len/100,h/20);
    paint(c,fade(c,0,0,89,20,'#08142b',k+'99','#0a102c99','#110b2899'),'M0 2L38 -10L93 -4L100 1L27 10Z');
    paint(c,'#07041ba3','M6 2L48 -4 78 -5L15 6Z');
    stroke(c,k,0,2,37,-10,1.4);stroke(c,k,38,-10,95,-4,.84);
    stroke(c,white,4,2,31,9,1);stroke(c,'#5c54c1',25,10,96,1,.88);
    for(let j=0;j<7;j++){
      const t=r()*30+10;
      stroke(c,'#a6e4df99',t,2,t+2,1+r()*3,r()*.8);
    }
    c.restore();
  }
  function twinkle(c,x,y,s,a){
    start(c,x,y,s,a);
    glow(c,0,0,26,20,'#79f8ee96');
    paint(c,white,'M-21 0Q-1 -1 -1 -3L0 -11Q1 -1 3 -1L22 0Q1 0 1 2L0 10Q-1 1 -3 1Z');
    c.restore();
  }
  // The splintered edge reflects the lamp in little discontinuous bursts.
  // Pigment specks fan away from each cut instead of filling the whole page.
  function flash(c,r,x,y,u,v,w,k){
    const a=Math.atan2(v-y,u-x),l=Math.hypot(u-x,v-y);
    start(c,x,y,1,a);
    glow(c,l*.53,0,l*.73,w*5.6,k+'48');
    stroke(c,k+'d7',-1,0,l,0,w*.65);
    stroke(c,'#bbcaffbb',l*.09,-w*1.45,l*.94,-w*.75,w*.31);
    stroke(c,'#d7fff9',l*.22,-w*.1,l*.81,w*.5,w*.43);
    stroke(c,'#83ffeab6',0,w*2.04,l*.77,w*.22,w*.23);
    for(let i=0;i<37;i++){
      const t=r()*l,b=r()**3*w*(i%3===0?6:-4),s=r()**3+1;
      stroke(c,i%3?k+'a3':'#130d3bae',t,b,t+r()*s*w*2,b+r()*2,.52+s*r()*.74);
    }
    c.restore();
  }
  function mote(c,r,x,y,w,h,count,k){
    for(let i=0;i<count;i++){
      const t=circle*r(),rad=r()**1.27,m=.3+r()**5*2.25;
      const u=x+w*rad*cos(t),v=y+h*rad*sin(t);
      spot(c,u,v,m*(.52+r()),m*.88,i%5?k:'#091523b5',t);
    }
  }

  scenes.bitter=({layer,rand:r,live=()=>{}})=>{
    const cx=1116,cy=365,tilt=-.269;
    layer(0,c=>{
      c.drawImage(marbling(),0,0,1600,900);
      glow(c,53,755,642,339,'#4b08294d',.14);
      glow(c,870,156,264,294,'#2e286445',-.31);
    });
    layer(.13,c=>{
      // Descending streaks of diluted ink disappear into the pool at the bottom.
      sweep(c,r,622,250,-.58,523,150,-94,'#0d061c31');
      sweep(c,r,650,660,.36,451,89,115,'#56279e19');
      sweep(c,r,760,654,.45,644,57,116,'#17bfa316');
      sweep(c,r,1463,-97,1.36,643,147,-141,'#240d5c2b');
      sweep(c,r,692,551,-1.55,361,41,79,'#0d516d23');
      sweep(c,r,1229,786,-.71,616,138,76,'#03051554');
      glow(c,1090,473,553,273,'#05393b99',-.31);
      live(650,544,550,279,(g,t)=>{
        const a=.76+.22*sin(t*.61);
        g.globalAlpha=a;
        glow(g,899+26*sin(t*.39),682,191,71,'#423cff3d',.25+.03*sin(t*.66));
        glow(g,1027+15*cos(t*.34),702,140,66,'#0cf6e831',.47-.043*sin(t*.48));
        // The inner currents slip by only a few pixels, in opposite phases.
        for(let i=0;i<6;i++){
          const m=5*cos(.38*t+.4*i),v=711+i*5;
          g.beginPath();g.moveTo(705,v+65);
          g.bezierCurveTo(907,v-222+m,941,v+27-m,1139,v-8);
          g.strokeStyle=fade(g,719,0,1117,0,'#5992f400','#786ce914','#aef6ff1c','#4dffb900');
          g.lineWidth=i%3?1:3.8;g.stroke();
        }
      });
    });
    layer(.25,c=>{
      // Peripheral impressions are faint and partly occluded.
      eye(c,r,936,166,.24,.28,.74,false,live,0);
      eye(c,r,1481,319,.31,-.83,.28,false,live,1);
      eye(c,r,766,354,.172,.7,.68,false,live,2);
      mote(c,r,924,155,88,74,186,'#70cff890');
      flash(c,r,868,206,912,242,1.9,'#937aff');
      glow(c,1430,386,174,125,'#240d4f6f',-.33);
      paint(c,fade(c,720,201,1008,85,'#050512ee','#0c0f2999','#05061113'),
        'M592 111L946 69L882 233L672 363Z');
      paint(c,fade(c,700,337,798,307,'#050512a4','#07112433','#55ccdb31'),'M683 245L808 329L838 449L771 396Z');
      sweep(c,r,774,53,.37,227,7,74,'#9971dc19');
      split(c,r,[610,201,681,232,746,269,844,251,876,195,888,182,902,95,951,9], '#8278ce77',1.1);
      split(c,r,[1557,155,1484,257,1443,269,1390,354,1361,363,1323,408],'#2c86a182',.95);
    });
    layer(.39,c=>{
      sweep(c,r,863,445,-.42,516,139,-221,'#04061285');
      sweep(c,r,925,484,-.32,472,185,153,'#05081776');
      sweep(c,r,886,426,-.38,581,65,-211,'#29739730');
      sweep(c,r,881,428,-.46,421,46,-198,'#5ecbc520');
      sweep(c,r,1010,549,-.52,463,74,104,'#7574e922');
      eye(c,r,cx,cy,1,tilt,1,true,live,3);
    });
    layer(.57,c=>{
      // Two reflections in the bottom shards, cut away at the silvered edges.
      const below='M994 546L1043 538L1191 480L1354 523L1458 704L1390 780L1285 774L1160 695Z';
      c.save();c.clip(path(below));
      paint(c,fade(c,1140,509,1394,797,'#24898978','#20134499','#160c3700'),below);
      sweep(c,r,1160,557,.44,354,89,-64,'#1649692c');
      eye(c,r,1287,594,.364,.62,.91,false,live,4,below);
      paint(c,fade(c,1149,613,1366,618,'#0e19349c','#164a5022','#10082472'),below);
      sweep(c,r,1108,536,.43,251,55,21,'#75ffe815');
      c.restore();
      const left='M576 685L787 506L891 535L882 576L836 682L742 753L554 795Z';
      c.save();c.clip(path(left));
      paint(c,fade(c,695,625,842,661,'#14103924','#1e315872','#37176369'),left);
      eye(c,r,777,625,.356,-.78,.88,false,live,5,left);
      sweep(c,r,705,729,-.92,234,40,38,'#9e56ec2a');c.restore();
      // Thin wedges on both sides of the mirror catch a shifted image.
      paint(c,fade(c,793,424,918,487,'#0d192e47','#0924468e','#93fffe81'),
        'M753 290L805 319L912 486L875 469L818 397Z');
      paint(c,fade(c,957,512,1238,461,'#6cfbde72','#37458066','#3e3f8b00'),
        'M925 543L989 513L1062 502L1142 498L1279 441L1164 510L1057 531Z');
      paint(c,fade(c,1103,489,1220,706,'#58fff143','#51478f34','#16064e11'),
        'M950 554L1142 515L1179 514L1246 595L1312 699L1160 701L991 559Z');
      paint(c,fade(c,1093,632,1076,522,'#16164202','#6637a539','#d4aaff92'),
        'M980 554L1143 524L1099 541L1122 537L1005 553L1149 648Z');
      paint(c,fade(c,806,583,877,665,'#16395415','#09465984','#5924b546'),
        'M638 683L814 625L874 553L857 608L815 697Z');
      glow(c,938,497,177,33,'#8bf8ea80',-.28);
      glow(c,1177,514,179,22,'#07e8df65',.275);
      split(c,r,[556,783,719,735,805,691,838,677,888,549,890,522,815,467,778,463,662,395], '#8bf4eb9c',1.17);
      split(c,r,[1558,855,1391,760,1361,708,1331,704,1247,596,1188,575,1143,522,999,546],'#9895e998',1.23);
      split(c,r,[1223,577,1271,551,1376,541,1428,484,1584,465],'#1ab09d9d',.9);
      split(c,r,[1266,552,1379,574,1433,654,1460,668,1534,780],'#844fe68a',1.14);
      split(c,r,[594,577,738,554,811,515,888,532,919,554,988,564,1155,702,1272,765,1293,923],'#634cbead',1.6);
    });
    layer(.76,c=>{
      const fractures=[];
      // Impact below the inner canthus. Most of the missing silver is here.
      const pale=fade(c,855,500,1452,411,'#c3fff4','#88eadb','#a8f8ffbf','#b4c3ffc2','#34557733');
      const upper=fade(c,865,210,934,510,'#5164bc28','#655cceaa','#81fdef','#cefcff');
      paint(c,fade(c,785,529,925,496,'#07102126','#010719cc','#10253fe1'),
        'M838 412L912 477L941 512L919 564L862 567L828 519L825 490Z');
      paint(c,fade(c,926,460,940,552,'#85fefd9f','#25bdc690','#08091268'),
        'M890 426L929 465L1012 499L957 516L943 554L929 522Z');
      paint(c,'#020917','M919 464L946 486L981 498L943 513L922 510L935 501Z');
      paint(c,'#83f6e383','M956 516L938 555L996 524L1008 515L979 538L942 550Z');
      fractures.push(split(c,r,[827,22,875,117,866,185,896,278,884,331,912,453,931,506,944,557,933,610,947,673,906,926],upper,2.6));
      fractures.push(split(c,r,[754,202,819,292,841,352,872,389,881,424,933,501],'#76f4e6cd',1.53));
      fractures.push(split(c,r,[621,252,759,323,788,372,818,405,834,415,913,477,946,514,1060,505,1122,512,1212,482,1316,404,1410,385,1607,271],pale,2.31));
      fractures.push(split(c,r,[907,446,932,382,951,367,996,267,1031,240,1108,147,1334,-2],upper,1.58));
      fractures.push(split(c,r,[1138,522,1255,571,1314,550,1513,643,1585,723],pale,1.63));
      fractures.push(split(c,r,[969,531,988,559,1050,579,1170,685,1262,845],'#b299ffb9',1.5));
      fractures.push(split(c,r,[655,792,839,623,915,597,944,555,979,538,1016,501,1061,508,1166,514,1285,494,1480,395],pale,1.69));
      fractures.push(split(c,r,[869,529,923,518,941,486,974,497,947,509,927,563,893,552,879,583], '#bbfff7cc',1.15));
      fractures.push(split(c,r,[947,514,966,524,986,513,979,537,958,531,919,572,893,597],white,1.22));
      fractures.push(split(c,r,[974,513,999,529,1004,514,1049,518,1056,543,1037,558,1005,519],'#b4fdf8d9',1.32));
      cracklight(live,fractures);
      for(let i=0;i<158;i++){
        const a=circle*r(),d=r()**2*127;
        const x=943+cos(a)*d*1.18,y=525+sin(a)*d;
        const m=r()**4*8;
        stroke(c,i%5===0?'#060920d4':i%4===0?'#c4bedd94':'#c2ffebc2',x,y,x+1.8*m*cos(a),y+m*sin(a),.4+r()*1.2);
      }
      // Silver and violet outlines on separate broken planes. Leave most of
      // the far-reaching cracks in shadow to avoid a uniform spiderweb.
      flash(c,r,877,238,894,275,2.6,'#72efc9');
      flash(c,r,884,329,909,437,3.6,'#c6fff1');
      flash(c,r,904,361,957,352,1.88,'#bb96ff');
      flash(c,r,949,369,996,264,1.82,'#91ffdc');
      flash(c,r,775,373,824,413,2.1,'#61bde0');
      flash(c,r,809,708,838,685,1.2,'#a784ff');
      flash(c,r,849,620,912,598,2.4,'#b7a1ff');
      flash(c,r,902,486,946,556,3.8,'#afffee');
      flash(c,r,881,424,936,501,1.96,'#c3eaff');
      flash(c,r,935,516,989,510,1.88,'#b2f5e1');
      flash(c,r,927,572,955,527,3.1,'#7bffec');
      flash(c,r,989,560,1110,651,3.5,'#b698ff');
      flash(c,r,933,610,947,670,1.75,'#74d7ee');
      flash(c,r,951,557,977,537,3,'#bcfffc');
      flash(c,r,986,551,1047,576,1.8,'#d1e4ff');
      flash(c,r,991,510,1063,503,3.4,'#d4fff6');
      flash(c,r,1098,510,1212,481,1.97,'#c0ffef');
      flash(c,r,1164,506,1277,491,2.34,'#8fc9fe');
      flash(c,r,1274,491,1373,448,1.6,'#b98aff');
      flash(c,r,1138,523,1252,571,3,'#89e6e6');
      flash(c,r,1212,605,1325,701,1.41,'#b193ff');
      flash(c,r,1255,571,1314,551,1.55,'#dcffff');
      flash(c,r,1377,542,1428,488,2.74,'#6cffe2');
      mote(c,r,1100,540,241,64,167,'#b5fcf7a3');
      glow(c,947,526,99,51,'#4bf8f449',-.49);
      glow(c,1008,504,139,17,'#44f4fd90',-.1);
      live(823,404,352,242,(p,t)=>{
        p.globalAlpha=.57+.18*sin(.91*t)+.11*cos(t*.51);
        glow(p,954,513,116,60,'#8efbfa6e',-.45);
        twinkle(p,942,552,1.03+.31*sin(t),-.32);
        twinkle(p,1009+6*cos(.45*t),504,.75+.26*cos(.58*t),-.08);
        twinkle(p,888,436,.59,.88);
        const f=.5+.5*cos(t*.54);
        glow(p,989+86*f,560+66*f,51,4,'#f5d5ff82',.642);
      });
    });
    layer(1,c=>{
      // A few airborne flakes beyond the broken silver. Let the type breathe.
      splinter(c,r,662,352,69,21,.48,'#9bfff4',.81);
      flash(c,r,669,356,690,377,2.08,'#c4fff5');
      splinter(c,r,669,779,110,24,-.94,'#69edd4',.79);
      flash(c,r,670,779,706,745,1.93,'#8ffffa');
      splinter(c,r,884,747,91,14,-1.35,'#8196ff',.65);
      splinter(c,r,1334,127,126,21,-.5,'#a175fd',.69);
      splinter(c,r,1412,375,112,23,.68,'#3eefd3',.78);
      splinter(c,r,814,487,44,9,.48,'#d6fefa',.93);
      splinter(c,r,851,475,39,9,.85,'#eee6ff',.97);
      splinter(c,r,859,575,51,11,-.64,'#8767f9',.94);
      glow(c,759,903,583,195,'#0a051be0');
      glow(c,1494,71,386,317,'#040414d9');
      glow(c,442,342,286,217,'#04031380');
      glow(c,1559,767,412,371,'#040516aa');
      c.fillStyle=fade(c,0,0,882,0,'#03040af5','#03040be9','#04040dec','#040512a9','#05051700');
      c.fillRect(0,0,882,900);
    });
  };
})();

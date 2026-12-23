/* Three camera rides ending in the actual layered title scenes.
   Action is carried into the landscape by a physical object in each story. */
(()=>{
  const pi=Math.PI, sin=Math.sin, cos=Math.cos;
  const paths=new Map();
  function tools({ink,dot,vert,aura,pick,step}){
    const ease=(t,a,b)=>step((t-a)/(b-a));
    const paint=(c,d,col,edge,w=2)=>{
      if(!paths.has(d))paths.set(d,new Path2D(d));
      const p=paths.get(d);
      if(col)ink(c,p,col);if(edge)ink(c,p,edge,w);
    };
    const place=(c,x,y,s=1,r=0)=>{
      c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
      c.lineJoin=c.lineCap='round';
    };
    const plate=(w,h,draw)=>{
      const node=document.createElement('canvas');node.width=w;node.height=h;
      const c=node.getContext('2d');c.lineJoin=c.lineCap='round';c.save();draw(c);c.restore();return node;
    };
    const lens=(c,x,y,z)=>{
      place(c,800,450,z);
      c.translate(-Math.min(1600-800/z,Math.max(800/z,x)),-Math.min(900-450/z,Math.max(450/z,y)));
    };
    const grain=plate(420,420,g=>{
      const m=g.createImageData(420,420),d=m.data;
      for(let i=0;i<d.length;i+=4){
        const w=pick(0,1)>.5;
        d[i]=w?255:21;d[i+1]=w?242:27;d[i+2]=w?216:60;d[i+3]=pick(0,26);
      }
      g.putImageData(m,0,0);
    });
    let paper;
    const finish=(c,v=1)=>{
      if(v<.002)return;
      c.save();c.globalAlpha*=v;
      c.fillStyle=paper||=c.createPattern(grain,'repeat');c.fillRect(0,0,1600,900);c.restore();
    };
    return {ease,place,paint,lens,plate,finish,pick,vert,ink,aura,dot};
  }
  // Reprint the SAME drawing at macro scale. A normal 1920-wide title would
  // otherwise put a single crayon grain across 28 screen pixels in a close-up.
  // Consume identical random calls, even on plates outside the lens.
  function concentrate(id,depth,x,y,width,height,scale,separate){
    let seed=Array.from(id).reduce((v,s)=>(Math.imul(31,v)+s.charCodeAt(0))>>>0,113);
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const macro=document.createElement('canvas'),blank=document.createElement('canvas');
    macro.width=width*scale;macro.height=height*scale;
    blank.width=blank.height=1;
    const ctx=macro.getContext('2d'),tiny=blank.getContext('2d');
    window.PocketScenes[id]({rand,live:()=>{},layer(d,draw){
      if(d!==depth){tiny.save();draw(tiny);tiny.restore();return}
      ctx.save();ctx.scale(scale,scale);ctx.translate(-x,-y);
      draw(separate?separate(ctx):ctx);
      ctx.restore();
    }});
    window.PocketPrint?.(ctx,depth,id);
    return (c,node,a,b,w,h)=>{
      const z=w/1600;
      if(+node.dataset.depth!==depth||z<=1.25){c.drawImage(node,a,b,w,h);return}
      const u=a+x*z,v=b+y*z,sw=width*z,sh=height*z;
      // Keep all seven cover planes in their original order. Outside this
      // aperture draw the unaltered parent plate, including its live ribbons.
      c.save();
      c.beginPath();c.rect(a,b,w,h);c.rect(u,v,sw,sh);
      c.clip('evenodd');c.drawImage(node,a,b,w,h);c.restore();
      c.drawImage(macro,u,v,sw,sh);
    };
  }
  function dry(g,x,y,w,h,a,col){
    window.AtelierAir.brush(g,col,x,y,w,h,a);
  }
  function pencilled(g,depth,id){
    window.PocketPrint?.(g.getContext('2d'),depth,id);
    return g;
  }
  function magnets(env){
    const {ease,place,paint,lens,finish,vert,ink,dot}=tools(env);
    const marks=[...document.querySelectorAll('#game-type img')];
    const navy='#163456',cream='#fffddf';
    const grass=concentrate('magnets',.61,468,576,834,234,3);
    // The poles chase a gap they cannot close. The second push throws them
    // up into the two corners where they become part of the title lettering.
    return (c,t)=>{
      if(t>=.93){env.pan(c,800,450,1,0,0);return}
      const glide=ease(t,0,.26),lean=ease(t,.047,.304),flight=ease(t,.318,.578);
      const arc=sin(flight*pi),open=ease(t,.622,.924);
      const zoom=6.75-2.77*glide-1.98*flight-1*open;
      const x=643+75*glide+240*flight-158*open;
      const y=653+11*glide-77*arc-214*open;
      const sway=sin(open*pi);
      env.pan({drawImage(node,a,b,w,h){grass(c,node,a,b,w,h)}},x,y,zoom,37*sway,-14*sway);
      lens(c,x,y,zoom);
      const red=594+103*lean-50*ease(t,.31,.414),blue=761+419*flight;
      const py=667+11*lean-Math.abs(sin(lean*3*pi))*17-32*sin(ease(t,.317,.45)*pi);
      const by=690-171*arc+5*flight-18*sin(ease(t,.58,.635)*pi);
      const squish=sin(pi*ease(t,.263,.36)),jump=ease(t,.63,.799);
      c.save();c.globalAlpha=1-ease(t,.62,.674);
      dot(c,red+1,699+11*lean,34,'#123c4775',5);
      if(blue<862||blue>1092)dot(c,blue,719,31*Math.max(.01,1-arc),'#123c4770',5);
      else dot(c,blue,718+7*sin(flight*13),17,'#42878363',2);
      if(arc>.01){
        const trace=new Path2D();
        for(let i=0;i<=24;i++){
          const f=Math.max(0,flight-.32+.32*i/24);
          trace.lineTo(761+419*f,690-171*sin(f*pi)+5*f);
        }
        c.save();c.globalAlpha=.86*arc;c.setLineDash([10,6,2,6]);ink(c,trace,cream,1.65);c.restore();
      }
      const heart=ease(t,.093,.196)*(1-ease(t,.29,.355));
      if(heart>0){
        place(c,(red+blue)*.5,624+2*sin(t*39)-22*ease(t,.27,.36),heart);
        paint(c,'M0 10Q-20 -3 -10 -10Q-5 -14 0 -8Q8 -15 12 -8Q16 -2 0 10Z','#ff6675',navy,1.5);
        dot(c,-6,-6,2,cream);c.restore();
      }
      // Growing field lines make the repulsion visible before release.
      if(squish>.01){
        for(const i of [-1,1]){
          place(c,728,685,1);
          c.scale(i,1);c.globalAlpha=.9*squish;
          paint(c,'M2 -6Q4 -37 24 -43M4 8Q2 31 22 34',null,cream,2.2);
          paint(c,'M10 -29Q12 -40 16 -42M8 19Q10 26 17 28',null,navy,.83);
          c.restore();
        }
      }
      c.restore();
      c.restore();
      // Keep the magnets on their own camera plane during the wide pullback.
      const cx=Math.min(1600-800/zoom,Math.max(800/zoom,x));
      const cy=Math.min(900-450/zoom,Math.max(450/zoom,y));
      const dock=i=>env.pole(i,t);
      // The two title engravings are the actors themselves. Roll back the
      // rotations embedded in their SVGs during the leap; land on DOM centres.
      if(t<.7995)for(const i of [-1,1]){
        const end=dock(i),mark=marks[i<0?0:1];
        if(!mark?.naturalWidth)continue;
        const size=zoom*65*(1-jump)+end.size*61/(cos(.06981)+sin(.06981))*jump;
        const u=(800+((i<0?red:blue)-cx)*zoom)*(1-jump)+end.u*jump;
        const v=(450+((i<0?py:by)-cy)*zoom)*(1-jump)+end.v*jump-Math.min(164,end.size*65)*sin(pi*jump);
        const angle=(i<0?.205+sin(lean*12)*.10-.22*squish:.162+sin(flight*2*pi)*.48)*(1-jump)-.06981*jump-i*.165*sin(pi*jump);
        const press=(squish+sin(ease(t,.569,.61)*pi)*.74)*(1-jump);
        place(c,u,v,size,angle);
        c.scale(1+press*.13,1-press*.13);
        c.drawImage(mark,-.5,-.5,1,1);c.restore();
      }
      finish(c,.42*(1-open));
    };
  }


  function milk(env){
    const {ease,place,paint,lens,finish,pick,vert,ink,aura,dot,plate}=tools(env);
    const dark='#193a63',cream='#fffcee';
    const pump=concentrate('milk',.71,745,358,360,274,6);
    const tile=plate(2060,1350,g=>{
      g.fillStyle=vert(g,0,1350,'#358ab0','#8adde1','#a2eae8','#479abb');
      g.fillRect(0,0,2060,1350);
      for(let j=0;j<12;j++)for(let i=0;i<18;i++){
        g.fillStyle=pick(0,1)>.47?'#14669314':'#ffffdc12';g.fillRect(120*i,120*j,119,118);
        ink(g,'M'+(i*120+1)+' '+(j*120+118)+'v-116h118','#cefdf9a6',3);
      }
      for(let i=0;i<124;i++){
        const x=pick(0,2160),y=pick(0,1330),w=pick(4,145);
        ink(g,'M'+x+' '+y+'l'+w+' '+(-.51*w),'#fffdda34',pick(.7,6.2));
      }
      paint(g,'M240 -12H614L-109 1353H-256ZM672 -5H706L-46 1329H-89ZM1583 0H1783L983 1351H787Z','#faffcf47');
      g.translate(1030,675);
      const face=(r,col)=>dot(g,0,0,r,col);
      // The enamel and three rings are sampled from the orange pump face.
      // Keep the tiles visible under the water rather than a flat cyan disk.
      face(579,dark);face(572,'#ff821e');face(552,'#ffcd5c');
      face(540,'#15284c');face(535,'#368ec9');
      face(525,vert(g,-525,525,'#1177c1','#56c6e2','#84e6e9','#58bddd'));
      g.save();g.beginPath();g.arc(0,0,525,0,2*pi);g.clip();
      g.rotate(-.211);
      for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){
        const a=i*103,b=j*103;
        g.fillStyle=pick(0,1)>.57?'#2639780c':'#fffde41a';
        g.fillRect(a,b,102,102);
        ink(g,'M'+a+' '+b+'h103v103','#16448952',3);
        ink(g,'M'+(a-1)+' '+(b+2)+'h102v102','#d3f9f97b',2.2);
      }
      for(let k=0;k<280;k++){
        const a=pick(-565,562),b=pick(-510,515);
        dry(g,a,b,pick(23,142),pick(.9,13),pick(-.58,-.35),k%3?'#fffad923':'#1b51ab1f');
      }
      for(const side of [-1,1]){
        g.save();g.scale(side,side);
        paint(g,'M-60 -554L-190 -259L-127 -301L-176 -217L-8 -316L-51 -372L70 -523Z M85 -483L49 -389L144 -462Z','#fffce93c');
        paint(g,'M-380 -450L-273 -479L-508 -45L-585 -14Z M-258 -432L-207 -449L-495 61L-521 48Z','#fffed82f');
        paint(g,'M-549 -18L-265 -12L-296 -8L-201 -8L-227 -1L-516 9Z','#fffdf0ae');
        for(let j=0;j<4;j++){
          const x=-306-j*22;
          ink(g,'M'+x+' -27l-18 49','#13356278',5);
          ink(g,'M'+(x+3)+' -27l-17 46','#fff6c8ad',3);
        }
        g.restore();
      }
      aura(g,136,-204,649,516,'#ffffd473');
      g.restore();
      face(214,'#1642886d');face(211,'#e1ffff56');face(203,'#fff7d785');
      face(192,'#2085bc');face(188,'#69cbdf');face(177,'#80dfeb');
      face(153,'#1477bc');face(149,'#a6eeec');
      for(let i=0;i<36;i++){
        const a=2*pi*i/36;
        g.save();g.rotate(a);
        paint(g,'M-3 -173L1 -171L3 -159L-2 -159Z',i%3?'#e0fff8':'#18396a');
        g.restore();
      }
      dry(g,-111,-154,125,6,-.29,'#fffdeb');
      dry(g,55,189,99,3,-.57,'#196597');
      dry(g,-190,33,88,5,1.18,'#d4f8ef');
      ink(g,'M-114 -100Q-84 -131 -23 -146M-16 -147L9 -148','#ffffeb',4);
    });
    pencilled(tile,.71,'milk');
    function cow(c,x,y,a){
      place(c,x,y,2.43,a);
      dot(c,3,21,29,'#10446759',11);
      paint(c,'M-17 -14Q-57 -22 -46 -7Q-37 0 -17 -5M19 -13Q57 -22 46 -7Q39 1 19 -5',dark);
      paint(c,'M-13 -17Q-25 -30 -22 -37Q-40 -20 -23 -9M13 -17Q25 -30 22 -37Q40 -20 23 -9','#ffbd52',dark,2.6);
      paint(c,'M-27 1Q-30 -26 -2 -25Q30 -28 27 1L23 16H-22Z',cream,dark,2.7);
      paint(c,'M-2 -24Q28 -27 27 -3Q21 11 8 4Q-3 -1 6 -12Z',dark);
      dot(c,-14,-6,2.6,dark);dot(c,15,-6,2.6,cream);
      paint(c,'M-22 22Q-30 3 -2 4Q31 2 25 20Q22 31 -1 28Q-19 28 -22 22','#ffac8f',dark,2.7);
      paint(c,'M-23 18Q0 32 24 13Q24 28 1 27Q-18 27 -23 18','#f77549');
      paint(c,'M-24 -3Q-26 -21 -7 -22L-12 -18L-9 -18Q-18 -14 -24 -3Z M8 -2Q22 9 26 -12Q28 -3 24 7L14 4','#78d4df');
      paint(c,'M-18 11Q-13 5 -1 7L-2 9Z M-24 -24L-20 -16L-23 -14Z',cream);
      for(const j of [-1,1])dot(c,10*j,15,2.1,dark,3.5,-j*.4);
      c.restore();
    }
    function carton(c,x,y,rot,col,stunned){
      place(c,x,y,2.18,rot);
      dot(c,5,22,24,'#1343715c',7);
      paint(c,'M-18 -12L-10 -23H12L19 -13V17L9 22H-18Z',cream,dark);
      paint(c,'M-18 -12L-11 -21H11L19 -13L9 -10Z M-18 7L9 10L19 5V17L9 22H-18Z M-11 -26H11V-21H-11Z',col,dark);
      paint(c,'M10 -10V19M-9 3Q-6 6 -2 3',null,dark);
      paint(c,'M10 -10L19 -13V17L10 21Z','#27354847');
      paint(c,stunned?'M-12 -5l4 5m0 -5l-4 5M0 -5l4 5m0 -5l-4 5':'M-10 -4V0M2 -4V0',null,dark,2.1);
      paint(c,'M-16 -11L7 -10L5 -7L-4 -8L0 -9L-15 -8Z M-9 -20L9 -20L6 -18L-5 -19Z M-15 8L-4 11L-5 12L-15 10Z','#fffdee');
      paint(c,'M10 -9L18 -12L13 7L10 9Z','#7092c66e');
      paint(c,'M-5 18Q-9 15 -4 11Q1 15 -2 17Z','#ffffee');
      for(let j=0;j<4;j++)ink(c,'M'+(3+j*2)+' -18l-2 4','#123862a1',.56);
      c.restore();
    }
    const crest=pencilled(plate(432,400,g=>{g.scale(1.8,1.8);cow(g,120,113,0)}),.71,'milk');
    const tins=['#ff704b','#366ed2','#366ed2'].map((col,i)=>pencilled(plate(256,288,g=>{
      g.scale(2,2);carton(g,64,77,0,col,i===2);
    }),.71,'milk'));
    function shock(c,x,y,rot,stunned){
      place(c,x,y,2.18,rot);
      if(stunned&&stunned<1)for(let j=0;j<3;j++){
        const theta=stunned*14+j*2.09;dot(c,25*cos(theta),-25+sin(theta)*9,3.7,'#ffe286',2.2,theta);
      }
      c.restore();
    }
    // The focal point of every ring, including the last live ripple, is the
    // impact position in the same pump coordinate system as planes/milk.
    const x0=1070+(794-1043)*.656,y0=441+(553-390)*.656;
    return(c,t)=>{
      if(t>=.93){env.pan(c,800,450,1,0,0);return}
      const thicken=ease(t,0,.099),pinch=ease(t,.087,.128);
      const f=Math.max(0,Math.min(1,(t-.097)/.093));
      const dx=911.2-4.544*f,dy=502+5*thicken+(y0-507)*f*f;
      const dip=ease(t,.125,.298),lift=ease(t,.591,.747);
      const eye=ease(t,.244,.335)*(1-ease(t,.593,.684));
      const out=ease(t,.704,.93),track=ease(t,.724,.842);
      const z=(6+1.5*thicken+10.2*dip-11.6*lift)*(1-out)+out;
      const x=(933-15*thicken)*(1-dip)+x0*dip+(121*track-227.656*out);
      const y=491+17*thicken+(y0-508)*ease(t,.115,.248)-103*ease(t,.682,.805)+5*out;
      const px=16*sin(pi*track),py=-8*sin(pi*out);
      // Only the normal repeating drop is held out. The pool and its other
      // moving patches remain visible around the rim right through the dive.
      env.pan({drawImage(node,a,b,w,h){
        if(Math.abs(w/z-154)<.05 && Math.abs(h/z-134)<.05){
          if(t<.745)return;
          c.save();c.globalAlpha=ease(t,.745,.79);c.drawImage(node,a,b,w,h);c.restore();
        }else pump(c,node,a,b,w,h);
      }},x,y,z,px,py);
      if(t>.754)return;
      lens(c,x-.71*px,y-.71*py,z);
      if(f<1){
        // A narrowing neck is attached to the irregular lip already painted
        // on the pump. Gravity stretches it, then its top retracts.
        const neck=2.64*(1-pinch);
        if(neck>.025){
          const path=new Path2D();
          path.moveTo(908.6,498);
          path.quadraticCurveTo(912-neck,503,dx-1.18*neck,dy);
          path.lineTo(dx+1.22*neck,dy);
          path.quadraticCurveTo(911+neck,504,914.6,498);
          ink(c,path,'#fffef3');
        }
        const r=1.8+2.48*thicken,ry=r*(1.08+.51*sin(pi*f));
        const reflection=ease(f,.12,.94);
        c.save();c.globalAlpha=.46*reflection;
        dot(c,dx,548+4*(1-f),r,'#368cb6',ry*.39,.05);c.restore();
        dot(c,dx,dy+.47,r+.27,'#1a769c',ry+.08,.06);
        dot(c,dx,dy,r,'#fffff7',ry,.05);
        dot(c,dx+1,dy+1.44,r*.57,'#b5ecf8',ry*.52);
        dot(c,dx+1,dy-.52,r*.72,'#fffef9',ry*.68);
      }
      c.translate(x0,y0);
      if(t>.187&&t<.262){
        const wave=ease(t,.187,.262),crest=sin(pi*wave);
        const spread=3.8+wave*27;
        c.save();
        c.globalAlpha=1-wave;
        dot(c,0,.1,spread,'#69abc8',spread*.232);
        dot(c,0,.1,spread*.926,'#ffffee',spread*.183);
        for(const side of [-1,1]){
          const p=new Path2D();
          p.moveTo(side*spread,-.1);
          p.quadraticCurveTo(side*(spread-.5),-3*crest,side*(spread+2),-9*crest);
          p.quadraticCurveTo(side*(spread-5),-1,0,-1);
          ink(c,p,'#fffefa');ink(c,p,'#73aec4',.18);
          dot(c,side*(wave*25+3),-13*crest,1.6*crest,'#fffefa',2.7*crest,.52*side);
        }
        c.restore();
      }
      const splash=ease(t,.185,.30),settle=ease(t,.605,.739);
      const size=39.1*splash*(1-settle);
      if(size>.001){
        // A tilted reflection is the playing surface. Its boundary is also
        // the competition circle. Both share centre, radius and perspective.
        const tilt=.214+.786*eye;
        c.scale(1,tilt);
        for(let j=0;j<3;j++){
          const a=(1-settle)*ease(t,.19+j*.016,.31+j*.01);
          if(a<=0)continue;
          const r=39.1*a*(1.17-.053*j);
          c.save();c.globalAlpha=.95*(1-j*.22);
          const p=new Path2D();p.arc(0,0,r,0,2*pi);
          ink(c,p,j%2?'#fffef1':'#51b4ce',.36+.09*j);c.restore();
        }
        c.save();c.beginPath();c.arc(0,0,size,0,2*pi);c.clip();
        c.scale(size/580,size/580);
        c.drawImage(tile,-1030,-675);
        const chase=ease(t,.274,.452),stun=ease(t,.472,.594),strike=ease(t,.447,.477);
        const win=ease(t,.392,.587);
        const ring=new Path2D();ring.arc(0,0,145,-pi*.5,-pi*.5+2*pi*win);
        ink(c,ring,'#fffced',11);
        place(c,0,0,1,.10*sin(t*19));
        c.drawImage(crest,-120,-113,240,400/1.8);c.restore();
        for(const side of [-1,1]){
          const k=side>0?stun:0;
          const xx=side*(503-404*chase+415*k),yy=(174-208*chase)*side+302*k;
          c.save();c.translate(xx,yy);c.scale(side,1);
          c.globalAlpha=sin(pi*chase)+sin(pi*k);
          paint(c,'M12 16Q167 62 388 181Q158 53 12 32M57 64Q153 92 285 153Q128 70 57 64','#fffcea');c.restore();
          const spin=-side*.39*(1-chase)+k*3.34+.08*sin(32*t);
          place(c,xx,yy,1,spin);
          c.drawImage(tins[side<0?0:k>0?2:1],-64,-77,128,144);c.restore();
          shock(c,xx,yy,spin,k);
        }
        if(strike>0&&strike<1)dot(c,-86+177*strike,34-68*strike-60*sin(pi*strike),17,cream,11,-.31);
        if(stun>0&&stun<1){
          for(let i=0;i<15;i++){
            const a=(i-7)*.18,r=sin(pi*stun)*(i%3+1)*4.1;
            dot(c,86+281*cos(a)*stun,-34+230*sin(a)*stun-138*sin(pi*stun),r,cream,r*.58,a);
          }
        }
        c.restore();
        if(t<.296||t>.625){
          const fade=.58*(1-ease(t,.19,.296)+ease(t,.625,.73));
          c.save();c.globalAlpha=fade;
          dot(c,0,0,size,'#f8ffffeb');
          dot(c,0,-.68*size,.37*size,'#ffffff',.071*size,.074);
          c.restore();
        }
      }
      c.restore();
      finish(c,.35*eye);
    };
  }
  function sushi(env){
    const {ease,place,paint,vert,dot,plate,ink}=tools(env);
    // Re-run the title's own dish painter once, lifting its salmon onto a
    // separate cel. The wasabi, empty place, tea and chopsticks stay behind.
    const sprite=plate(1152,636,()=>{});
    const cut=sprite.getContext('2d');
    const riceScale=.679*1.13;
    const seatX=1031+.679*(-9*cos(-.059)-25*sin(-.059));
    const seatY=552+.679*(-9*sin(-.059)+25*cos(-.059));
    const counter=concentrate('sushi',.78,332,299,1056,570,2,g=>{
        let depth=0;
        return new Proxy(g,{get(_,key){
          if(key==='translate')return(x,y)=>{
            if(x===-9&&y===25){
              depth=1;
              cut.save();cut.translate(576,569);cut.scale(5*riceScale,5*riceScale);cut.rotate(-.059);
            }else (depth?cut:g).translate(x,y);
          };
          if(key==='restore')return()=>{
            if(depth){cut.restore();if(!--depth)g.restore()}
            else g.restore();
          };
          if(key==='save')return()=>{
            if(depth){cut.save();depth++}else g.save();
          };
          const ctx=depth?cut:g;
          const value=ctx[key];
          return typeof value==='function'?value.bind(ctx):value;
        },set(_,key,v){(depth?cut:g)[key]=v;return true}});
    });
    pencilled(sprite,.78,'sushi');
    // The upper bevel catches the shadow of the room, the lower edge its sunset.
    const blade=pencilled(plate(2020,238,g=>{
      g.translate(1580,120);g.scale(4,4);
      const shape='M-349 -21L97 -13Q76 7 -65 10L-349 12Z';
      paint(g,shape,vert(g,-21,10,'#703f58','#574364','#b59aa2','#f5be8a','#fff4bc'),'#351d3a',1.6);
      g.save();g.clip(new Path2D(shape));
      paint(g,'M-324 -13L-112 -15L-153 -9L-106 -9L-218 -4L-195 -6L-345 3Z','#ffba6c79');
      paint(g,'M-292 8L-38 6Q68 4 90 -10Q65 10 -292 10Z','#fff9bb');
      paint(g,'M-259 -18L-223 -18L-257 7L-293 7Z M-205 -17L-197 -16L-227 7L-235 7Z M-149 -19L-132 -16L-164 8L-180 9Z M-89 -18L-53 -18L-61 7L-105 9Z','#fffbc667');
      for(let i=0;i<18;i++)dry(g,-284+i*20,-3+5*sin(i*7),9+6*cos(i),.68,-.21,i%2?'#fffbe48b':'#71343b78');
      for(let j=0;j<6;j++)ink(g,'M'+(-112+j*3.2)+' -12l-9 12','#6735469a',.65);
      ink(g,'M-201 8L-122 7M-96 7L-48 6M33 1L54 -2M64 -4L85 -10','#fffce2',1.2);
      g.restore();
      paint(g,'M-385 -26L-290 -22L-292 14L-391 22Z','#582034','#361934',2);
      paint(g,'M-315 -23L-291 -21L-293 13L-315 15Z','#d99453');
    }),.78,'sushi');
    return(c,t)=>{
      if(t>=.93){env.pan(c,800,450,1,0,0);return}
      const pickup=ease(t,.055,.19),travel=ease(t,.144,.431);
      const drop=ease(t,.398,.498),withdraw=ease(t,.435,.665);
      const lift=pickup-drop;
      const x=593+(seatX-593)*travel,y=627+(seatY-627)*travel-93*lift;
      const out=ease(t,.588,.93);
      const watch=ease(t,.522,.728),soft=sin(pi*out);
      const z=5.61-2.63*ease(t,.062,.391)-.79*watch-1.19*out;
      const px=-39*soft,py=10*soft;
      const cx=x+53*sin(pi*travel)+95*watch-321*out,cy=y-51-88*watch+20*out;
      const tilt=-.056+.086*lift;
      function foreground(){
        c.save();
        c.globalAlpha=1-drop;
        dot(c,x+7+16*lift,628-58*travel,73-12*lift,'#6f183c65',10-4*lift,tilt);
        c.restore();
        if(withdraw<1){
          // The blade slides beneath the nigiri, carries it across the
          // counter and slides clear while the rice settles into its shadow.
          place(c,x-867*withdraw,y-5*(1-drop)-17*withdraw,1,tilt-.052*withdraw);
          c.drawImage(blade,-395,-30,505,59.5);
          const gleam=927-x+867*withdraw;
          if(gleam>-235&&gleam<74){
            c.save();c.clip(new Path2D('M-349 -21L97 -13Q76 7 -65 10L-349 12Z'));
            dry(c,gleam,-2,30,6,-.82,'#ffe79fab');
            dry(c,gleam+9,-8,44,2,-.82,'#fffbc7c7');c.restore();
          }
          c.restore();
        }
        c.save();
        c.translate(x,y-5*(1-drop));c.rotate(tilt+.056);
        c.drawImage(sprite,-576/5,-569/5,1152/5,636/5);c.restore();
      }
      if(z>1.25)env.pan({drawImage(node,a,b,w,h){
        if(+node.dataset.depth!==.78){c.drawImage(node,a,b,w,h);return}
        counter(c,node,a,b,w,h);
        c.save();c.translate(a,b);c.scale(z,z);foreground();c.restore();

      }},cx,cy,z,px,py);
      else env.pan(c,cx,cy,z,px,py);
    };
  }
  Object.assign(window.PocketIntros,{magnets,milk,sushi});
})();


/* In the two horror films, objects from the original builds carry the camera
   between rooms. No player footage or screenshots of a menu are composited. */
(()=>{
  'use strict';
  const {sin,cos,PI,pow,max,min}=Math;
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const ease=(t,a,b)=>smooth((t-a)/(b-a));
  const mix=(a,b,t)=>a+(b-a)*t;
  const rect=(g,x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  function lens(g,plate,x,y,s){
    const X=min(0,max(1600-1600*s,800-x*s));
    const Y=min(0,max(900-900*s,450-y*s));
    g.drawImage(plate,X,Y,1600*s,900*s);
  }
  function sheet(w=1600,h=900){
    const o=document.createElement('canvas');o.width=w;o.height=h;return o;
  }
  function graded(image,filter){
    const art=sheet(),c=art.getContext('2d');
    c.filter=filter;c.drawImage(image,0,0,1600,900);
    return art;
  }
  function shade(g,weight){
    const v=g.createRadialGradient(800,423,220,800,423,918);
    v.addColorStop(0,'#01031600');v.addColorStop(1,weight);rect(g,0,0,1600,900,v);
  }
  function arc(c,x,y,r,a,b,color,w){
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke();
  }
  // Separate the values in the submitted build into the five pigments of
  // the Watchers print. Cyan only catches wet highlights. On a dark edge the
  // interleaved violet pencil strokes turn in the same direction as the glass.
  function enamel(image,lightBoost){
    const base=graded(image,'brightness('+lightBoost+') saturate(.82)');
    const ctx=base.getContext('2d'),im=ctx.getImageData(0,0,1600,900),p=im.data;
    const tones=[[3,5,18],[13,17,46],[28,47,74],[51,111,129],[120,201,201],[228,255,247]];
    const lut=Array.from({length:256},(_,l)=>{
      const v=5*l/255,i=min(4,v|0);
      return tones[i].map((c,k)=>mix(c,tones[i+1][k],v-i));
    });
    for(let y=0,j=0;y<900;y++)for(let x=0;x<1600;x++,j+=4){
      const R=p[j],G=p[j+1],B=p[j+2], L=(R*.247+G*.593+B*.16)|0;
      const col=lut[L],step=x<1599?p[j+5]-G:0,edge=absVal(step);
      const plum=max(0,(R-G)*.52)+min(13,edge*.43);
      p[j]=col[0]+plum;p[j+1]=col[1]+(G-L)*.19+max(0,step*.58);
      p[j+2]=col[2]+plum*.98+step*.28;
    }
    ctx.putImageData(im,0,0);
    return base;
  }
  const absVal=Math.abs;
  // Map the bedroom to an actual curved cornea once, with its lamp on the
  // optical axis. Turn the distant periphery into the dry engraved iris edge,
  // instead of laying a hard-edged circular crop across the eye.
  function cornea(room,pick){
    const n=1460,ball=sheet(n,n),ctx=ball.getContext('2d');
    const src=room.getContext('2d').getImageData(0,0,1600,900).data;
    const im=ctx.createImageData(n,n),p=im.data;
    for(let y=0,j=0;y<n;y++)for(let x=0;x<n;x++,j+=4){
      const dx=x-730,dy=y-730,r2=(dx*dx+dy*dy)/532900;
      if(r2>=1)continue;
      const q=.83+.23*r2,xx=1006+dx*q,yy=277+dy*q;
      const U=xx>1460?1460+139*(1-139/(xx-1321)):xx;
      const V=yy<112?111*111/(223-yy):yy;
      const k=4*((U|0)+1600*min(899,V|0));
      const fall=1-.63*smooth((r2-.18)/.74);
      p[j]=src[k]*fall+12*r2;p[j+1]=src[k+1]*fall+22*r2;
      p[j+2]=src[k+2]*fall+42*r2;
      p[j+3]=255*(1-smooth((r2-.55)*2.25));
    }
    ctx.putImageData(im,0,0);
    // Taper the individual nib marks to match the iris in planes/bitter.js.
    ctx.save();ctx.translate(730,730);
    for(let i=0;i<470;i++){
      const a=i*2.399963,r=pick(636,721),len=pick(21,116);
      ctx.save();ctx.rotate(a);
      ctx.fillStyle=['#8eddd03b','#a7a8ff25','#03071b91'][i%3];
      ctx.beginPath();ctx.moveTo(r,0);ctx.lineTo(r-len*.72,-pick(.72,5));
      ctx.lineTo(r-len,-10);ctx.lineTo(r-len*.36,2.4);ctx.fill();ctx.restore();
    }
    ctx.restore();
    window.PocketPrint?.(ctx,.39,'bitter');
    return ball;
  }
  function bitter({pan,images,pick,ink,dot,aura,star,tau,art}){
    const booth=enamel(images[0],2.05);
    const room=cornea(enamel(images[1],1.31),pick);
    const pane=booth.getContext('2d');
    pane.save();pane.globalCompositeOperation='screen';pane.globalAlpha=.54;
    // Real reflections from the broken mirror in the glass of the booth.
    pane.drawImage(art,1240,731,360,169,0,0,525,900);
    pane.globalAlpha=.28;
    pane.drawImage(art,587,0,309,802,1054,0,546,900);
    pane.restore();
    window.PocketPrint?.(pane,.39,'bitter');
    const rain=Array.from({length:339},()=>[pick(-100,1910),pick(0,1070),pick(.32,2.2)]);
    const beads=Array.from({length:68},()=>[pick(-68,1825),pick(-220,1100),pick(1,7),pick(-1,1)]);
    // The bedroom and the booth both live on the *same* cornea. The room
    // changes only once, while the player's eyes are fully closed. Both lights
    // land in the same spot and eventually become the glint in the cover eye.

    const arcs=Array.from({length:63},(_,i)=>[i/63*tau,pick(.012,.064),pick(.78,1.01),pick(.37,1.4)]);
    function eyelids(c,v){
      if(v<=0)return;
      const h=1980*pow(1-v,1.57),middle=453+58*v;
      c.save();c.translate(800,middle);c.rotate(-.058);
      for(const dir of [-1,1]){
        c.save();c.scale(1,dir);
        const y=h*.66-6;
        const line='M-948 '+(y*.29)+' Q-126 '+(y*1.97)+' 940 '+(y*.275);
        ink(c,line+' L960 1021 H-963Z','#010210');ink(c,line,'#17142c',7);
        c.translate(0,-3);ink(c,line,dir>0?'#5e918d9a':'#524185ab',2);
        if(dir<0){
          for(let i=-12;i<=12;i++){
            const x=65*i,f=(x+948)/1888;
            const p=y*(.29*(1-f)**2+3.94*(1-f)*f+.275*f*f)+4;
            ink(c,'M'+x+' '+p+'q'+(x*.015)+' -8 '+(x*.031)+' -'+(15+9*sin(i*8)**2)+'q0 12 8 20','#0b091eeb');
          }
        }
        c.restore();
      }
      if(v>.983){c.globalAlpha=ease(v,.983,1);rect(c,-1010,-1020,2020,2040,'#010210')}
      c.restore();
    }
    // Follow the drawn highlight at local (-16,-21) on the tilted iris.
    // Perspective removes the room by contracting it to that pinpoint.
    function reflected(c,t,x,y,z){
      const u=ease(t,.458,.792),size=106*z*(1-.5*u)*(1-ease(t,.658,.779));
      if(size<.25)return;
      const cx=x-z*(21-2*sin(t*6.8)),cy=y-z*(16-.65*cos(t*6));
      c.save();c.translate(cx,cy);c.rotate(-.269*u);
      c.drawImage(room,-size,-size,2*size,2*size);
      c.globalCompositeOperation='screen';
      const lamp=.45+.55*pow(max(0,sin(56*t+.4)),2);
      c.globalAlpha=lamp;
      aura(c,0,0,size*.34,size*.27,'#97fff686');
      aura(c,0,0,size*.15,size*.14,'#d6fffbe7');
      aura(c,0,0,size*.48,size*.006,'#aaf8f1c0');
      c.globalAlpha=sin(u*PI)*.93;
      for(const [a,d,f,w] of arcs)arc(c,0,0,size*f,a+t*.18,a+d+t*.18,'#9fe9ff86',w*max(.1,size/450));
      aura(c,-size*.53,-size*.56,size*.62,size*.38,'#85fff967');
      arc(c,0,0,size*.878,3.99,4.41,'#ecfffdbd',size*.006);
      arc(c,0,0,size*.945,.62,1.35,'#6d83e663',size*.004);
      c.restore();
    }
    return(g,t)=>{
      const close=ease(t,.264,.356),blink=close*(1-ease(t,.37,.469));
      if(t<.365){
        const drift=ease(t,.014,.354),zoom=1.05+.92*drift;
        const cx=815+75*drift,cy=450-49*drift+84*close;
        lens(g,booth,cx,cy,zoom);
        const ox=800+(902-cx)*zoom,oy=450+(419-cy)*zoom;
        g.save();g.globalCompositeOperation='screen';
        aura(g,ox,oy,539,561,'#1f99c944');aura(g,ox,oy+81,210,133,'#9247e140');
        aura(g,1447,761,562,411,'#78185342');
        for(const [x,y,d] of rain){
          const v=(y+t*5272*d)%1070-105;
          ink(g,'M'+(x-v*.21)+' '+v+'l'+(-9*d)+' '+(39*d),d>1.72?'#c0edff63':'#6bbbe643',d*.82);
        }
        for(const [x,y,r,a] of beads){
          const X=x-111*drift*(1+a*.39),Y=y+t*r*r*16;
          dot(g,X,Y,r,'#83b9ee26',r*1.45);arc(g,X,Y,r*.83,.41,2.13,'#b2f6eb83',1);
          dot(g,X-r*.21,Y-r*.77,r*.28,'#bcfffe',r*.165,-.6);
        }
        const call=pow(max(0,sin(t*58+.8)),2);
        g.globalAlpha=.3+.65*call;aura(g,ox,oy,125,120,'#78e9f6a0');
        for(let i=0;i<3;i++){
          const w=(t*6+i/3)%1;
          g.globalAlpha=(1-w)*.75;arc(g,ox,oy,14+146*w*w,0,tau,'#a8eeffae',1.6);
        }
        g.restore();shade(g,'#03051cec');
      }else{
        const pull=ease(t,.438,.896),back=ease(t,.551,.921),sway=sin(back*PI);
        const z=1+10.3*(1-pull)**4.12,cx=1093-293*back+34*sway,cy=352+98*back;
        const px=26*sway,py=-16*sway;
        // Locate the physical pupil on its own plane, including clamped camera motion.
        const eyeX=min(0,max(1600*(1-z),800-(cx-.39*px)*z))+1116*z;
        const eyeY=min(0,max(900*(1-z),450-(cy-.39*py)*z))+365*z;
        pan(g,cx,cy,z,px,py);
        if(t<.79)reflected(g,t,eyeX,eyeY,z);
        if(t>.613&&t<.892){
          const spark=sin(PI*ease(t,.613,.892));
          const x=min(0,max(1600*(1-z),800-(cx-.76*px)*z))+942*z;
          const y=min(0,max(900*(1-z),450-(cy-.76*py)*z))+552*z;
          g.save();g.globalCompositeOperation='screen';g.globalAlpha=spark;
          aura(g,x,y,220,128,'#33f9cda0');aura(g,x,y,291,5,'#c7fffba5');star(g,x,y,12,'#f1fff5');
          g.restore();
        }
      }
      eyelids(g,blink);
    };
  }
  // No workbench cutaway. The player never leaves the corridor. The pouch
  // hinges up from the lower edge, the two carried parts move to their actual
  // sockets and the return pulse reaches the standing water under the specimen.
  function evacuation({art,images,pick,ink,aura,vert,dot,dust}){
    // Sample two strips of the damp plaster in the original corridor. Repeat
    // them out of phase, at different scales, to weather the raised canvas and
    // scuff the edges of the actual kit. The corridor casts a greenish top
    // light; the pulse of its red emergency light travels across the same face.
    const wall=art.getContext('2d').getImageData(2,173,144,457).data;
    const weather=(ctx,metal)=>{
      const {width:w,height:h}=ctx.canvas;
      const im=ctx.getImageData(0,0,w,h),p=im.data;
      for(let y=0,j=0;y<h;y++){
        const b=4*144*((y+69)%457),f=4*144*((y*3+159)%457);
        for(let x=0;x<w;x++,j+=4){
          if(p[j+3]<120)continue;
          const relief=wall[b+(x%144)*4+1]*.73+wall[f+((3*x+y)%144)*4+1]*.27;
          const tooth=(relief-43)*.38+pick(-3,3);
          const edge=metal && x>0&&x<w-1 ? max(0,p[j+5]-p[j+1]-13)*.16 : 0;
          const green=(p[j+1]*.68+p[j]*.19+p[j+2]*.13);
          const k=metal?.65:.48;
          p[j]=mix(p[j],green,k)*.86+tooth+edge;
          p[j+1]=mix(p[j+1],green,k)*1.03+tooth+edge;
          p[j+2]=mix(p[j+2],green,k)*.935+tooth+edge;
        }
      }
      ctx.putImageData(im,0,0);
    };
    const fibre=sheet(1560,837),b=fibre.getContext('2d');
    const rim='M39 207 Q41 89 163 75 L395 67 Q592 28 769 61 L1266 53 Q1413 35 1490 104 Q1538 152 1520 266 L1538 740 L1466 852 L102 856 Q-21 800 18 538Z';
    const fold='M108 276 Q130 217 212 210 L1338 198 Q1430 212 1450 273 L1457 771 L98 788Z';
    ink(b,rim,vert(b,51,820,'#5f6452','#323a33','#090e10','#161913'));
    ink(b,rim,'#04090a',13);
    b.save();b.clip(new Path2D(rim));
    for(let i=0;i<27;i++){
      const x=pick(24,1453),y=pick(31,765);
      ink(b,'M'+x+' '+y+'q-17 -51 27 -164l-13 75 31 66Z','#02070926');
    }
    for(let i=0;i<460;i++){
      rect(b,0,2*i,1560,1,'#020e0c54');rect(b,i*3.5,0,.76,840,'#cdc79425');
    }
    ink(b,fold,'#0a1011');ink(b,fold,'#111616',34);
    ink(b,fold,'#353933',18);
    b.save();b.setLineDash([3.3,4.2]);ink(b,fold,'#929582',10);b.restore();
    for(const x of [217,1275]){
      rect(b,x,26,93,191,'#0b1113');rect(b,x+8,28,78,182,'#393e32');
      for(let j=0;j<27;j++)rect(b,x+9,31+j*6,76,2,'#181d1d');
      rect(b,x-8,87,111,62,'#0f1517');rect(b,x-6,88,105,10,'#828276');
      rect(b,x+6,102,83,31,'#222726');rect(b,x+29,102,35,31,'#6e2b24');
    }
    // Satin stitch, zipper pull and empty elastic loops in the spare pocket.
    b.setLineDash([6,5]);
    ink(b,'M177 180L1388 157 M180 186L1388 163','#a39a7792',1.4);
    ink(b,'M965 257V705M972 257V705','#d0b79a70',2);b.setLineDash([]);
    ink(b,'M1454 315l-18 139 -33 -7 29 -141Z','#555b4e');
    ink(b,'M1435 337l-16 87 -8 5 17 -90Z','#111a1c');
    for(const y of [294,496]){
      rect(b,1051,y,317,170,'#232b27');rect(b,1063,y+7,292,148,'#111517');
      for(let j=0;j<18;j++)rect(b,1059,y+10+j*8,308,2,'#626c6426');
    }
    dust(b,0,25,1556,810,'#e5dcab4a',18900,1.7);
    dust(b,0,25,1556,810,'#07081188',19800,1.44);b.restore();
    // Raised piping, compressed lining and stress folds catch the lamp along
    // the same side as the metal frame in the hall.
    b.save();b.clip(new Path2D(rim));
    for(let i=0;i<52;i++){
      const X=pick(114,1446),y=pick(72,115),w=pick(2,31);
      ink(b,'M'+X+' '+y+'l'+(-w)+' '+(w*1.86)+'l11 -16 24 -13Z','#0515124a');
    }
    for(const x of [180,965,1064,1384]){
      for(let i=0;i<6;i++){
        const X=x+pick(-21,12),Y=pick(245,709);
        ink(b,'M'+X+' '+Y+'q4 -40 17 -71l-9 44 3 25Z','#b8c39913');
      }
    }
    ink(b,'M45 208Q47 98 169 83L389 74Q604 40 758 69L1255 60Q1410 44 1470 105','#c7d2b966',6);
    ink(b,'M110 277Q136 218 218 220L1340 209Q1419 220 1445 273','#bac8b387',4);
    b.restore();
    weather(b,false);
    // Store a second image for each moving part's cast shadow. Its distance
    // from the socket changes with the height of that component above the kit.
    const hardware=images.slice(1).map(image=>{
      const card=sheet(1020,669),q=card.getContext('2d');
      q.drawImage(image,65,64,890,538);
      weather(q,true);
      const shadow=sheet(1020,669),v=shadow.getContext('2d');
      v.filter='blur(19px) brightness(0)';v.drawImage(card,0,0);
      return {card,shadow};
    });
    function piece(c,k,x,y,s,a,lift=0){
      const {card,shadow}=hardware[k];
      c.save();c.translate(x,y);c.rotate(a);
      c.save();c.translate(-8-24*lift,(k?6:21)+86*lift);
      c.scale(s,s);c.globalAlpha=.88-.48*lift;
      c.drawImage(shadow,-65,-64);c.restore();
      c.scale(s,s);c.drawImage(card,-65,-64);c.restore();
    }
    function kit(c,t,up,down,ring){
      const reach=ease(t,.222,.448),tilt=1-up+down;
      const lean=sin(PI*ease(t,.302,.715));
      c.save();c.translate(815-103*tilt-19*lean+31*sin(reach*PI),1519-1056*up+1189*down-24*lean);
      c.rotate(.135*tilt-.064+.031*reach+.039*lean);
      const magnify=.76+.157*reach+.035*lean;
      c.transform(magnify,.012*tilt,-.112*tilt-.039,magnify*(.8+.145*reach),0,0);
      c.translate(-780,-465);
      c.drawImage(fibre,0,0);
      const x=184,y=250,s=1.69;
      piece(c,0,x,y,445*s/890,0);
      for(let i=0;i<2;i++){
        const u=i?ease(t,.463,.565):ease(t,.364,.468);
        const lift=sin(PI*u),scale=158*s/890*(1+lift*.175);
        const X=mix(1075,x+184*s,u),Y=mix(i?302:499,y+(i?44:134)*s,u);
        piece(c,i+1,X,Y-lift*71,scale,(i?-.045:.035)*(1-u)+.09*lift,lift);
        if(lift>0){
          c.save();c.globalAlpha=lift*.52;c.globalCompositeOperation='screen';
          aura(c,X+99,Y-lift*71+27,130,12,'#d5f7ea80');c.restore()
        }
      }
      c.save();c.clip(new Path2D(rim));
      const lamp=pow(max(0,sin(t*35+.3)),4);
      c.globalCompositeOperation='screen';
      const lx=398+292*lean;
      aura(c,lx,103,597,367,'#d8ffd72f');
      aura(c,lx+173,148,270,110,'#b3cba128');
      c.globalAlpha=.32+.66*lamp;
      aura(c,1056,82,442,390,'#fa311b37');
      aura(c,1001,156,310,8,'#ec332844');
      c.restore();
      const ledX=x+379*s,ledY=y+205*s;
      c.save();c.globalCompositeOperation='screen';c.globalAlpha=ease(t,.562,.576);
      dot(c,ledX,ledY,7.5,'#ffb65d');aura(c,ledX,ledY,58,57,'#ff4213ac');
      aura(c,ledX,ledY,282,6,'#f01d1696');
      c.globalAlpha*=ring;
      aura(c,x+108*s,y+128*s,255,167,'#e795432c');
      for(let j=0;j<3;j++){
        const w=(t-.565)*7+j*.22;
        if(w<0||w>1)continue;
        c.globalAlpha=.83*ring*(1-w);
        arc(c,x+102*s,y+126*s,81+418*w,-.71,.71,'#fdd18f',1.8);
      }
      c.restore();
      const vignette=c.createRadialGradient(733,432,89,775,470,795);
      vignette.addColorStop(0,'#dbedb010');vignette.addColorStop(.51,'#181d1307');vignette.addColorStop(1,'#000512bd');
      c.save();c.clip(new Path2D(rim));rect(c,0,0,1560,850,vignette);c.restore();
      c.restore();
    }
    const motes=Array.from({length:97},()=>[pick(-47,1810),pick(0,960),pick(.5,2.2),pick(0,6)]);
    return(g,t)=>{
      const duck=ease(t,.198,.442),rise=ease(t,.607,.862),end=ease(t,.67,.934);
      const up=ease(t,.243,.406),down=ease(t,.579,.74);
      const z=1+(1.013+.104*ease(t,0,.23)-.68*duck)*(1-end);
      const cx=1145-251*duck-94*end,cy=374+366*duck-290*rise;
      const x=min(0,max(1600*(1-z),800-cx*z));
      const y=min(0,max(900*(1-z),450-cy*z));
      const danger=1-ease(t,.69,.929);
      const ring=sin(PI*ease(t,.563,.781));
      g.save();g.translate(x,y);g.scale(z,z);
      g.drawImage(art,0,0);
      if(danger>.001){
        const lamp=pow(max(0,sin(t*35+.3)),4);
        g.save();g.globalCompositeOperation='screen';
        g.globalAlpha=danger*(.33+.67*lamp);
        aura(g,989,64,313,171,'#c52f14ba');aura(g,988,66,137,8,'#ff601dbe');
        aura(g,986,671,125,263,'#f13b135e');
        g.globalAlpha=danger*.68;
        ink(g,'M1133 84L1006 611L1326 611L1148 82Z',vert(g,82,630,'#f8ffdc39','#b0eedf08','#9eb7ba05'));
        aura(g,1140,88,70,61,'#e6fff394');
        g.restore();
        // Under the same red ceiling lamp, a sound wave flexes the reflected
        // specimen. The distortion stays below its feet and dies out at the wall.
        if(t>.573){
          const reach=ease(t,.572,.865);
          for(let k=0;k<3;k++){
            const u=(reach-k*.11)*1.27;
            if(u<0||u>=1)continue;
            g.save();g.translate(962+u*50,674-u*14);g.scale(1,.269);
            g.globalAlpha=.69*sin(u*PI);
            // Broken glints survive only on the crest, never perfect ellipses.
            for(let j=0;j<19;j++){
              const a=-3.04+j*.18+.033*sin(j*7),end=a+.11+.07*sin(j*4),r=max(1,335*u+2.7*sin(j*18+t*24));
              arc(g,0,0,r,a,end,'#9fae9e',2+1.6*sin(j*5));
              arc(g,0,0,r+5,a,end,'#172325',5);
              if(j>=7&&j<11)arc(g,0,0,r-1,a,end,'#fae0cd',2.6)
            }g.restore();
          }
          g.globalAlpha=danger*.78;
          for(let j=0;j<25;j++){
            const py=527+j*8.3,w=sin(14*j+18*t)*26;
            dot(g,992-j*2+w,py,10+13*sin(j*134)**2,'#ff8b5335',1.36,-.056);
          }
        }
      }
      g.restore();
      const bend=duck-rise;
      if(bend>0)rect(g,0,0,1600,900,'rgba(1,6,10,'+bend*.53+')');
      if(up>0&&down<1)kit(g,t,up,down,ring);
      if(danger>.001){
        g.save();g.globalAlpha=danger;
        for(const [a,b,r,phase] of motes){
          dot(g,(a-62*t*r+2112)%1920-65,b+sin(t*3+phase)*39-208*bend*r,.7*r,'#dbdfc44c');
        }
        shade(g,'#010616e0');g.restore();
      }
    };
  }
  Object.assign(window.PocketIntros,{bitter,evacuation});
})();




/* Use the same geometry as the tower in horizons.js and the iris in bitter.js.
   The destination of one camera move becomes the origin of the next. */
(()=>{
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const ease=(t,a,b)=>smooth((t-a)/(b-a));
  const rect=(g,x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  function lens(g,plate,x,y,s){
    const X=Math.min(0,Math.max(1600-1600*s,800-x*s));
    const Y=Math.min(0,Math.max(900-900*s,450-y*s));
    g.drawImage(plate,X,Y,1600*s,900*s);
  }
  function sheet(w=1600,h=900){
    const o=document.createElement('canvas');o.width=w;o.height=h;return o;
  }
  function shade(g,weight){
    const v=g.createRadialGradient(800,423,220,800,423,907);
    v.addColorStop(0,'#01031600');v.addColorStop(1,weight);rect(g,0,0,1600,900,v);
  }
  function moderator({art,pick,dot,ink,vert,aura,zh}){
    const dark='#0d242e',paper='#ffe3ae',light='#bafadf',signal='#fa542e';
    const cards=sheet(2400,1320),c=cards.getContext('2d');
    rect(c,0,0,2400,1320,vert(c,0,1320,'#07111d','#0e2e36','#0a1b23'));
    for(let i=0;i<50;i++){
      const x=pick(0,2400);
      rect(c,x,0,pick(.45,2),1320,'#92e6d210');
    }
    // The repeating window turns into one post in the review queue.
    for(let i=0;i<5;i++)for(let j=0;j<4;j++){
      const x=i*520-68,y=j*301+53,focus=i===2&&j===2;
      c.save();c.translate(x,y);c.rotate(focus?-.054:pick(-.05,.05));
      if(!focus)c.globalAlpha=.24;
      rect(c,-7,12,416,242,'#010c16a1');
      rect(c,0,0,417,243,focus?vert(c,0,245,'#ff815e','#eb4e3b'):'#598b85');
      ink(c,'M385 243V211H417Z','#ab3b30');
      ink(c,'M385 243H417V211Z',dark);
      for(const a of [28,48,368,388]){
        dot(c,a,12,6,dark);
        ink(c,'M'+a+' 11 q-6 -41 9 -39 q10 0 9 15',dark,6);
        ink(c,'M'+a+' 10 q-6 -40 9 -38 q9 0 9 14',paper,2);
      }
      dot(c,60,78,26,paper);dot(c,60,74,9,dark);dot(c,60,93,16,dark,7);
      c.fillStyle='#142c34';c.font='bold 25px Consolas,monospace';
      c.fillText(focus?'POST_042':'POST_0'+(30+j*5+i),108,89);
      for(let k=0;k<3;k++)rect(c,34,132+k*23,pick(188,333),7,'#61272770');
      if(focus){
        c.lineWidth=7;c.strokeStyle=paper;c.lineCap='round';
        for(let k=0;k<2;k++){
          c.beginPath();c.ellipse(315+18*k,77-14*k,18,10,-.67,0,6.283);c.stroke();
        }
      }
      c.restore();
    }
    return (g,t)=>{
      const follow=ease(t,0,.18),up=ease(t,.108,.351),zoom=ease(t,.195,.495);
      if(t<.51){
        const s=1+1.19*follow+2.57*up+11*zoom**3;
        lens(g,art,800+224*follow+37*up,450+47*follow-187*up,s);
        // Wire supports in the near plane move faster than the train.
        for(let i=0;i<3;i++){
          const x=1670+i*740-3080*ease(t,.01,.234);
          const w=i===1?95:44;
          ink(g,'M'+x+' -20h'+w+'l-113 970h-'+w+'Z','#081b27');
          ink(g,'M'+(x+w)+' -20l-113 970','#825444',4);
        }
      }
      if(t<.376)return;
      const open=ease(t,.376,.55),scan=ease(t,.466,.843);
      g.save();
      const w=92+756*open,h=85+391*open;
      g.beginPath();g.rect(800-w,450-h,2*w,2*h);g.clip();
      g.fillStyle=paper;g.fillRect(0,0,1600,900);
      g.globalAlpha=ease(t,.402,.495);
      const s=1+.51*ease(t,.598,.933);
      g.translate(800,450);g.scale(s,s);
      g.translate(-818-371*scan,-458-303*scan);
      g.drawImage(cards,0,0);
      const y=550+451*ease(t,.488,.897);
      rect(g,0,y-82,2400,82,vert(g,y-82,y,'#c1ffdb00','#90ffcc4a'));
      rect(g,0,y,2400,2,light);
      g.restore();
      if(t>.55){
        g.save();g.globalAlpha=ease(t,.70,.9);g.translate(800,450);
        g.rotate(-.054);
        for(const ax of [-1,1])for(const ay of [-1,1]){
          g.save();g.scale(ax,ay);ink(g,'M289 211H349V151',light,3);g.restore();
        }
        g.restore();
      }
      for(let y=0;y<900;y+=5)rect(g,0,y,1600,1,'#08152320');
      shade(g,'#02101894');
    };
  }
  function vere({art,pick,ink,dot,vert,aura,star}){
    const rose='#ffbace',navy='#2c2048',cream='#fff5ec';
    // Below the arch there is no ground. Loose window chrome falls into a staircase.
    const sky=sheet(1600,1950),p=sky.getContext('2d');
    rect(p,0,0,1600,1950,vert(p,0,1950,'#6666ba','#ecb8d5','#765888','#2e244a'));
    for(let i=0;i<130;i++){
      const x=pick(0,1600),y=pick(0,1950);
      dot(p,x,y,pick(.4,3),cream);
      if(i%8===0)star(p,x,y,8,cream);
    }
    for(let j=0;j<3;j++){
      p.save();p.translate(0,340+j*560);
      for(let i=0;i<37;i++){
        const x=i*47-39,y=145*Math.sin(i*.29+j*3.1)+pick(-25,47);
        dot(p,x,y,pick(92,182),vert(p,y-134,y+110,'#fff6ff60','#e5b9f224','#e4b2e100'),pick(60,123));
      }
      p.restore();
    }
    const chips=Array.from({length:64},()=>[pick(0,1600),pick(0,1700),pick(3,28),pick(0,6)]);
    function box(g,w,h,col){
      rect(g,-w/2+9,-h/2+13,w,h,navy);rect(g,-w/2-4,-h/2-4,w+8,h+8,navy);
      rect(g,-w/2,-h/2,w,h,cream);rect(g,7-w/2,7-h/2,w-14,h-14,col);
    }
    return (g,t)=>{
      const push=ease(t,0,.365),fall=ease(t,.313,.869);
      if(t<.403)lens(g,art,800+332*push,450-121*push,1+.93*push+6.85*push**4);
      if(t<.244)return;
      g.save();g.globalAlpha=ease(t,.244,.398);
      g.drawImage(sky,0,-1050*fall);
      for(const [x,y,r,v] of chips){
        const a=(y+680*t-1310*fall+1950)%1950;
        g.save();g.translate(x+Math.sin(t*4+v)*30,a-295);g.rotate(v+t*2);
        rect(g,-r/2,-r/2,r,r,'#5426678f');rect(g,-r/2+2,-r/2,r*.9,r*.84,rose);g.restore();
      }
      // Rupture passes through the rails of the original window.
      const slide=ease(t,.31,.59);
      for(let i=0;i<2;i++){
        const x=i?1398+301*slide:202-301*slide;
        rect(g,x-31,0,62,900,navy);rect(g,x-24,0,33,900,rose);rect(g,x-20,0,5,900,cream);
      }
      for(let i=0;i<3;i++){
        const phase=Math.min(1,Math.max(0,(t-.299-i*.078)/.396));
        const drop=phase*phase,land=[615,479,365][i],w=[405,136,385][i];
        const bounce=44*Math.max(0,Math.sin(Math.min(1,Math.max(0,(t-.695-i*.078)/.09))*Math.PI));
        const y=-86+drop*(land+86)+160*(drop-fall)-bounce;
        const x=797+([425,809,1175][i]-797)*Math.sin(phase*1.57);
        g.save();g.translate(x,y);g.rotate((1-drop)*[.41,-1.16,.3][i]);
        aura(g,0,0,w*1.04,166,'#ffe7da66');
        if(i===0){
          box(g,w,64,navy);rect(g,-189,-18,327,37,'#c63864');rect(g,-189,-18,327,8,'#ff9479');
          g.fillStyle=cream;g.font='bold 35px Consolas,monospace';g.fillText('HP',-177,13);
          ink(g,'M150 -12h9v-6h9v6h9v13l-14 16-13-15Z',rose);
        }else if(i===1){
          box(g,w,100,'#443761');for(const x of [-23,9])rect(g,x,-27,15,54,cream);
        }else{
          box(g,w,113,'#67508b');rect(g,-184,-14,368,62,'#f9dfec');
          for(let r=0;r<3;r++)rect(g,-123+r*29,12,13,13,navy);
          ink(g,'M151 -40L170 -23M151 -23L170 -40',cream,4);
        }g.restore();
      }
      if(t>.887){
        const r=ease(t,.887,1);
        for(let i=0;i<8;i++)rect(g,(i*773+143)%1460,(i*253+174)%812,178*r,5+i%3,'#ffe5f071');
      }
      g.restore();
    };
  }
  function bitter({art,images,pick,ink,dot,aura,vert}){
    const [booth,room]=images;
    const weather=Array.from({length:236},()=>[pick(0,1820),pick(0,1070),pick(.5,2.4)]);
    const pane=sheet(),glass=pane.getContext('2d');
    glass.filter='brightness(1.46) contrast(1.07) saturate(.82)';glass.drawImage(booth,0,0,1600,900);
    glass.filter='none';glass.globalCompositeOperation='screen';
    rect(glass,0,0,1600,900,vert(glass,0,900,'#0743577b','#1910393a','#21075e4e'));
    const bed=sheet(),b=bed.getContext('2d');
    b.filter='brightness(1.12)';b.drawImage(room,0,0,1600,900);
    b.filter='none';b.globalCompositeOperation='screen';aura(b,988,289,430,420,'#4ebbbe62');
    const shard='M0 0L-381 -182L-160 -728L529 -596L362 -239L54 -87Z';
    function rain(c,t,show){
      c.save();c.globalAlpha=show;
      for(const [x,y,k] of weather){
        const j=(y+2447*t*k)%1070-120;
        ink(c,'M'+(x-j*.175)+' '+j+'l'+(-6*k)+' '+(31*k),k>1.67?'#99e3f355':'#a8e3fb2f',k*.78);
      }
      c.restore();
    }
    return (g,t)=>{
      const dive=ease(t,.015,.376),pass=ease(t,.246,.457);
      if(t<.457){
        lens(g,art,800+316*dive,450-85*dive,1+1.54*dive+3.6*dive**4);
        // The bevel of the iris splits into moving panes. Rain spans both shots.
        if(pass>0)for(let j=0;j<6;j++){
          g.save();g.translate(800,450);g.rotate(j*Math.PI/3+.21*pass);
          const r=pass*2.22;g.scale(r,r);g.clip(new Path2D(shard));
          g.setTransform(g.canvas.width/1600,0,0,g.canvas.width/1600,0,0);
          g.drawImage(pane,(1-pass)*(j-3)*64,0);
          g.globalAlpha=1-pass;aura(g,800,450,557,371,'#64efff86');
          g.restore();
        }
      }
      if(t>.26){
        g.save();g.globalAlpha=ease(t,.32,.451);
        const near=ease(t,.426,.7);
        lens(g,pane,800+90*near,450-36*near,1+near*.63);
        g.restore();
      }
      rain(g,t,ease(t,.12,.4));
      if(t>.45){
        g.save();g.globalAlpha=ease(t,.466,.568)*(1-ease(t,.59,.698));
        aura(g,927,391,241,272,'#00c7df5a');
        for(let i=0;i<3;i++){
          const q=(t*8+i/3)%1;
          g.strokeStyle='rgba(163,252,242,'+(1-q)*.7+')';g.lineWidth=2;
          g.beginPath();g.arc(928,386,83+184*q,-1.22,.91);g.stroke();
        }g.restore();
      }
      // Waking up changes both the light and the room behind the eyelids.
      const blink=ease(t,.585,.7)-ease(t,.71,.855);
      if(t>=.701){
        const pan=ease(t,.704,1);
        lens(g,bed,711+302*pan,422-55*pan,1.33+.53*pan);
        aura(g,1088-203*pan,288,310,237,'#8bfdd94d');
      }
      if(blink>0){
        g.save();
        const h=blink*1160;
        for(let k=0;k<2;k++){
          g.save();
          if(k){g.translate(0,900);g.scale(1,-1)}
          g.translate(0,h*.705-295);
          ink(g,'M-30 -850H1630V250Q785 -122 -30 250Z','#040413');
          ink(g,'M-30 250Q785 -122 1630 250','#63b7db42',6);
          g.restore();
        }g.restore();
      }
      shade(g,'#000014c2');
    };
  }
  function evacuation({art,images,pick,ink,aura,vert,dot}){
    const desk=sheet(),b=desk.getContext('2d');
    b.filter='brightness(1.75) saturate(.56)';b.drawImage(images[1],0,0,1600,900);
    const dust=Array.from({length:110},()=>[pick(20,1520),pick(80,847),pick(.56,2.6)]);
    return(g,t)=>{
      const approach=ease(t,0,.266),duck=ease(t,.222,.493),wall=ease(t,.329,.59);
      // A low dolly along the reflection. The wall masks the cut to the workbench.
      const split=2060-2560*wall;
      if(wall<1){
        lens(g,art,800+272*approach+254*duck,450-93*approach+279*duck,1+approach*.62+duck*.31);
        const alarm=.5+.5*Math.sin(t*32+1);
        g.save();g.globalAlpha=alarm*.58;
        aura(g,960-291*duck,90,702,318,'#ff36165c');aura(g,952-527*duck,848,265,264,'#ff401933');g.restore();
        const flick=ease(t,.255,.31)*(1-ease(t,.322,.35));
        rect(g,0,0,1600,900,'rgba(1,10,15,'+(.73*flick)+')');
      }
      if(wall>0){
        const rush=ease(t,.488,.78);
        g.save();g.beginPath();g.rect(split,0,2350,900);g.clip();
        lens(g,desk,888-138*rush,476+47*rush,1.2+.68*rush);
        aura(g,643+216*rush,424,578,389,'#ffc8863c');
        g.restore();
        if(wall<1){
          g.save();g.translate(split,0);g.transform(1,0,-.103,1,0,0);
          rect(g,-139,0,350,902,'#03090c');rect(g,168,0,7,902,'#3a4945');
          rect(g,-104,0,39,900,'#101b1b');rect(g,-111,0,8,900,'#413835');
          rect(g,-130,238,342,26,'#7c2919');rect(g,-130,273,342,5,'#9a4b32');
          for(let j=0;j<8;j++)rect(g,-33,471+j*32,160,12,'#152123');
          g.restore();
        }
      }
      if(t>.56){
        const low=ease(t,.56,.762);
        rect(g,0,0,1600,900,'rgba(4,10,10,'+low*.73+')');
        g.save();g.globalAlpha=low;
        aura(g,769,390,730,530,'#99a69b41');
        // The three loose parts are the actual SVGs that the player can pick up.
        // Each enters along its own depth axis and stays apart until the player acts.
        const parts=[[636,456,616,370,-.087],[1147,541,232,125,.13],[1134,305,239,125,-.16]];
        for(let j=0;j<3;j++){
          const a=ease(t,.585+j*.054,.803+j*.06);
          if(!a)continue;
          const [x,y,w,h,rot]=parts[j],lag=(1-a);
          g.save();g.globalAlpha=a;
          g.translate(x+(j?457:-370)*lag,y+lag*365);
          g.scale(1+.52*lag,1+.52*lag);g.rotate(rot+(j?-.7:.42)*lag);
          g.shadowColor='#000c';g.shadowBlur=26;g.shadowOffsetY=21;
          g.drawImage(images[j+2],-w/2,-h/2,w,h);g.restore();
        }
        g.restore();
      }
      for(const [x,y,r] of dust)dot(g,x-97*t*r,y+Math.sin(.81*x+t*2)*28,r*.68,'#d2e9db3c');
      shade(g,'#000913e8');
    };
  }
  Object.assign(window.PocketIntros,{moderator,vere,bitter,evacuation});
})();


// The same seven sheets, brush marks, register points and lacquer as the
// title film. Only the air between the sheets changes on this night.
(()=>{
  'use strict';
  const source=window.PocketScenes?.wonder;
  if(!source)return;
  function random(seed){
    return ()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  }
  function grad(c,y,Y,...colors){
    const g=c.createLinearGradient(0,y,0,Y);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  const ink=(c,color,d)=>{c.fillStyle=color;c.fill(new Path2D(d))};
  const wash=(c,color)=>{c.fillStyle=color;c.fillRect(0,0,1600,900)};
  function breath(c,x,y,w,h,color){
    c.save();c.translate(x,y);c.scale(w,h);
    const stain=c.createRadialGradient(0,0,0,0,0,1);
    stain.addColorStop(0,color);stain.addColorStop(1,color.slice(0,7)+'00');
    c.fillStyle=stain;c.fillRect(-1,-1,2,2);c.restore();
  }
  function moon(c){
    wash(c,grad(c,0,900,'#041127','#0b2c50','#34709a','#4f91ab','#153753'));
    breath(c,1006,265,459,403,'#8ecaea9e');
    breath(c,1006,265,223,219,'#b0e0eb77');
    c.beginPath();c.arc(1006,265,101,0,Math.PI*2);
    c.fillStyle=grad(c,149,356,'#ecfdff','#afe4f4','#80b9d58c');c.fill();
    const r=random(122);
    for(let i=0;i<23;i++){
      const x=845+r()*208, y=298+r()*69;
      breath(c,x,y,r()*251+35,1.8+r()*6,'#4184ac5c');
    }
  }

  // The trunks have a broken cold edge and a dry, splitting tip. Group them
  // in uneven thickets, leaving the gap behind the sedan unoccupied.
  function grove(c,seed,trees,color,glint){
    const r=random(seed);
    function bough(x,y,a,len,w,n){
      const end=a+(r()-.5)*.45,dx=Math.sin(a)*len*.47,dy=-Math.cos(a)*len*.47;
      const X=x+dx+Math.sin(end)*len*.53,Y=y+dy-Math.cos(end)*len*.53;
      const u=Math.cos(a)*w*.54,v=Math.sin(a)*w*.54;
      c.beginPath();c.moveTo(x-u,y-v);c.lineTo(x+dx-u*.74,y+dy-v*.74);
      c.lineTo(X-u*.43,Y-v*.43);c.lineTo(X+u*.49,Y+v*.49);
      c.lineTo(x+dx+u*.65,y+dy+v*.65);c.lineTo(x+u,y+v);c.fill();
      if(n>0){
        bough(X,Y,end+(r()-.5)*.56,len*(.62+r()*.25),w*.58,n-1);
        const side=(r()>.5?1:-1);
        bough(x+dx,y+dy,a+side*(.39+r()*.64),len*(.42+r()*.28),w*.49,n-1);
      }
    }
    for(const [x,y,s,a] of trees){
      c.save();c.translate(x,y);c.scale(s,s);c.rotate(a);
      let dx=0,dy=0;
      for(let i=0;i<12;i++){
        const w=17-1.12*i, X=dx+(r()-.51)*41, Y=dy-84-r()*44;
        ink(c,color,'M'+[dx-w,dy+1]+' L'+[dx-w*.69,dy-17,X-w*.9,Y,X+w*.9,Y,dx+w,dy+1]+'Z');
        ink(c,glint,'M'+[dx+w*.73,dy]+' L'+[X+w*.65,Y+8,dx+w*.54,dy-15]+'Z');
        if(i===0)ink(c,color,'M-43 0L-13 -12L-11 -62L8 -31L15 -12L53 0L9 -3L-7 1Z');
        if(i>1&&r()>.32){
          c.fillStyle=color;
          bough(dx,dy,(r()>.44?1:-1)*(.3+r()*.86),50+106*r(),w*.53,4);
        }
        dx=X;dy=Y;
      }
      c.restore();
    }
  }
  function distance(c,seed){
    const r=random(seed), trunks=[];
    for(let i=0;i<25;i++){
      const x=r()*1650;
      if(x>870&&x<1180)continue;
      trunks.push([x,530-r()*55,.35+r()*.35,(r()-.48)*.49]);
    }
    grove(c,seed,trunks,'#0c264542','#70b9db24');
  }
  function shore(c){
    wash(c,grad(c,0,590,'#05132500','#05132500','#092b4a13','#05213a6f','#03224994'));
    breath(c,1005,505,572,125,'#7dc8ed6b');
    breath(c,1111,504,253,20,'#a9e8fd5f');
    breath(c,829,519,344,13,'#93c7dd88');
    breath(c,530,495,440,36,'#548db77d');
    const r=random(524);
    for(let i=0;i<135;i++){
      const p=r(), x=1022+(r()-.5)*(.2+p)*343, y=523+p*p*259;
      c.fillStyle=i%3?'#a1e1fb39':'#d7f3fb36';
      c.fillRect(x,y,5+r()*98,r()*1.35+.45);
    }
  }
  // Light crosses the reeds at a different depth from the paper procession.
  // The fog patch has transparent edges even at maximum drift.
  function fog(live){
    live(526,399,858,134,(c,t)=>{
      const u=Math.sin(t*.26),v=Math.cos(t*.18);
      breath(c,858+u*63,476+3*v,263,29,'#a1e8ff44');
      breath(c,1131+v*43,492+4*u,204,11,'#addaff6a');
      breath(c,987+u*45,497,313,5,'#a4dafa50');
    });
  }
  function spirits(live){
    // Cold, distant lights do not have a lamp above them on shore.
    live(774,416,514,230,(c,t,phase=1)=>{
      const amount=window.Cinnabar.rise(phase,.63,.82);
      if(!amount)return;
      for(const [x,y,q,s] of [[870,489,0,.83],[922,477,1.34,.54],[1226,500,3.8,.86]]){
        const X=x+Math.cos(t*.41+q)*9,Y=y+Math.sin(t*.67+q)*6;
        c.save();c.translate(X,Y);c.scale(s,s);
        c.globalAlpha=amount*(.53+.36*Math.sin(q+t*.91));
        breath(c,0,0,22,28,'#76ebff7b');
        ink(c,'#bafaff','M0 5Q-5 3 -2 -3L1 -10L1 -5Q6 4 0 5');
        c.globalAlpha*=.58;
        for(let i=0;i<4;i++){
          c.fillStyle='#c3f7ff';c.fillRect(-3-i+3*Math.cos(t*1.43+i), (1042-2*Y)/s+i*3,8+i*.8,1.15);
        }
        c.restore();
      }
    });
  }
  const mid=[[132,540,.88,.12],[256,547,.68,-.07],[430,529,.87,.08],[784,540,.59,-.17],[1282,530,.67,.11],[1474,539,.91,-.04]];
  window.PocketScenes.wonder=({layer,live=()=>{},rand})=>{
    source({rand,live,layer(depth,paint){
      layer(depth,c=>{
        if(depth===0){moon(c);return}
        c.save();
        if(depth===.08)c.globalAlpha=.31;
        paint(c);
        c.restore();
        if(depth===.08)distance(c,81);
        if(depth===.19){
          c.save();c.globalCompositeOperation='source-atop';
          wash(c,grad(c,200,830,'#0821438a','#07335584','#06295299','#051936bc'));c.restore();
          shore(c);fog(live);
        }
        if(depth===.31){
          grove(c,658,mid,'#07264187','#68adc834');
          breath(c,855,521,612,53,'#85c1e25c');
          spirits(live);
        }
        if(depth===.7){
          grove(c,398,[[225,622,1.3,-.11],[366,633,.98,.17],[706,624,1.19,-.115],[1380,598,1.09,.21]],'#081e35be','#5299bd3f');
          breath(c,537,597,417,47,'#4582a05e');
        }
        if(depth===1){
          c.save();c.globalCompositeOperation='source-atop';wash(c,'#03102868');c.restore();
        }
      });
    }});
  };

  if(document.documentElement.dataset.edition!=='wonder')return;
  // In the manuscript, the arrival is told again in three passes. First
  // there is a vessel but no passenger. At the end only its reflection
  // remains. All three projections reuse the seven-plane stage painter.
  window.wonderFolio=true;
  // The first prototype was a performance at the table. A waterside shadow
  // theatre replaces the old photograph. Forest, light, cut paper and water
  // sit at different depths. Only the actors and their reflection move.
  function buildTheatre(host, add, still, jobs) {
    const field=add(host,'night-theatre');
    host.prepend(field);
    const paper=add(field,'night-grove','canvas');
    add(field,'night-crossmist');
    const shrine=add(field,'night-stage','canvas');
    const veil=add(field,'night-screen','canvas');
    const water=add(field,'night-current','canvas');
    const fore=add(field,'night-brush','canvas');
    const seed=random(713);
    const W=1600,H=1200;
    const sheet=(node,w=W,h=H)=>{
      node.width=w;node.height=h;
      return node.getContext('2d');
    };
    function line(c,tone,w,path) {
      c.strokeStyle=tone;c.lineWidth=w;c.stroke(new Path2D(path));
    }
    function block(c,tone,x,y,w,h){
      c.fillStyle=tone;c.fillRect(x,y,w,h);
    }
    function mirrors(c,fn){
      c.save();c.translate(756,0);
      fn();c.scale(-1,1);fn();c.restore();
    }
    function woods(c){
      block(c,grad(c,44,795,'#051426','#0d2946','#295687','#6498ac','#1e5074'),0,0,W,H);
      breath(c,804,582,695,404,'#b2e3e5bf');
      const thicket=[];
      for(let i=0;i<44;i++){
        const x=i*39+seed()*29;
        thicket.push([x,677-seed()*25,.47+seed()*.48,(seed()-.4)*.36]);
      }
      grove(c,727,thicket,'#183f6749','#83d3df2a');
      breath(c,935,640,970,180,'#c6ebf3af');
      grove(c,67,[[62,694,1.26,.24],[147,672,.89,.17],[245,695,1.38,-.04],[375,688,1.12,.02],
        [530,700,.88,-.21],[926,692,1.02,.13],[1114,694,.79,.28],[1260,705,1.07,-.18],
        [1358,685,.96,.06],[1483,697,1.28,-.15]],'#0d2e5099','#89d3f74e');
      breath(c,634,673,850,95,'#81c9ef9e');
      // Two receding banks frame the break in the trees.
      ink(c,'#1d455f','M0 630L93 638L199 652L345 661L506 697L569 710H0ZM1600 624L1433 652L1260 665L1141 682L1004 708H1600Z');
      block(c,grad(c,675,1190,'#82c5e400','#4485ab','#17426c','#06162a','#061323'),0,675,W,H-675);
      breath(c,794,706,698,52,'#b0d8edac');
      breath(c,361,707,359,12,'#bbdef7af');
      breath(c,1195,697,522,5,'#d8edff9e');
      for(let i=0;i<570;i++){
        const p=seed(),x=seed()*W,y=705+p*p*398;
        block(c,i%3?'#acd6ed35':'#08244544',x,y,seed()*88+9,seed()*1.34+.52);
      }
      grove(c,108,[[31,801,2.3,-.13],[296,773,1.53,-.21],[1164,743,1.63,.29],[1332,750,2.19,-.1]],'#0c2540b8','#5e9dbb7e');
      ink(c,'#0c2f4e','M0 687L189 709L259 766L323 757L417 775L447 799L0 806ZM1610 678L1370 705L1189 730L1140 748L1000 761L1259 773L1610 745Z');
    }
    function pavilion(c) {
      // Mirrored hip-and-gable roof. Broken bands of glaze follow the curve
      // of the tiles, while the lower courses remain in deep shade.
      const roof=grad(c,265,444,'#244361','#102c48','#0b1b32','#071626');
      const post=grad(c,375,739,'#190f20','#502837','#2a1726','#0a1b2f');
      const gauze=grad(c,436,689,'#5494b1','#94c7d1','#bde4da','#81b8c9');
      block(c,'#091b31',440,415,632,289);
      block(c,gauze,518,434,476,242);
      breath(c,740,559,312,147,'#f0f2c9a9');
      for(let i=0;i<64;i++)block(c,'#0a39470e',522+seed()*465,442,.6+seed()*2,231);
      for(let i=0;i<11;i++){block(c,'#366e7622',520+i*47,437,1.2,241)}
      for(let i=0;i<6;i++)block(c,'#a8cddd2e',521,437+i*46,473,1);
      mirrors(c,()=>{
        // The stage is on stumps, not floating above the water.
        for(const x of [58,252,321]){
          ink(c,'#0b2037','M'+[x-12,704]+'l24 1 -2 73 -18 4Z');
          block(c,'#2c536d',x-8,731,3,48);
        }
        ink(c,'#0c1b2b','M8 714H328L242 782H224L280 729H8Z');
        ink(c,post,'M243 391H305L310 691H243Z');
        for(const x of [248,294]){
          block(c,'#a24338',x,438,2.4,213);block(c,'#ad643b',x+4,433,.8,220);
          block(c,'#3c2432',x-3,653,13,37);
        }
        // Red drapery. Only the light-catching lip is scarlet.
        ink(c,'#441827','M3 428H270L227 552L246 681L183 685Q209 595 206 534Q165 474 3 428');
        ink(c,'#8b2630','M44 441L248 432L223 547L236 677L215 681L211 539Q152 478 44 441');
        ink(c,'#c44539','M62 445Q195 493 213 532Q204 491 62 445M211 548Q218 605 195 678Q208 612 211 548');
        ink(c,'#581522','M214 530L167 473L220 519L194 451L227 499L218 536L228 655L216 619Z');
        line(c,'#cb8350',2.4,'M198 533L234 536L208 547L204 591L202 606');
        ink(c,'#0a192c','M1 418H299L311 450L241 448L222 486L212 474L215 453H1Z');
        line(c,'#bd7244',2.1,'M-3 443H219L237 451L274 446');
        ink(c,roof,'M-2 260L176 261Q258 356 420 337L393 393L307 418L292 446H-2Z');
        ink(c,'#172e48','M-1 283H151L281 378L214 392L162 352L212 390H0Z');
        ink(c,'#14233b','M-3 261H165Q250 350 385 339L437 315L408 366Q239 398 -2 398Z');
        ink(c,'#0a192f','M-3 355Q377 378 444 290L458 281L452 302L422 351L369 384L311 394L295 412H-4Z');
        line(c,'#77aec8',2.7,'M-3 255H171Q293 366 412 325L438 287L455 280M448 292Q361 373 -2 352');
        line(c,'#456881',1.7,'M-3 362Q358 381 447 307M-2 399L275 396L364 379M151 262L134 246L161 258L177 244L176 263');
        ink(c,'#101d31','M-4 268L-4 195L12 241L38 253L160 253L182 225L184 245L222 258L185 266L157 274Z');
        line(c,'#89aec4',2.3,'M0 203L11 238L38 251L151 251L175 231');
        for(let i=0;i<29;i++){
          const x=i*11.5,top=271+Math.max(0,x-153)*.37;
          const y=349-19*(x/350)**3;
          line(c,i%3?'#304964':'#3a536f',1.35,'M'+[x*.68,top]+'Q'+[x*.77,319,x,y]);
        }
        for(let i=0;i<18;i++){
          const x=14+15*i;
          ink(c,i%4?'#203d55':'#2f4860','M'+x+' 405l9 -1 0 9 -4 5 -5 -2Z');
        }
        for(const x of [261,315,344]){
          const y=x===261?428:x===315?404:387;
          ink(c,'#0c1c32','M'+[x-9,y]+'h18l-4 37 -6 10 -7 -15Z');
          line(c,'#47738b',2,'M'+[x-8,y]+'l6 35 7 -12');
        }
        // A bell on a crooked hook under each upturned tip.
        line(c,'#111d32',2.9,'M398 367L397 401');
        ink(c,'#142337','M389 398L401 395L407 414L413 423H382L388 413Z');
        line(c,'#94a6a3',1.6,'M389 399L387 414L382 421H406');
        ink(c,'#872030','M394 421L399 424L398 445L408 488L395 478L391 430Z');
        // Low rail and weathered plank floor.
        for(const x of [190,230,271,309]){
          block(c,'#16283d',x,605,8,84);block(c,'#694442',x,605,2,74);
        }
        block(c,'#231d2b',186,614,138,9);block(c,'#915b44',188,615,135,1.5);
        block(c,'#122537',189,657,132,5);
      });
      block(c,'#10253d',382,678,748,49);block(c,'#253e54',397,689,720,8);
      block(c,'#0c1627',407,700,677,23);block(c,'#bd8166',491,678,481,2.8);
      for(let i=0;i<37;i++) block(c,'#070e1ebb',414+i*18,705,8,24+seed()*7);
      for(let i=0;i<90;i++)block(c,'#b7ddf536',384+seed()*718,679+seed()*14,seed()*29,1);

    }
    // The heads and hinged sleeves have separate controls. Thread ends are
    // projected from the joints, so the puppets never detach from the rig.
    const sleeve=new Path2D('M-7 -5L9 -12L34 -4L49 -28L65 -21L69 31L57 60L48 17L15 17L-3 10Z');
    const paperCut=new Path2D('M-7 -71L8 -58L3 -53L13 -45L25 -43L19 -38L16 -26L4 -26L1 -16L20 -6L16 36L37 86L6 95L-6 84L-35 88L-27 43L-35 36L-29 -4L-12 -15L-11 -25L-24 -34L-26 -50L-22 -56L-41 -59L-23 -65L-27 -78L-12 -72L-1 -85L3 -76Z');
    const hem=new Path2D('M-26 80L-16 31L-19 73L-5 64L-7 79ZM-3 39L6 53L11 81L6 77ZM-17 -7L-4 0L-4 9L-9 6Z');
    function shadow(c,x,y,flip,tone,t,veilScale=1) {
      const nod=3*Math.sin(t*1.38),rise=6*Math.sin(t*.94);
      c.save();c.translate(x,y+nod);c.scale(flip*veilScale,veilScale);
      c.fillStyle=tone;c.fill(paperCut);
      c.fillStyle='#88cdc852';c.fill(hem);
      ink(c,'#e9e3b5','M7 -46L15 -45L9 -42Z');
      ink(c,tone,'M-3 -69Q-42 -95 -70 -31Q-50 -91 -7 -68M-19 -44Q-57 -17 -48 39Q-72 -18 -19 -44');
      c.save();c.rotate(rise*.033-.13);c.fillStyle=tone;c.fill(sleeve);
      line(c,tone,3,'M60 -24L64 -32L72 -37M61 -26L74 -30M56 -15L73 -29');
      line(c,'#eabc8170',2.5,'M39 4L48 -9L49 2L43 6');
      c.restore();
      line(c,'#172433ac',1.04,'M-13 -73L-33 -194M-31 29L-66 -189M'+[66-rise*.14,-39+rise*2.33]+'L88 -176');
      c.restore();
    }
    function floaters(c){
      grove(c,893,[[4,1051,2.7,.26],[107,938,1.95,-.22],[1451,978,2.69,-.18],[1512,918,1.62,.13]],'#061222','#1d405c');
      ink(c,'#061221','M0 786L111 859L265 883L373 929L482 968L677 1088L926 1093L1131 988L1401 922L1586 785L1600 1200H0Z');
      // Reeds in two weights, with the water open around the reflected play.
      for(let j=0;j<49;j++){
        const left=j%2;
        const x=left?seed()*524:1213+seed()*399;
        const y=871+(left?x:1600-x)*.31+seed()*31;
        const h=seed()*73+31;
        c.save();c.translate(x,y);c.scale(h*.013,h*.013);
        for(let i=0;i<7;i++){
          c.rotate((seed()-.54)*.72);
          ink(c,'#061626','M0 1Q-17 -25 -24 -65Q-4 -54 4 -8L22 -50Q9 -37 5 3Z');
        }
        c.restore();
      }

    }
    let timer=0,stamp=0,elapsed=0,facing=0,target=0,ready=false,visible=false;
    let v,mirror,ripple;
    function draw(t) {
      v.clearRect(538,451,436,225);
      v.save();v.beginPath();v.rect(548,451,409,225);v.clip();
      const lift=still.matches?0:Math.sin(t*.77);
      shadow(v,647,572,1,'#10253ce6',t,.98);
      shadow(v,858,570,-1,'#5f2533ee',t+3.4+facing,1.08);
      // A thread hangs in the unoccupied space between the actors.
      line(v,'#962c31b0',1.65,'M755 439Q750 506 '+[754+lift*3,555+facing*10]);
      ink(v,'#90302d','M'+[754+lift*3,549+facing*10]+'l4 9 -4 25 -4 -23Z');
      v.restore();
      // In the water the cut-outs have a third companion.
      ripple.clearRect(0,0,900,322);
      for(let i=0;i<300;i+=3){
        const u=i/300, drift=(1.9+u*8)*Math.sin(t*.79+i*.53)+Math.cos(i*.36+t*.59)*u*14;
        ripple.globalAlpha=(1-u*.86)*(.72+.18*Math.sin(t*.45+i*.85));
        ripple.drawImage(mirror,0,i,900,3,drift,i,900,3);
      }
      ripple.globalAlpha=1;
    }
    function tick(time){
      if(!visible||document.hidden||still.matches)return;
      timer=requestAnimationFrame(tick);
      if(time-stamp<60)return;
      elapsed+=Math.min(110,time-stamp)*.001;stamp=time;
      facing+=(target-facing)*.105;
      draw(elapsed);
    }
    function sync(){
      cancelAnimationFrame(timer);
      if(!ready||!visible||document.hidden)return;
      if(still.matches){draw(0);return}
      stamp=performance.now();timer=requestAnimationFrame(tick);
    }
    const watch=new IntersectionObserver(entries=>{
      visible=entries.at(-1).isIntersecting;sync();
    });
    watch.observe(field);
    // The reading surface remains stationary. A pointer over the stage
    // changes only the actors' hands and the length of the empty thread.
    host.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||!visible||still.matches)return;
      const r=field.getBoundingClientRect();
      target=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.48)*3.6));
    },{passive:true});
    host.addEventListener('pointerleave',()=>target=0);
    still.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
    jobs.set(host,()=>{
      const scale=innerWidth<600 ? .65 : 1;
      for(const [canvas,paint,depth] of [[paper,woods,.19],[shrine,pavilion,.54],[fore,floaters,.92]]){
        const c=sheet(canvas,W*scale,H*scale);
        c.scale(scale,scale);paint(c);c.resetTransform();
        window.PocketPrint?.(c,depth,'wonder');
      }
      v=sheet(veil,872,450);v.scale(2,2);v.translate(-538,-451);
      ripple=sheet(water,900,322);
      mirror=document.createElement('canvas');
      const m=sheet(mirror,900,322);
      m.save();m.translate(-306,585);m.scale(1,-.75);
      m.drawImage(shrine,0,0,W,H);
      shadow(m,647,572,1,'#122438',1,.98);
      shadow(m,858,570,-1,'#462133',2,1.08);
      shadow(m,755,571,1,'#aa2823',2,.87);
      m.restore();
      for(let i=0;i<156;i++){
        block(m,'#8ab8d883',37+seed()*780,seed()*302,12+seed()*78,1.4);
      }
      ready=true;draw(0);sync();
      field.classList.add('night-ready');
    });
  }

  function book(){
    const still=matchMedia('(prefers-reduced-motion:reduce)');
    const jobs=new Map(), cache=new Map();
    const add=(parent,cls,tag='div')=>{
      const e=document.createElement(tag);e.className=cls;e.setAttribute('aria-hidden','true');
      parent.append(e);return e;
    };
    const stage=document.querySelector('#research .ink-ghost');
    if(stage)buildTheatre(stage,add,still,jobs);
    function capture(key){
      if(cache.has(key))return cache.get(key);
      const card=document.createElement('canvas');
      card.width=key==='moon'?960:1600;card.height=card.width*9/16;
      const out=card.getContext('2d');
      // Each sheet retains its own alpha, including the tonal washes
      // applied with source-atop. Reuse the scratch surface across depths.
      const plane=document.createElement('canvas');
      plane.width=card.width;plane.height=card.height;
      const c=plane.getContext('2d');
      c.scale(plane.width/1600,plane.width/1600);
      // Register just as on the title's own lens.
      let seed=113;
      for(const char of 'wonder')seed=(Math.imul(31,seed)+char.charCodeAt(0))>>>0;
      const patches=[];
      let depth;
      window.PocketScenes.wonder({
        rand:random(seed),
        layer(z,draw){
          depth=z;
          if((key==='moon'&&z>.31)||(key==='estuary'&&z>.19))return;
          c.clearRect(0,0,1600,900);
          c.save();draw(c);c.restore();
          for(const [d,x,y,w,h,fn] of patches){
            if(d!==z)continue;
            c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
            fn(c,3,1);c.restore();
          }
          out.drawImage(plane,0,0);
        },
        live(x,y,w,h,fn){
          // The moon gate holds its own boat. The final river preserves
          // every registration mark in the reflection, but not its source.
          if(depth===.48&&(key==='moon'||(key==='echo'&&y<500)))return;
          patches.push([depth,x,y,w,h,fn]);
        }
      });
      plane.width=plane.height=1;
      if(key==='estuary'){
        // Distant canal. A paper offering is the only warm light.
        out.save();out.translate(1074,600);
        breath(out,0,0,81,51,'#fb6d3280');
        ink(out,'#7e2d2c','M-62 -18L-21 -8L0 -20L22 -10L54 -24L32 0L-35 0Z');
        ink(out,'#ea7245','M-40 -9L-7 -37L9 -9L51 -22L27 -1L-11 -2Z');
        ink(out,'#ffb561','M-6 -3L-16 -31L7 -6L16 -16L25 -3Z');
        ink(out,'#fff4b6','M-7 -13Q-10 -19 -3 -38Q-4 -30 1 -26Q8 -17 -7 -13');
        out.restore();
        const r=random(625);
        for(let i=0;i<56;i++){
          out.fillStyle=i%2?'#f1774852':'#ffba8b49';
          out.fillRect(1025+r()*62,600+r()*62,6+r()*42,1+r()*1.3);
        }
      }
      window.PocketPrint?.(out,.52,'wonder');
      cache.set(key,card);
      return card;
    }
    function mount(host,key){
      const field=add(host,'night-shore night-'+key);
      const paint=add(field,'night-plate','canvas');
      const mist=add(field,'night-mist','i');
      for(let i=0;i<3;i++)add(field,'night-ember','i');
      jobs.set(host,()=>{
        const frame=capture(['echo','moon','estuary'].includes(key)?key:'river');
        paint.width=frame.width;paint.height=frame.height;
        paint.getContext('2d').drawImage(frame,0,0);
        if(key==='echo') {
          // The last scene is a double exposure. Only the small source
          // layer is dissolved. The water is never cross-faded.
          const boat=add(field,'night-source','canvas');
          boat.width=frame.width;boat.height=frame.height;
          const c=boat.getContext('2d');
          c.translate(1073,552);c.scale(.83,.83);
          window.Cinnabar.paper()(c,1);
        }
        field.classList.add('night-ready');
      });
      return field;
    }
    for(const [q,key] of [
      ['.ink-estuary','estuary'],['.ink-crossing .ink-moon','moon'],
      ['.ink-threshold','shore'],['.ink-horizon','echo']
    ]){
      const host=document.querySelector(q);
      if(!host)continue;
      mount(host,key);
    }
    // Start preparing a single small, still projection well before it enters.
    // Freeze each animated mist band while its chapter is offscreen.
    const prepare=new IntersectionObserver(entries=>{
      for(const {isIntersecting,target} of entries){
        if(!isIntersecting)continue;
        jobs.get(target)?.();
        jobs.delete(target);prepare.unobserve(target);
        const rest=[...jobs.keys()];
        if(!rest.some(el=>el.matches('.ink-threshold')))cache.delete('river');
        cache.delete('moon');cache.delete('echo');cache.delete('estuary');
      }
    },{rootMargin:'480px 0px'});
    const show=new IntersectionObserver(entries=>{
      for(const {isIntersecting,target} of entries){
        target.classList.toggle('night-visible',isIntersecting);
      }
    });
    for(const host of jobs.keys()){prepare.observe(host);show.observe(host)}
    // The last wake closes once. Reloading at the foot of the document
    // or changing reduced-motion mode must also yield a complete image.
    const end=document.querySelector('.ink-horizon');
    if(end){
      const curtain=new IntersectionObserver(entries=>{
        for(const e of entries)if(e.isIntersecting){
          end.classList.add('night-finished');curtain.disconnect();
        }
      },{rootMargin:'0px 0px -29% 0px'});
      if(still.matches)end.classList.add('night-finished');
      else curtain.observe(end);
    }
  }
  if(document.readyState==='complete')book();
  else addEventListener('DOMContentLoaded',book,{once:true});
})();

// Evacuation • the containment room. Seven planes in a 1600 × 900 frame.
(() => {
  'use strict';
  const scenes=window.PocketScenes ||= {};
  const ink='#06161d',TAU=2*Math.PI;
  function stroke(c,col,d,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?new Path2D(d):d);
  }
  function paint(c,col,d,w=0,edge=ink){
    const path=typeof d==='string'?new Path2D(d):d;
    c.fillStyle=col;c.fill(path);
    if(w)stroke(c,edge,path,w);
  }
  function oval(c,col,x,y,rx,ry=rx,rot=0,w=0){
    const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,TAU);
    paint(c,col,p,w);
  }
  function band(c,col,x,y,w,h){
    c.fillStyle=col;c.fillRect(x,y,w,h);
  }
  function colors(g,list){
    list.forEach((k,i)=>g.addColorStop(i/(list.length-1),k));return g;
  }
  function vertical(c,y0,y1,...list){
    return colors(c.createLinearGradient(0,y0,0,y1),list);
  }
  function light(c,x,y,r,...list){
    band(c,colors(c.createRadialGradient(x,y,0,x,y,r),list),x-r,y-r,r*2,r*2);
  }
  function strip(c,col,x,y,n,dx,dy,h,tilt=.58){
    for(let j=0;j<n;j++){
      const u=x+j*dx,v=y+j*dy+Math.sin(j)*.79,l=h*(.86+.24*Math.cos(j*7.25));
      paint(c,col,`M${u} ${v}l${-l*tilt} ${l}l1.87 -1.24Z`);
    }
  }
  const across=(c,a,b,...stops)=>colors(c.createLinearGradient(a,0,b,0),stops);
  scenes.evacuation=({layer,rand,live=()=>{}})=>{
    const {brush}=window.AtelierAir;
    const tankX=1068,tankY=144,unit=.706;
    function atTank(ctx){
      ctx.translate(tankX,tankY);
      ctx.scale(unit,unit);
      ctx.translate(-1066,0);
    }
    function ribs(c,left,right,floor,top,w,k,lit){
      for(const x of [left,right]){
        paint(c,k,`M${x-w} ${floor}V${top}h${w*2}v${floor-top}Z`);
        const side=x>970?-1:1;
        paint(c,k,`M${x} ${top}l${side*w*4} 0l${-side*w*3} ${w*6}Z M${x-w*1.6} ${floor}v${-w*2}l${w} ${-w}h${1.5*w}l${.7*w} ${w}v${2*w}Z`);
        stroke(c,lit,`M${x+side*w} ${top+w*6}V${floor-2*w}`,2);
      }
    }
    function gallery(c,x,y,w,h,k,lit,n){
      const q=w/n;
      band(c,k,x,y,w,h*.34);
      stroke(c,k,`M${x} ${y-h}h${w}M${x} ${y-h*.46}h${w}`,2.5);
      for(let j=0;j<=n;j++)band(c,k,x+j*q,y-h,3,h);
      stroke(c,lit,`M${x} ${y-h-1}h${w}M${x+3} ${y}h${w-2}`,1.5);
    }
    // There is a second aisle beyond the cradle. Its columns and service
    // bridge have the least contrast, as if seen through chilled vapour.
    layer(0,c=>{
      band(c,vertical(c,0,760,'#19334a','#336a76','#579a9c','#48969b','#153854'),0,0,1600,900);
      light(c,872,237,726,'#9ae1ce','#659da18a','#59839400');
      for(const [x,w] of [[209,81],[364,42],[509,26],[668,52],[848,19],[929,34],[1199,38],[1325,21],[1452,57]]){
        band(c,'#34637946',x,0,w,530);
        band(c,'#aeffda47',x+w,0,3,470);
        paint(c,'#20465e18',`M${x} 516L${x-43} 516V343L${x} 328Z`);
      }
      band(c,'#24516595',0,448,1600,229);
      for(let i=0;i<32;i++){
        const x=rand()*1600,y=401+rand()*59;
        band(c,'#173a5741',x,y,8+rand()*46,84);
      }
      gallery(c,310,366,1236,22,'#1c465756','#abede63f',27);
      light(c,968,473,424,'#b4f1d8c4','#a4f2d300');
      for(let i=0;i<173;i++){
        const x=rand()*1600,y=rand()*510;
        brush(c,i%3?'#99ffc807':'#1226380c',x,y,rand()*142,rand()*33+4,1.54);
      }
    });
    layer(.09,c=>{
      ribs(c,588,1375,539,35,30,'#255067','#8ee6ca59');
      ribs(c,741,1295,491,8,15,'#33657a','#91dac761');
      band(c,'#143448',0,0,1600,52);
      paint(c,'#1f4658','M0 51L602 94V156L0 69Z M508 44L774 68H1499V50Z M1375 91L1600 34V155L1369 169Z');
      stroke(c,'#132f47','M24 54L1600 54M699 51L592 174M1297 50L1371 135',12);
      // Older tanks sit beyond the observation gallery.
      for(const [x,y,s] of [[620,457,.53],[768,448,.46],[1388,459,.52]]){
        c.save();c.translate(x,y);c.scale(s,s);
        stroke(c,'#203f52','M-54 -322V-431L-90 -465V-976M48 -328V-475L108 -502V-976',16);
        band(c,'#1d4559',-90,-336,180,338);
        band(c,across(c,-84,84,'#215365','#4fa198','#2a6474'),-80,-286,160,258);
        oval(c,'#3c8b89',0,-283,82,14);
        oval(c,'#75c6ad',0,-284,65,10);
        stroke(c,'#7cc3ae','M-71 -272V-63M64 -237V-48',3.2);
        band(c,'#223a51',-98,-313,196,16);band(c,'#133545',-102,-27,204,28);
        c.restore();
      }
      gallery(c,311,437,1279,32,'#17364e','#69bfb6b5',17);
      band(c,vertical(c,227,543,'#3d999100','#6cb8ad3d','#409696ad'),0,226,1600,320);
      light(c,865,385,461,'#84e0bfab','#80dcbc00');
      // Light shafts are transparent washes, interrupted by the overhead ribs.
      paint(c,vertical(c,66,523,'#d1ffe471','#91efdb00'),'M802 65H910L539 579L307 570ZM943 63H1002L692 574H621Z M1068 64H1267L907 571L823 569Z');
      for(let i=0;i<63;i++){
        const x=rand()*411+598,y=rand()*288+101;
        brush(c,'#b2fff318',x,y,rand()*246,rand()*8,-.9);
      }
    });
    layer(.22,c=>{
      // Tall observation glass. A red emergency lamp is the only warm note.
      paint(c,'#102d3e','M0 0H610L570 97L543 460L494 549L0 611Z');
      paint(c,'#194555','M0 101L464 197V449L0 538Z');
      paint(c,'#3675776e','M-5 154L201 182L123 517L-5 533Z M405 182L465 192V221L371 493L294 497Z');
      stroke(c,'#408489','M15 512L463 445V209M131 135L232 158',4);
      stroke(c,'#092131','M283 122V518M5 516L472 447M382 124L468 206',15);
      paint(c,'#0a2538','M474 0H572L564 498L531 506L514 550L448 544V461H481Z');
      paint(c,'#183947','M567 38L591 43L575 466L553 498Z');
      stroke(c,'#61bbab83','M589 52L577 437M540 141L570 141M493 421L491 469',3.4);
      stroke(c,'#d8463f76','M305 266L444 276M17 243L189 255',3);
      paint(c,'#091e2c','M522 226L562 229V325L520 326Z',3);
      band(c,'#64283a',525,278,36,9);
      paint(c,'#ef3729','M531 277L532 247Q532 234 545 235Q557 236 557 250V277Z');
      paint(c,'#ffca91','M537 269L536 246L541 241L546 243L544 268Z');
      stroke(c,'#061726','M543 324V426Q543 455 568 465L606 525',4);
      live(285,97,504,338,(b,t)=>{
        const f=Math.pow(.5+.5*Math.sin(t*2.06),2);
        b.globalAlpha=.38+.59*f;
        light(b,545,260,163,'#ff3820de','#ff2d263c','#ff222200');
        light(b,545,260,47,'#fff8c7','#ff3921d9','#fd372000');
        b.globalAlpha=.32+.53*f;
        paint(b,'#ff8c667d',`M${305+103*f} 263L545 257L${642+112*f} 262L555 262Z`);
        band(b,'#fff4cb',539,242,6,29);
      });
      light(c,548,313,154,'#ed28233b','#ee370e00');
      live(605,160,370,319,(p,t)=>{
        for(let i=0;i<22;i++){
          const f=(i*.349+t*(.023+.004*(i%3)))%1;
          const x=663+258*Math.cos(1.185*i)**2+21*Math.sin(t*.29+i),y=451-f*266;
          p.globalAlpha=Math.sin(f*Math.PI)*.61;
          oval(p,'#c5fed4',x,y,.5+(i%7)*.29);
        }
      });
    });
    layer(.36,c=>{
      // Structural supports hit the flooded service floor below the gallery.
      band(c,vertical(c,482,702,'#164059','#0e303e','#0b2334'),0,489,1600,415);
      paint(c,'#77c9bb3c','M236 482L1305 484L675 513L827 505L735 521L318 495Z');
      ribs(c,1394,1481,583,-45,38,'#123145','#59c2b18e');
      stroke(c,'#0c2537','M1608 102L1444 160V425Q1448 534 1568 525L1607 516',18);
      stroke(c,'#307271','M1613 92L1443 150V234M1444 411V470Q1449 513 1491 522',3);
      for(const [x,y,s,dir] of [[508,480,.63,-1],[1439,482,.64,1]]){
        c.save();c.translate(x,y);c.scale(s*dir,s);c.transform(1,.082,0,1,0,0);
        paint(c,'#091e31','M-103 -3H374V209H-103Z');
        paint(c,'#266163','M-98 -1L-129 -39H368V0Z');
        band(c,'#5c8a81',-103,-2,470,5);
        for(let j=0;j<3;j++){
          const u=3+j*104;
          band(c,'#123040',u,14,98,126);
          band(c,'#061c2c',u+34,29,31,5);
        }
        if(dir>0){
          paint(c,'#0c2535','M-16 -14L-2 -84H171V-14Z');
          paint(c,'#265461','M-16 -14L-2 -84H171L155 -14Z');
          paint(c,'#0b3037','M-7 -23L3 -76H158L149 -23Z');
          strip(c,'#367866',21,-63,8,7,0,29,.22);
          for(const x of [97,119,141])oval(c,x===119?'#ff7748':'#87b49d',x,-49,4);
          c.restore();
          continue;
        }
        oval(c,'#0a242e',44,-15,62,7);
        band(c,'#071b26',27,-53,15,39);band(c,'#051720',-36,-125,147,89);
        band(c,'#17383e',-29,-119,130,74);
        paint(c,'#225456','M-29 -120H8L54 -45H-30Z');
        band(c,'#529886',-21,-105,51,3);band(c,'#336865',-21,-95,69,2);
        band(c,'#f13f32',89,-42,5,3);c.restore();
      }
      light(c,905,388,469,'#4bdcaa80','#1eb69400');
    });
    layer(.59,c=>{
      c.lineCap='round';c.lineJoin='round';
      // Lit floor and contact shadow share the same print as the tank.
      paint(c,vertical(c,456,882,'#154d52','#0e3342','#081320'),'M0 631L763 492H1294L1608 680V918H-4Z');
      paint(c,'#10323d','M791 503H1288L1589 925H89Z');
      paint(c,vertical(c,488,878,'#377b71','#245655','#103446','#081525'),'M838 500H1264L1534 919H172Z');
      for(const y of [542,583,637,708,815]){
        const l=834-1.55*(y-500),r=1263+.635*(y-500);
        stroke(c,'#0c2b38',`M${l} ${y}L${r} ${y+1}`,3);
        stroke(c,'#63cab261',`M${l} ${y+4}L${r} ${y+4}`,1.5);
      }
      stroke(c,'#12303a','M959 507L605 912M1159 507L1232 911',3);
      // Broken reflections are horizontal because the flooded deck is nearly still.
      for(let i=0;i<124;i++){
        const x=rand()*1643,y=rand()*219+522;
        brush(c,i%2?'#1a638441':'#4291962f',x,y,20+rand()*121,1+rand()*7,.012);
      }
      light(c,1060,535,394,'#74ebac84','#4fdbb02a','#035d5800');
      paint(c,vertical(c,535,850,'#baffe27d','#58bf9c42','#4ed7b100'),'M923 554H1227L1209 660L1214 650L1203 710L1177 683L1207 803L937 803L994 690L823 740L887 683L822 692Z');
      for(let i=0;i<142;i++){
        const q=rand(),x=1052+(rand()-.5)*(262+q*160)-q*86,y=573+q*q*228;
        brush(c,i%3?'#a7ebc23c':'#0834474d',x,y,6+rand()*89,rand()*9+1,-.02);
      }
      for(let i=0;i<19;i++){
        const x=944+rand()*193,y=563+rand()*100;
        brush(c,'#deffdb60',x,y,rand()*53,2.2);
      }
      live(842,599,367,164,(p,t)=>{
        for(let i=0;i<11;i++){
          const x=875+Math.sin(i*6.53)**2*255,y=617+118*Math.cos(i*1.13)**2+3*Math.cos(t*.6+i);
          p.globalAlpha=.19+.17*Math.cos(i+t*1.1);
          brush(p,'#a5ffce',x,y,32+26*Math.cos(i*4.45+t*.87),2.5);
        }
      });
      c.save();atTank(c);
      // Paired feed lines bend into the ceiling beyond the crop.
      for(const [x,k] of [[898,-1],[1243,1]]){
        const tube=`M${x} 164C${x} 64 ${x+k*91} 61 ${x+k*102} -41L${x+k*118} -262`;
        stroke(c,ink,tube,33);stroke(c,'#285450',tube,10);
        stroke(c,'#638e79',tube,3);
        stroke(c,ink,`M${x} 131h${k*77}v423h${k*-73}`,25);
        stroke(c,'#4fa991',`M${x} 144h${k*70}v402h${k*-73}`,3);
        stroke(c,'#0f2637',`M${x+k*36} 109Q${x+k*157} 66 ${x+k*142} -214`,6);
      }
      c.save();c.translate(1066,0);
      const steel=across(c,-236,236,'#0a2029','#235452','#356864','#153b40','#071b26');
      oval(c,'#06111aca',8,591,271,47);
      oval(c,'#040c17',0,584,236,41);
      paint(c,steel,'M-235 535L231 537L235 580C228 632 -216 628 -233 577Z',4);
      stroke(c,'#509b7c','M-226 577Q-192 603 -82 602M115 608L205 590',2.8);
      for(let i=-5;i<=5;i++){
        const x=i*41,y=585-x*x*.00052;
        band(c,'#0a2531',x,y,3,21);
        if(i%4===1)band(c,'#6dd8ae',x+7,y+8,15,3);
      }
      oval(c,'#092832',0,538,234,42,0,4);
      oval(c,'#4cc69e',0,529,217,38);
      // Main glass. Keep the creature's silhouette clear against the fluid.
      const glass='M-202 166H202V524C200 567 -201 570 -202 524Z';
      paint(c,across(c,-203,203,'#265e60','#34bc98','#86f2b1','#50cba4','#19565c'),glass,4);
      c.save();c.clip(new Path2D(glass));
      light(c,-23,221,293,'#dcffb4','#98fec16e','#48f0a600');
      light(c,3,518,169,'#f3ffb5','#82fdad65','#bfffcd00');
      paint(c,vertical(c,159,499,'#f7ffd768','#dcfaae00'),'M-131 176L-23 174L151 542H-67Z');
      for(let j=0;j<91;j++){
        const x=rand()*387-195,y=rand()*360+169;
        oval(c,j%2?'#dafedb8c':'#10777848',x,y,.7+rand()*1.55);
      }
      // A curled specimen, all bent limbs, shell plates and an unfurling tail.
      const hide=vertical(c,262,489,'#24564b','#0c3436','#071b29');
      paint(c,'#174e4d','M-27 301C-38 221 94 216 109 257C123 311 164 297 158 240C175 281 147 321 117 294C95 270 105 245 67 245Q-1 240 -4 297Z M-63 370Q-140 396 -125 454C-118 485 -160 477 -166 452Q-153 509 -120 477Q-73 429 -47 430Z');
      paint(c,'#123a39','M6 351C107 370 36 470 106 465C156 461 166 384 132 338C185 361 186 447 139 481C98 522 28 480 23 441Z');
      paint(c,hide,'M-58 369C-94 390 -115 428 -85 456C-31 509 82 404 148 469C175 495 143 536 99 511C135 518 151 482 110 481C27 482 -96 562 -132 470Q-160 386 -91 343Z',3.1);
      paint(c,'#30725d','M-114 405Q-140 484 -52 474C-6 475 33 444 93 456Q26 459 -8 487Q-145 543 -114 405Z');
      stroke(c,'#6db784','M-113 466Q-79 521 -2 481M15 476Q97 449 125 471',2.8);
      strip(c,'#001829',-102,462,11,5,1.4,16,-.4);
      // Shell crown. The lower opening only hints at the anatomy within.
      paint(c,hide,'M-125 303L-105 309Q-88 280 -55 280L-66 263L-24 275L4 263L-4 244L30 261L53 254L51 240L70 257L83 272L112 273L99 285Q116 322 75 347L50 378L20 414L-6 427L-36 397L-40 369Q-92 364 -100 334Z',3.4);
      paint(c,'#346d56','M-107 311L-75 287L-51 291L-50 279L-20 286L31 264L66 264L84 292L25 292L-27 323L-33 303Z');
      paint(c,'#0a2029','M-99 318L-58 310L-79 322L-15 312L-31 333Q35 297 83 294L45 320L83 318L48 354L25 369L-5 359L-43 375Z');
      paint(c,'#071725','M-43 340Q-103 308 -134 358L-77 409Q-68 427 -87 460Q-51 443 -58 403L-81 360L-38 379ZM76 284L113 293L143 348L84 389L81 427L66 446L66 422L54 446L59 383L102 336L55 323Z',2.4);
      paint(c,'#34675b','M-129 355L-92 339L-85 354L-110 355L-73 408L-81 410ZM83 289L111 303L120 319L104 312L118 339L80 375L108 334Z');
      paint(c,'#133633','M-16 391L22 407L52 398Q20 445 -30 450L-13 430L-34 426Z');
      stroke(c,'#8ef6be','M-112 305L-81 284L-62 283M9 258L28 265L53 257M94 280L111 291L124 312M-127 369L-97 394',2.4);
      paint(c,'#81e49d','M-42 356L-8 365L37 343L10 366L-4 371ZM-34 374L4 384L29 368L2 390ZM-24 390L0 399L24 388L4 407Z');
      strip(c,'#49725c',48,286,8,5.1,-.4,13);
      light(c,-74,328,31,'#ff481dad','#ee281a00');
      oval(c,'#ff5416',-74,328,5,3,-.18);
      stroke(c,'#ffdaa1','M-80 328L-72 327',1.9);
      // Broken light along the upper shell follows the direction of the plates.
      for(let i=0;i<19;i++){
        const x=rand()*134-89,y=302-x*.23+rand()*26;
        brush(c,i%2?'#ccffbe28':'#14263852',x,y,4+rand()*44,1+rand()*7,-.39);
      }
      for(let i=0;i<35;i++){
        const x=rand()<.5?-181:162,y=rand()*234+201;
        brush(c,i%2?'#dbffb445':'#328a7035',x+rand()*19,y,8+rand()*83,.65+rand()*5,1.578);
      }
      // A worn glass edge and two long fluorescent reflections.
      paint(c,'#deffeb7f','M-186 177L-175 167L-182 451L-192 515ZM-161 221L-158 448L-165 412ZM154 159L175 174L170 398L160 453L162 306Z');
      paint(c,'#dcf9ca35','M-189 403L-89 208L-5 207L-184 508Z M100 195L138 186L5 439Z');
      stroke(c,'#fffed9b0','M-174 199L-179 318M-181 341L-186 402M157 200L160 265M185 345L180 481',2.8);
      c.restore();
      paint(c,steel,'M-231 153L-235 122C-236 61 238 59 234 120L231 159Z',4);
      oval(c,'#071d26',0,155,232,45,0,4);
      oval(c,'#327469',0,162,211,35);
      oval(c,'#75d6a3',-6,168,192,30);
      oval(c,'#d9ffbd',-24,166,152,23);
      oval(c,'#fbffdd',-24,166,134,18);
      light(c,-56,183,113,'#ecffc481','#b8ffbc00');
      stroke(c,'#6fc3a9','M-219 125Q-196 95 -44 90M43 87L112 91M168 101L212 112M-215 519Q-203 550 -131 553',3.4);
      stroke(c,'#c5fadc','M-202 197L-206 410M202 227V443M-211 532Q-125 582 124 560',2.7);
      strip(c,'#06212d',-197,116,10,5,-1.24,15);
      strip(c,'#072230',161,110,9,4,1.26,17,-.51);
      for(const k of [-1,1]){
        band(c,'#0b2b34',k*218-5,159,13,364);
        band(c,'#579d86',k*218,170,3,331);
        for(const y of [193,474])band(c,'#113438',k*218-11,y,24,21);
      }
      c.restore();
      c.restore();
      // Anchor moving bubbles inside the new glass envelope.
      live(tankX-206*unit,tankY+178*unit,412*unit,375*unit,(p,t)=>{
        atTank(p);p.translate(1066,0);
        for(let j=0;j<24;j++){
          const f=(.618*j+t*(.061+.002*(j%11)))%1;
          const x=(j%2?-1:1)*(103+52*Math.cos(j*1.6))+4*Math.cos(t*1.17+j),y=522-315*f;
          const r=(1.4+5*(j%9)/8)*(.68+f*.35);
          p.globalAlpha=Math.sin(Math.PI*f)*.92;
          p.beginPath();p.ellipse(x,y,r,r*.98,0,0,TAU);
          p.lineWidth=1.4;p.strokeStyle='#dcffda';p.stroke();
          oval(p,'#fffddf',x-r*.45,y-r*.55,.96+r*.14);
        }
        p.globalAlpha=.4+.16*Math.sin(1.86*t);
        light(p,0,386,89,'#81ffae97','#62ffad00');
      });
    });
    layer(.79,c=>{
      // Handrails are raked towards one vanishing point. Each foot crosses
      // the outer edge of the walkway, extending into the dark below.
      for(const [baseX,baseY,dx,dy] of [[793,447,-852,274],[1294,448,362,191]]){
        const p=(x,y)=>[baseX+dx*x,baseY+x*dy+y*(1+x)];
        for(const k of [0,.22,.56,.98]){
          const [x,y]=p(k,0),u=5+11*k;
          paint(c,'#061621',`M${x-u} ${y}h${u*2}v${111*(1+k)}h${-u*2}Z`);
          stroke(c,'#64bfa0',`M${x+u*.6} ${y}v${109+129*k}`,2.6);
          const foot=y+112*(1+k),dir=dx>0?1:-1;
          paint(c,'#041728a3',`M${x-u} ${foot}l${dir*(84+66*k)} ${16+18*k}l16 -2L${x+u*1.5} ${foot-3}Z`);
          oval(c,'#081e27',x,foot,u*2.2,u*.87);
          oval(c,'#387465',x-u*.9,foot-1,u*.45,1.25);
        }
        for(const h of [0,47,90]){
          const [x,y]=p(0,h),[a,b]=p(1,h);
          paint(c,'#071624',`M${x} ${y}L${a} ${b}v${h?14:31}L${x} ${y+12}Z`);
          stroke(c,h?'#256862':'#56a993',`M${x} ${y}L${a} ${b}`,2.9);
        }
        oval(c,'#387169',baseX,baseY,9,4);
      }
      brush(c,'#cb483879',557,521,95,4,-.31);
      brush(c,'#efd9ad9b',624,498,33,3,-.31);
      brush(c,'#7cffd780',1302,452,112,4,.49);
      paint(c,'#061321','M0 423L328 493L563 659L795 778L1040 929H0Z M1605 601L1431 650L1227 921H1610Z');
      paint(c,'#0d2936','M0 420L330 490L554 647L311 516L0 447Z');
      stroke(c,'#315565','M324 502L426 557M1444 649L1600 607',2.6);
    });
    layer(1,c=>{
      band(c,vertical(c,0,126,'#071220fa','#08172750','#03171a00'),0,0,1600,132);
      // Heavy cable silhouettes frame the empty air at the upper left.
      paint(c,'#040f19','M-4 -5H651L523 36L329 42L181 173L143 561L0 858ZM1603 0L1539 1L1576 615L1612 728Z');
      stroke(c,'#06121c','M268 -41C244 401 686 188 663 -35',14);
      stroke(c,'#06121c','M262 -24C221 316 534 274 602 -36M631 -10Q503 192 356 -18',6);
      stroke(c,'#040d18','M139 16Q437 8 607 46L787 -10M1402 -30Q1370 182 1582 239',22);
      stroke(c,'#061627','M1432 -13Q1343 145 1590 188M1518 1Q1453 80 1549 166',5);
      stroke(c,'#174039','M1419 77Q1440 173 1519 209M565 168Q600 144 618 106M456 197Q472 203 521 190',2.6);
      paint(c,'#08111b','M303 171L328 198L340 188L315 160Z M488 185L503 182L509 218L494 222Z');
      stroke(c,'#922e39','M317 171L330 190M495 187L502 216',4);
    });
  };
})();

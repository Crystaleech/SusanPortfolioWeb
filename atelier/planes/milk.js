// Milk Man Crushing • sunlit pool terrace. All figures share the 1600x900 stage.
(() => {
  'use strict';
  const scenes=window.PocketScenes ||= {};
  const ink='#193a63',ivory='#fffcee',TAU=2*Math.PI;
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
  function sparkle(c,x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s);
    paint(c,col,'M0 -18Q1 -2 12 0Q1 1 0 18Q-1 2 -12 0Q-1 -2 0 -18Z');
    c.restore();
  }
  function ridge(c,rand,points,col){
    const p=new Path2D();p.moveTo(0,515);
    function segment(x0,y0,x1,y1,n){
      if(x1-x0<3){p.lineTo(x1,y1);return}
      const x=(x0+x1)/2,y=(y0+y1)/2+n*(rand()-.5);
      segment(x0,y0,x,y,n*.58);segment(x,y,x1,y1,n*.58);
    }
    p.lineTo(...points[0]);
    for(let i=1;i<points.length;i++)segment(...points[i-1],...points[i],21);
    p.lineTo(1600,515);p.closePath();paint(c,col,p);
  }
  scenes.milk=({layer,rand,live=()=>{}})=>{
    const {brush,bough,bird,cloud,ridge:edge,meadow}=window.AtelierAir;
    // A pale, sunward rim for the left peak, cool haze in the saddle.
    layer(0,c=>{
      band(c,vertical(c,0,398,'#0f8bce','#5bcee9','#bceeed','#fff6d2'),0,0,1600,900);
      light(c,119,199,823,'#ffffda','#e4fff9b0','#98ffff00');
      for(const [x,y,z] of [[170,133,290],[578,208,164],[1260,119,229],[1425,142,100],[1369,157,53]]){
        brush(c,'#f5fff884',x,y,z,5,-.065);
        brush(c,'#f5fff882',x+26,y+5,z*.51,2,-.049);
      }
    });
    layer(.085,c=>{
      cloud(c,rand,43,288,1.6,'#fffdf1');
      cloud(c,rand,392,301,.8,'#fffef2');
      cloud(c,rand,1293,325,.76,'#f4fff7');
      cloud(c,rand,1577,303,1.1,'#fffff6');
      paint(c,'#d9f7f1','M0 258Q80 226 154 250Q215 231 246 272Q360 232 419 295L590 329H-4Z M1271 337L1394 277Q1438 241 1487 258Q1507 241 1531 246Q1554 221 1600 222V393Z');
      light(c,156,229,369,'#fffbc586','#fff9d600');
      live(323,63,426,152,(p,t)=>{
        p.translate(24*Math.sin(t*.088),2*Math.cos(t*.33));
        paint(p,'#fffff4','M362 173L398 169Q413 159 432 159Q455 126 485 140Q490 122 516 131Q526 117 544 129Q570 123 586 151Q607 145 635 161L677 164L442 177L466 172Z');
        brush(p,'#fafffcbd',439,184,183,4,-.047);
        oval(p,ivory,483,126,3);oval(p,ivory,565,125,2);
      });
    });
    layer(.18,c=>{
      // The lightest range has long dry strokes that follow the valley, not the screen.
      const haze=colors(c.createLinearGradient(327,199,1369,295),['#efdeb6','#a9c3d2','#86bbd6']);
      ridge(c,rand,[[0,247],[107,288],[184,281],[288,320],[390,263],[444,268],[566,207],[601,210],[668,171],[747,138],[761,144],[774,138],[837,189],[878,195],[924,226],[939,225],[997,272],[1080,275],[1160,320],[1308,295],[1398,298],[1518,216],[1600,198]],haze);
      paint(c,'#fffae3bd','M628 194L746 139L765 146L773 141L818 173L794 167L812 182L778 157L793 182L749 160L754 188L725 166L671 221L695 182Z');
      paint(c,'#839ec326','M772 146L828 184L904 245L868 230L884 261L808 204L835 253L807 228Z');
      for(let i=0;i<136;i++){
        const x=572+rand()*494,y=186+Math.abs(757-x)*.48+rand()*85;
        brush(c,i%2?'#fffddd26':'#557db324',x,y,4+rand()*68,2+rand()*9,x>750?.67:2.61);
      }
      light(c,709,308,360,'#fff9d678','#f8ffff00');
      edge(c,rand,[0,319,115,279,166,303,230,308,351,321,389,285,419,283,499,254,592,302,660,304,749,285,831,278,946,310,1070,256,1176,291,1290,271,1317,247,1391,255,1512,220,1600,181],
        colors(c.createLinearGradient(200,266,1491,303),['#d9d9a6','#92c5bd','#6e9eba']),570,6);
      edge(c,rand,[0,266,201,321,290,321,377,340,465,328,541,292,625,297,725,338,789,332,900,292,1035,347,1207,355,1371,320,1474,284,1600,259],
        colors(c.createLinearGradient(109,314,1440,381),['#cbd585','#71b6a4','#4f98a3']),535,9);
      edge(c,rand,[0,350,199,334,288,371,355,365,460,377,545,355,639,343,774,361,924,344,1048,372,1224,334,1357,346,1478,312,1600,281],
        colors(c.createLinearGradient(40,341,1490,367),['#9cbd66','#55a884','#247c81']),538,16);
      light(c,129,304,746,'#fff3a7b5','#ffe9ba00');
      live(827,78,327,172,(p,t)=>{
        const x=31*Math.sin(.091*t);
        for(const [u,v,s,a] of [[898,136,.58,.1],[948,121,.81,-.1],[982,153,.38,.3],[1053,143,.46,-.2]])
          bird(p,u+x,v+3*Math.sin(.69*t+s*4),s,a+.15*Math.sin(.95*t+u),'#255476b3');
      });
    });
    layer(.32,c=>{
      const trees=colors(c.createLinearGradient(10,339,1510,382),['#89a946','#3c9b69','#11747d']);
      for(let i=0;i<322;i++){
        const x=rand()*1600,r=6+rand()*14,y=380+6*Math.sin(x*.016)+4*Math.cos(x*.041);
        const crown=.51+rand()**8*1.08;
        oval(c,trees,x,y,r,r*crown);
        // Break up the tree line with sunlit brush tips.
        for(let n=0;n<8;n++){
          const a=Math.PI*rand(),u=x+Math.cos(a)*r,v=y-Math.sin(a)*r*crown;
          const tip=2+rand()*10,width=2+rand()*7;
          paint(c,trees,`M${u} ${v+1}l${tip*.35} ${-tip}l${width*.36} ${tip*.6}l${-width*.33} ${tip*.6}Z`);
          if(n===0)brush(c,'#ffe98565',u-5,v,rand()*7+1,3,-.61);
        }
      }
      band(c,trees,0,380,1600,31);
      light(c,324,340,483,'#fff9bd94','#ccd52400');
      band(c,'#79bec1',0,395,1600,109);
      band(c,'#fff4cd',0,393,1600,8);
      for(let i=0;i<19;i++)band(c,'#296b9862',i*94,373,3,21);
      stroke(c,'#fffdd8ae','M0 376L1600 374M0 386H1600',1.7);
      for(const [x,y,s] of [[265,397,.76],[431,396,.49],[1422,395,.45]]){
        c.save();c.translate(x,y);c.scale(s,s);
        oval(c,'#1a678398',27,1,42,2.5);
        band(c,'#627c94',-2,-83,5,82);
        paint(c,'#fff2ce','M-103 -58Q-49 -77 -8 -96L1 -103L10 -97Q55 -77 98 -58L98 -52L55 -55L48 -51L4 -54L-4 -51L-39 -54L-49 -51L-90 -54L-103 -52Z',1.1,'#588897');
        paint(c,'#f67538','M-101 -59L-4 -97Q-41 -74 -50 -58L-49 -52L-85 -54L-102 -52ZM-4 -52L-6 -58L-2 -97Q13 -87 45 -58L48 -52L4 -54Z');
        paint(c,'#ac413e75','M-102 -59L96 -59L99 -52L0 -51Z');
        c.restore();
      }
      light(c,107,360,466,'#fffad47a','#ffefd000');
    });
    layer(.45,c=>{
      // Cool water, set off by the warm light on the near tile.
      band(c,vertical(c,409,734,'#63e4dc','#1dbac6','#107ebb','#0c5c98'),0,409,1600,492);
      band(c,'#fff9d6',0,409,1600,3);
      paint(c,'#1a8fcc64','M0 412H1600V420L1359 422 1397 426 475 418 215 421 342 426 0 428Z');
      for(let i=0;i<268;i++){
        const u=rand(),x=rand()*1608,y=416+u*u*254,s=(u+.3)*(rand()*43+3);
        paint(c,i%3?'#a7fcf251':'#0380b765',`M${x} ${y}l${s} ${u*1.7}l${-s*.33} 1.5l${-s*1.27} -.2Z`);
      }
      for(const x0 of [610,315]){
        const x1=x0-610;
        paint(c,'#227eb754',`M${x0} 424L${x1} 645H${x1+108}L${x0+18} 424Z`);
      }
      for(let i=0;i<=30;i++){
        const k=(Math.exp(i*.098)-1)/16.4,s=.23+.86*k;
        const x=719-k*775,y=421+k*155;
        oval(c,'#1475ae94',x+4*s,y+7*s,50*s,6*s,-.18);
        oval(c,Math.floor(i/3)%2?'#ff7745':ivory,x,y,42*s,8*s,-.188);
        oval(c,'#fff4c8',x-9*s,y-3*s,19*s,2*s,-.19);
      }
      light(c,252,393,375,'#fff9c888','#bfffff00');
      for(let i=0;i<106;i++){
        const x=rand()*1600,y=423+rand()**1.8*158;
        brush(c,i%2?'#fffddb6d':'#88e5ef99',x,y,5+68*rand(),.5+rand()*4,-.018);
      }
      live(40,410,803,198,(p,t)=>{
        for(let i=0;i<84;i++){
          const u=i/84,x=370+Math.sin(i*38.7)*289+9*Math.cos(t*.71+i),y=421+u*125+2*Math.sin(i*17+t);
          const phase=t*1.31+i*4.16;
          p.globalAlpha=.47+.39*Math.sin(phase);
          const s=1.7+.8*Math.sin(phase);
          oval(p,'#fffde8',x,y,(3+i%8)*s,.6+u*1.2);
          if(i%8===1)sparkle(p,x,y,s*.343,'#fffef0');
        }
      });
    });
    layer(.71,c=>{
      // Keep the whole silhouette between the controls even on a narrow crop.
      const hero=(p)=>{p.translate(1070,441);p.scale(.656,.656);p.translate(-1043,-390)};
      c.lineJoin='round';c.lineCap='round';
      const patio='M475 530L1610 383V795Z';
      paint(c,vertical(c,509,917,'#239fc0','#1361a2','#162d69'),'M475 526L1610 761V923H473Z');
      paint(c,'#104e90','M472 553L1600 796V824L481 567Z');
      stroke(c,'#70c3cb','M485 576L1607 847',3);
      paint(c,vertical(c,405,747,'#e0fff5','#fff3c8','#8bd2d8'),patio,3,'#206492');
      const blocks=[[554,520],[692,502],[890,476],[1150,443],[1495,397]];
      const lip=[[621,564],[841,616],[1157,689],[1502,770]];
      for(const [x] of lip){
        const w=1+(x-460)*.00022;
        stroke(c,'#183d76af',`M${x} ${530+(x-475)*.234}v265`,4*w);
        stroke(c,'#88d6eac7',`M${x+4} ${532+(x-475)*.234}v262`,2*w);
      }
      c.save();c.clip(new Path2D(patio));
      for(const [x,y] of blocks){
        const Y=y+(y-290)*(1640-x)/(x+520);
        stroke(c,'#74b8bf96',`M${x-3} ${y-2}L1640 ${Y-3}`,2.8);
        stroke(c,'#fffde6',`M${x} ${y+1}L1640 ${Y+1}`,2.2);
      }
      for(const [x,y] of lip){
        stroke(c,'#5d9fb5a1',`M${x-4} ${y+1}L2188 311`,3);
        stroke(c,'#ffffe6',`M${x+1} ${y+4}L2188 315`,3);
      }
      paint(c,'#78bbdc29','M1357 380L1524 357L1281 850L1055 823Z');
      for(let i=0;i<177;i++){
        const x=rand()*1208+432,y=rand()*325+388;
        oval(c,i%2?'#4585a32a':'#fffeda82',x,y,.57+rand()*2.7,1.15);
      }
      // Stray leaf shadows break up the broad wash of sunlight on the tiles.
      c.save();c.globalAlpha=.27;
      for(const [x,y,s,a] of [[1640,559,1.52,3.3],[1617,505,.72,3.64],[1568,621,1.36,2.88],[1414,671,1.2,3.36],[1202,720,.88,3.51]])
        bough(c,rand,x,y,s,a,'#3373ac','#5c9dcc',7);
      c.restore();
      for(let i=0;i<87;i++){
        const x=486+1158*rand(),y=435+rand()*242;
        brush(c,i%2?'#fffbdf6d':'#739ec81e',x,y,28+rand()*93,rand()*7,.23);
      }
      hero(c);
      // A foreshortened shadow anchored under the pump shoe and the rear grip.
      paint(c,'#3184adb0','M888 511Q914 492 968 497L1079 501L1140 491L1368 491L1421 512L1466 513L1499 534L1580 562L1601 610L1466 620L1397 591L1314 592L1242 572L1103 562L1042 542L939 543L913 533Z');
      paint(c,'#285f9db5','M916 529L1182 512L1281 544L1406 570L1354 579L1267 576L1157 545L1017 537L948 544Z');
      oval(c,'#123c7fcb',974,529,84,7,.006);
      oval(c,'#163262de',1260,559,89,12,.03);
      strip(c,'#163876aa',1264,563,14,5,.65,14,-.7);
      strip(c,'#18579899',1003,531,15,4,.15,11,-1.14);
      // Milk fans out across the ceramic glaze.
      const spill='M671 555Q707 547 747 546Q752 541 773 541L760 534Q759 528 785 531Q822 541 856 532Q874 525 883 531L877 539Q898 544 938 544Q952 550 919 555L883 555Q842 558 857 568Q883 577 849 580Q817 579 807 570Q802 564 769 571Q752 575 748 568L757 561Q712 566 703 562Q704 558 671 555Z';
      c.save();c.translate(4,5);paint(c,'#528dab96',spill);c.restore();
      paint(c,'#fffef1',spill,1.9,'#499ab9');
      paint(c,'#b4dfe8','M710 560Q782 554 774 561L760 569Q806 558 820 568L844 578Q830 555 908 552L879 555L852 555Q815 547 808 559L784 557Z');
      for(const [x,y,r] of [[750,532,8],[904,568,13],[921,561,6],[811,581,7],[717,568,8],[792,526,8],[942,548,4]]){
        oval(c,'#478ab3a8',x+1,y+2,r,r*.38);
        oval(c,'#fffff5',x,y,r,r*.38);
      }
      c.restore();
      paint(c,'#fffada','M475 528L1602 386V393L543 534L1603 788L1601 797L474 538Z');
      stroke(c,'#1d6995','M482 543L1609 809',2.4);
      stroke(c,'#fffdf2','M718 598L866 632M911 640L1045 672M1412 758L1509 781',2.2);
      // A single, low-slung pool toy, viewed slightly from its muzzle.
      c.save();hero(c);c.translate(812,452);c.rotate(-.218);
      const white=vertical(c,-80,55,'#ffffef','#fff9df','#d9e7eb');
      const blue=vertical(c,-65,69,'#6acde8','#0d92dc','#265797');
      const mango=vertical(c,-75,60,'#ffbd3e','#ff8b1e','#ff5f21');
      // Leave an actual opening in the guard. The ceramic and the shadow
      // painted under the toy stay visible through the gap.
      const hole='M245 50L332 51L343 96Q341 110 321 108L275 100Q256 99 245 50Z';
      c.save();c.clip(new Path2D('M150 0H524V256H150Z'+hole),'evenodd');
      paint(c,'#123469','M219 41L343 36L429 30L445 63L428 84L455 184L467 197L464 217L370 199L359 174L339 111L318 127L250 117Q227 107 219 41Z',4.2);
      paint(c,'#fafff2','M230 46L333 53L373 108L349 122Q337 124 285 115L255 112Q236 104 230 46Z');
      paint(c,'#507bbb','M240 71L261 104L338 114L361 100L348 122L278 116L249 105Z');
      c.restore();stroke(c,ink,hole,3);
      paint(c,'#fd6c23','M280 53Q277 72 298 89Q301 92 294 93L284 85Q264 75 265 53Z',2.6);
      paint(c,blue,'M320 52L426 48L417 78L450 201L380 187L361 147L357 128Q342 116 338 97Z',3);
      paint(c,'#8addf0','M340 66L359 89L379 142L381 168L358 122Z');
      paint(c,'#192f69','M373 81Q388 72 411 84L440 194L402 188L375 130Z',2);
      for(let j=0;j<5;j++)stroke(c,'#4079c1',`M${381+j*4} ${101+16*j}l${28+j*1.8} -7`,4.8);
      paint(c,mango,'M368 169L455 186L466 199L465 215L369 195L362 180Z',3.5);
      paint(c,'#c04434','M371 188L458 204L464 198L465 215L369 195Z');
      stroke(c,'#ffd673','M365 178L385 178L422 186',3.3);
      strip(c,'#802537ae',436,193,5,4,.66,9,.46);
      // The clear milk tank clips into a pair of moulded blue saddles.
      paint(c,'#15326b','M177 -61L198 -114L248 -122L277 -95L362 -103L370 -129L415 -128L429 -58Z',3.6);
      paint(c,'#4578b6','M189 -85L208 -109L254 -111L265 -78L224 -65Z');
      paint(c,'#1d568a','M412 -155L469 -152L470 -115L408 -116Z',3.7);
      const tank='M166 -157Q183 -209 228 -210L392 -210Q426 -210 436 -177L442 -124Q437 -95 396 -92L219 -89Q176 -89 166 -130Z';
      paint(c,vertical(c,-214,-89,'#9df9ff','#32aef4','#42c9eb'),tank,4.3);
      const fill='M173 -150Q179 -172 183 -180Q210 -191 249 -170Q286 -154 325 -160Q362 -168 395 -149Q414 -139 436 -145L434 -124Q427 -102 398 -99L217 -96Q191 -98 176 -125Z';
      paint(c,ivory,fill,1.7,'#2084a9');
      paint(c,'#b8dce8','M176 -127Q193 -104 218 -110L325 -113Q384 -108 409 -140L434 -144L429 -120Q419 -101 396 -100L215 -97Q194 -95 176 -127Z');
      // Broken Holstein markings, printed on the outside of the tank.
      paint(c,'#132a52','M237 -207Q241 -194 263 -196Q285 -199 292 -182Q301 -170 284 -158Q279 -157 268 -141Q255 -128 241 -140Q231 -149 234 -167Q233 -180 215 -190L204 -203Z M315 -95Q334 -101 327 -118Q317 -139 341 -145Q353 -149 368 -136Q382 -126 393 -130Q408 -130 402 -111L394 -96Z M373 -210L410 -202Q397 -198 394 -188Q378 -167 360 -185Q344 -194 352 -208Z');
      oval(c,'#1b3659',298,-148,5.5,8.5,.55);
      oval(c,'#1c335b',227,-119,10,6,.31);
      stroke(c,'#4a91b1','M181 -152Q191 -169 212 -167M297 -160Q328 -161 358 -153',1.4);
      stroke(c,'#fbfffa','M177 -159Q187 -197 213 -199L326 -201M339 -201H378M213 -192H227',4.8);
      paint(c,'#ffffff96','M246 -188L263 -194H324L317 -193ZM401 -195Q427 -186 426 -142L413 -173Z M188 -166L196 -161L191 -143L186 -140Z');
      oval(c,'#ffffffbc',343,-181,4.6);
      stroke(c,'#1a4483','M209 -206Q228 -159 215 -100M403 -203Q416 -127 401 -96',1.85);
      strip(c,'#16508195',301,-106,8,4,0,9);
      paint(c,mango,'M432 -184L463 -182Q474 -182 475 -162L477 -132Q478 -116 467 -113L440 -114Z',3.6);
      paint(c,'#c83e23','M443 -120L475 -134L473 -117L444 -113Z');
      for(let i=0;i<4;i++)stroke(c,'#90303b',`M${439+i*8} -170l4.5 40`,1.8);
      stroke(c,'#fff5be','M438 -179L461 -177',3);
      // Rounded outer casing, with a white cutback and an orange fill gauge.
      const body='M43 -52L144 -57L170 -81Q197 -90 256 -88L414 -92Q446 -92 464 -66L478 -35Q483 -16 464 6L425 57L329 60L308 48L228 51L202 65L72 64L43 52Z';
      paint(c,white,body,4.8);
      paint(c,'#92c5df','M61 27Q110 49 184 42L263 31L306 41L388 35L410 15L473 -47Q487 -19 450 23L425 57L318 58L308 48L228 49L201 65L72 64Z');
      paint(c,'#204683','M388 54L473 -38L476 -21L458 15L427 56Z');
      paint(c,'#ffa833','M405 31L472 -45L476 -28L428 34Z',2);
      paint(c,'#ed492b','M432 19L470 -33L473 -23L440 24L420 32Z');
      paint(c,blue,'M60 -49L151 -48L176 -78L399 -83L428 -68L362 23L283 27L261 12L157 23L129 40L89 34Z',3.4);
      paint(c,'#1660bc','M151 23L130 41L84 37L221 -26L337 -37L357 -42L318 -14L353 -22L385 -59L411 -45L368 19L289 28L255 12Z');
      paint(c,'#023888','M166 20L251 -2L288 16L364 11L395 -34L370 24L286 28L264 13Z');
      paint(c,'#7de4f5','M75 -45L157 -46L184 -76L286 -77L258 -65L288 -67L156 -52L149 -39L83 -27Z');
      paint(c,ivory,'M98 2L156 -19L248 -35L219 -27L245 -30L186 -14L150 7Z M305 -74L332 -76L315 -71Z');
      paint(c,'#ff7626','M122 4L171 -9L162 0L232 -19L155 13Z M284 38L353 34L368 29L364 39L325 42Z');
      for(let i=0;i<3;i++){
        const x=375-i*12;
        stroke(c,ink,`M${x} -61l-13 18`,6);
        stroke(c,'#53d7ff',`M${x+2} -61l-13 17`,1.7);
      }
      for(const [x,y] of [[409,-58],[232,30],[391,20],[172,-42]]){
        oval(c,'#223f6d',x,y,5.7,5.3);
        oval(c,'#b2c6d8',x-.9,y-1,3.6,3.2);
        stroke(c,'#1a3457',`M${x-4} ${y+1}l6 -4`,1.35);
      }
      // A tapering milk drop on the circular pump button.
      oval(c,ink,284,-32,52,56,-.21);
      oval(c,'#3d6595',285,-31,49,53,-.21);
      oval(c,'#fffdd6',280,-34,48,51,-.21);
      oval(c,'#ff9720',281,-34,41,45,-.21,2.8);
      paint(c,'#f95a16','M247 -12Q300 5 318 -53Q323 -20 295 -1Q263 12 247 -12Z');
      paint(c,ivory,'M284 -69Q279 -55 262 -40C241 -18 280 2 296 -14C312 -30 285 -49 284 -69Z',2.5);
      paint(c,'#79d8ec','M263 -29Q278 -16 296 -37Q303 -12 285 -12Q269 -11 263 -29Z');
      sparkle(c,304,-57,.51,'#fff7bb');
      stroke(c,'#fff7dd','M63 -51L144 -54L169 -79M182 -80L244 -82M321 -83L382 -86M410 -87Q433 -89 445 -78',3.6);
      strip(c,'#143663b5',365,41,7,4.4,-1.9,12,.35);
      strip(c,'#104181d6',139,-38,6,4,-.7,13);
      strip(c,'#efffffb8',201,-74,8,4,-.41,10,.7);
      // Ribbed fore-end. Two rubber pads underneath take the weight.
      paint(c,ink,'M49 29L203 29L221 65L209 95L203 121L87 96L76 65L50 54Z',3);
      paint(c,mango,'M60 27L205 24L216 66L207 96L81 89Z',3);
      paint(c,'#dd4427','M79 51L92 76L207 80L213 64L205 95L79 92Z');
      paint(c,'#243760','M94 96L197 95L197 119L84 98Z');
      for(let j=0;j<5;j++){
        const x=96+j*21;
        paint(c,'#cf4126',`M${x} 32l7 -2l13 43l-7 5Z`,1.4,'#843632');
        stroke(c,'#ffdf76',`M${x-1} 35l9 32`,2.2);
      }
      stroke(c,'#ffec92','M67 30L195 28L202 30M95 83L136 84',2.7);
      // Short, oversize muzzle in three foreshortened rings.
      paint(c,'#1b3979','M20 -70L71 -65Q99 -59 104 -12Q114 47 89 58L52 70L29 65Z',3);
      paint(c,'#2ec6f1','M30 -67L65 -63Q92 -57 97 -30L67 -25Z');
      paint(c,mango,'M-6 -70L31 -71Q74 -76 81 -14Q92 50 54 67L13 71Z',3.5);
      paint(c,'#c44128','M22 20L81 1L72 35Q66 59 48 67L12 72Z');
      stroke(c,'#87342e','M64 -29L48 -29M53 -6L70 -8M70 18L53 20',3.9);
      stroke(c,'#ffe390','M63 -34L48 -34M54 -11L70 -13M72 14L54 16',2.2);
      oval(c,'#ffc346',0,0,52,71,.01,4.6);
      oval(c,'#ff8021',1,1,45,63,.01);
      paint(c,'#ffab23','M-32 34Q10 42 35 -29Q51 41 6 63Q-14 59 -32 34Z');
      oval(c,'#15284c',-4,-1,32,45,.02);
      oval(c,'#353d7e',-7,0,27,39,.01);
      oval(c,'#38cdf9',-7,-2,21,32,.02,3);
      oval(c,'#13264e',-11,-2,14,22,.04,2.8);
      oval(c,'#07163b',-14,-6,8,13,.13);
      stroke(c,'#fff6bf','M-46 -16Q-36 -66 2 -65M6 -64L14 -61M38 -47Q32 -58 19 -60M-24 -2Q-21 -28 -8 -30',3.9);
      stroke(c,ink,'M-48 29Q-19 89 44 69M36 -47Q74 8 28 61',3.2);
      strip(c,'#ab2932bd',-29,43,7,5,2,11,.55);
      // Broken streaks of light follow the rake of the plastic shell.
      for(let i=0;i<36;i++){
        const x=rand()*226+102,y=rand()*59-48;
        brush(c,i%3?'#efffff25':'#54276b22',x,y,10+rand()*35,.7+rand()*3.5,-.13);
      }
      brush(c,'#fffbda91',185,-68,107,6,-.068);
      brush(c,'#ffd05f81',96,31,75,5,-.1);
      brush(c,'#09255758',319,8,46,5,-.08);
      brush(c,'#8dfada75',231,-192,75,4,-.072);
      // A bit of milk hangs from the nozzle.
      paint(c,'#fffff1','M-26 -5Q-23 -12 -15 -5Q-4 -1 -1 -6L-4 6Q-3 19 -15 31Q-20 41 -25 28Q-24 21 -26 -5Z',1.8,'#09649d');
      paint(c,'#b7ebfe','M-23 26Q-12 25 -6 5Q-6 19 -18 31Z');
      c.restore();
      // This patch encloses the nozzle and the entire splash, including the outer ring.
      live(834,467,154,134,(p,t)=>{
        hero(p);
        const f=(t*.32+.065)%1;
        const drop=Math.min(f/.32,1);
        if(f<.32){
          const x=801-8*drop,y=483+72*drop*drop;
          oval(p,'#398fbdba',x+.5,y+1,3.5,6.9,.114);
          oval(p,'#fffdf1',x,y,3.2,6.35,.114);
        }else{
          const k=(f-.32)/.68;
          p.globalAlpha=.93*(1-k);
          p.lineWidth=1.78;p.strokeStyle='#6ecbe3';
          p.beginPath();p.ellipse(794,553,6+k*57,1.6+k*8,0,0,TAU);p.stroke();
          if(k<.28){
            for(const side of [-1,1]){
              oval(p,ivory,794+side*k*89,552-Math.sin(k*10.9)*14,2.6,3.9,side*.31);
            }
          }
        }
      });
    });
    layer(1,c=>{
      // Leaf shadows and an out-of-focus fringe of sunlit leaves at the pool's edge.
      paint(c,vertical(c,491,918,'#087792','#113565','#112656'),'M-5 507L214 523Q458 566 765 717L1225 884L1518 922H-5Z');
      paint(c,'#115789','M-2 541L184 534L296 555L139 549L215 565L-2 568Z');
      paint(c,'#103f73','M562 690Q1074 814 1600 766V940H891Z');
      const deep='#0e4762',sunlit='#16757b';
      for(const [x,y,s,a] of [[-25,95,1.45,.21],[-18,30,1.73,-.12],[155,10,.79,.04],[-46,88,1.12,.88],[-17,535,.77,-.62],[23,574,.96,-.19],[1639,623,1.04,3.96],[1674,529,.87,3.53]]){
        bough(c,rand,x,y,s,a,deep,sunlit,10);
      }
      paint(c,deep,'M-1 -6H306Q257 45 198 46L212 40L124 66L0 141Z M-6 31L133 64L82 77L23 179L0 315Z');
      live(0,0,438,266,(p,t)=>{
        bough(p,()=>.52,6,101,.95,.5+.041*Math.sin(.81*t),'#0f5b6e','#3c8a80',8);
        bough(p,()=>.57,194,39,.9,.07+.04*Math.sin(.73*t+1),deep,sunlit,6);
      });
      meadow(c,rand,1359,x=>849-(x-1360)*.28,240,55,deep,1.5);
      paint(c,'#10355b','M1342 918Q1467 812 1578 749Q1562 742 1529 751Q1563 721 1598 721Q1506 707 1496 653Q1541 688 1562 682L1550 671Q1581 680 1595 701L1601 697C1542 655 1537 637 1541 590Q1552 605 1560 621L1565 607Q1602 659 1616 618V916Z');
    });
  };
})();

(()=>{
'use strict';
const scenes = window.PocketScenes ||= {};
const path=(c,ink,d)=>{c.fillStyle=ink;c.fill(new Path2D(d))};
const line=(c,ink,w,d)=>{c.strokeStyle=ink;c.lineWidth=w;c.stroke(new Path2D(d))};
const rect=(c,ink,x,y,w,h)=>{c.fillStyle=ink;c.fillRect(x,y,w,h)};
const oval=(c,ink,x,y,r,h=r,a=0)=>{c.fillStyle=ink;c.beginPath();c.ellipse(x,y,r,h,a,0,Math.PI*2);c.fill()};
function grad(c,y,Y,...colors){
  const g=c.createLinearGradient(0,y,0,Y);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
}
function light(c,x,y,r,...colors){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
  rect(c,g,0,0,1600,900);
}
function at(c,x,y,s,fn){
  c.save();c.translate(x,y);c.scale(s,s);fn();c.restore();
}
// Thin winter branches are tapered from one fork to the next.
function twig(c,rand,col,x,y,angle,length,width,n,berries=true){
  const a=angle+(rand()-.5)*.36;
  const X=x+Math.sin(a)*length, Y=y-Math.cos(a)*length;
  const u=Math.cos(a)*width*.5,v=Math.sin(a)*width*.5;
  const mx=(x+X)*.5+(rand()-.5)*.09*length, my=(y+Y)*.5+(rand()-.5)*.09*length;
  c.beginPath();c.moveTo(x-u,y-v);c.lineTo(mx-u*.85,my-v*.85);c.lineTo(X-u*.62,Y-v*.62);
  c.lineTo(X+u*.62,Y+v*.62);c.lineTo(mx+u*.87,my+v*.87);c.lineTo(x+u,y+v);c.fillStyle=col;c.fill();
  if(n>0){
    twig(c,rand,col,X,Y,a+.16+rand()*.32,length*(.54+rand()*.3),width*.65,n-1,berries);
    twig(c,rand,col,X,Y,a-.15-rand()*.52,length*(.44+rand()*.35),width*.77,n-1,berries);
  }else if(berries)oval(c,col,X,Y,.9+rand()*2,rand()*2+1,a);
}
function tuft(c,rand,col,x,y,s,lean=0){
  at(c,x,y,s,()=>{
    for(let i=0;i<9;i++){
      const a=lean+(rand()-.5)*2, d=rand()*.67+.36;
      c.save();c.rotate(a);c.scale(d,d);
      c.fillStyle=col;
      c.beginPath();c.moveTo(0,0);
      c.quadraticCurveTo(-4-rand()*6,-15,rand()*9-3,-33-rand()*13);
      c.quadraticCurveTo(7,-20,0,0);c.fill();
      c.restore();
    }
  });
}
function ridge(c,rand,ink,points,jag=8,step=6){
  const contour=[];
  const shelf=(x,y,X,Y,d)=>{
    if(X-x<step){contour.push([x,y]);return}
    const m=(x+X)*.5,h=(y+Y)*.5+(rand()-.5)*2*d;
    shelf(x,y,m,h,d*.64);shelf(m,h,X,Y,d*.64);
  };
  points.slice(1).forEach(([X,Y],i)=>shelf(...points[i],X,Y,jag));contour.push(points.at(-1));
  c.fillStyle=ink;c.beginPath();c.moveTo(0,930);for(const [x,y] of contour)c.lineTo(x,y);c.lineTo(1600,930);c.fill();
  return contour;
}
// A few quick, tapered hatches following a plane or a fabric fold.
function pencil(c,col,x,y,count,stride,rise,dx,dy,thick=1.6){
  c.fillStyle=col;
  for(let i=0;i<count;i++){
    const f=.79+Math.sin(i*8.9+x)*.21, w=thick*(.7+.32*Math.cos(i*5.1));
    const u=x+i*stride+Math.sin(i*1.9)*1.1, v=y+i*rise+Math.sin(i*4)*1.4;
    c.beginPath();c.moveTo(u,v);c.lineTo(u+dx*.29+w,v+dy*.26+w*.22);
    c.quadraticCurveTo(u+dx*f*.86+w*.44,v+dy*f*.85,u+dx*f,v+dy*f);
    c.lineTo(u+dx*.48,v+dy*.5);c.fill();
  }
}
function ripples(c,t,x,y,r,speed,col='#f9ffef',offset=0,strength=1){
  for(let j=0;j<3;j++){
    const q=(t*speed+offset+j/3)%1, a=(q*.87+.13)*r;
    c.save();c.translate(x,y);
    c.globalAlpha=Math.sin(q*Math.PI)*.62*strength;
    c.lineWidth=1.65-.77*q;c.strokeStyle=col;
    c.beginPath();c.ellipse(0,0,a,a*.106,0,.04+j*.29,2.91-j*.12);c.stroke();
    c.beginPath();c.ellipse(0,0,a,a*.106,0,-2.7+j*.32,-.15-j*.26);c.stroke();
    c.lineWidth=1-q*.5;
    c.beginPath();c.ellipse(0,0,a*1.08,a*.114,0,2.24-j*.45,3.48);c.stroke();
    c.restore();
  }
}
scenes.wonder=({layer,rand,live=()=>{}})=>{
  layer(0,c=>{
    rect(c,grad(c,0,900,'#83accc','#bfdbea','#d7eced','#779ab3','#385672'),0,0,1600,900);
    light(c,996,254,429,'#fff8dcac','#ebfbf677','#e3fff700');
    oval(c,'#ffffeddf',1008,273,114);
    for(let i=0;i<13;i++)oval(c,'#f3fcff25',940+rand()*290,320+rand()*46,30+rand()*127,.3+rand()*2);
  });
  layer(.08,c=>{
    ridge(c,rand,grad(c,255,532,'#89afc274','#bbd9e59f','#ecfaf900'),
      [[0,331],[175,226],[340,304],[527,193],[652,268],[846,350],[965,380],[1196,327],[1344,217],[1600,346]],13);
    for(const [x,y,a,len] of [[30,492,.32,384],[208,560,-.13,406],[478,528,-.46,405],[715,531,.04,360],[870,513,-.1,126],[1220,518,.23,307],[1364,490,.17,370]]){
      twig(c,rand,'#527a990f',x,y,a,len,12,3,false);
    }
  });
  layer(.19,c=>{
    const blue=grad(c,325,553,'#5477928c','#7a9fb2a9','#d0e2eb00');
    // Build the tower downward to the far shore before overlapping its foot
    // with the waterfront roofs. The lowest storey runs behind the houses.
    path(c,'#7999ad94','M642 525L661 337H716L730 525Z');
    for(let i=0;i<3;i++){
      const x=689,y=343-i*29,w=58-i*8;
      path(c,'#799bb1be',`M${x-w} ${y-3}q${w*.62} 8 ${w} -23q${w*.45} 31 ${w} 23l-9 8h-10v28h${-2*w+38}v-27h-10Z`);
      line(c,'#4d769864',1.65,`M${x-w+9} ${y+4}q${w} 3 ${w*2-19} 0`);
      for(let j=-1;j<=1;j++)rect(c,'#ccdde280',x+j*13-2,y+11,4,9);
    }
    line(c,'#547d9ab3',1.75,'M689 266V232');
    oval(c,'#6385a5cd',689,244,3,4);
    for(const [x,y,w] of [[131,363,163],[225,376,99],[320,422,180],[454,393,119],[541,420,143],[643,400,184],[776,432,158],[842,461,88],[1187,448,110],[1297,412,120],[1457,373,180]]){
      at(c,x,y,w/120,()=>{
        path(c,blue,'M-26 14Q5 20 47 -17L59 -19L60 -19L62 -19Q100 18 144 11L131 18H116V195H0V23L-14 21Z');
        path(c,blue,'M78 -16L78 0L86 8V-16Z');
        line(c,'#6287a57a',1.35,'M-12 20Q45 25 135 17M3 24V64M114 20L115 58');
        for(let j=0;j<5;j++){
          rect(c,'#c6d7e39a',7+j*23,36,8,14);
          rect(c,'#7b98ac8c',10+j*23,36,1,14);
        }
      });
    }
    // Mist above the quay. Its edge is broken by the pilings at water level.
    path(c,'#7c9caea0','M-1 498L262 492L600 496L782 489L920 503L1028 500L1139 492L1460 481L1602 487V526H0Z');
    rect(c,grad(c,405,551,'#c8e0ec00','#d5e9eede','#aecfda'),0,406,1600,200);
    rect(c,grad(c,521,900,'#c2dae4','#8fbacf','#3d6f8c','#214462'),0,521,1600,379);
    for(let i=0;i<260;i++){
      const u=rand();
      rect(c,i%3?'#d2eff52e':'#32658717',rand()*1600,522+u*u*325,rand()*90+10,.45+rand()*1.24);
    }
    for(let i=0;i<90;i++){
      const u=rand(); rect(c,'#fffff85a',966+rand()*95-u*40,526+u*223,6+rand()*77,rand()*1.6+.2);
    }
  });
  layer(.31,c=>{
    const ink=grad(c,80,566,'#57799482','#51799787','#6790a446','#8eafc000');
    path(c,ink,'M558 576L576 384L555 248L566 101L550 -10L561 -9L575 94L567 246L586 384L581 488L612 300L632 272L642 275L620 305L585 563ZM1241 599L1227 367L1231 188L1204 53L1209 -12L1216 -11L1213 55L1241 183L1239 326L1282 169L1292 161L1242 367L1254 571Z');
    twig(c,rand,ink,574,392,.59,103,4,5);twig(c,rand,ink,1237,358,-.54,116,5.4,4);
    twig(c,rand,ink,813,548,-.42,143,4.7,4);twig(c,rand,ink,1190,546,-.04,87,4,4);
    path(c,'#799fae60','M0 518L358 522L723 519L833 530L620 536L0 535Z M1600 512L1440 515L1240 530L1485 534L1600 528Z');
    for(let i=0;i<95;i++)tuft(c,rand,'#47668447',rand()<.5?rand()*811:1273+rand()*333,526+rand()*4,rand()*.5);
  });
  layer(.48,c=>{
    const ink=window.Cinnabar;
    const mirror=document.createElement('canvas');
    mirror.width=310;mirror.height=104;
    const reflected=mirror.getContext('2d');
    at(reflected,128,0,.83,()=>{reflected.scale(1,-.88);ink.draw(reflected)});
    // Keep the painted original on the same high-resolution plane forever.
    // Only the reflected light is delayed until the water is disturbed.
    const lacquer=ink.paper();
    live(913,425,339,149,(ctx,t,phase)=>{
      const k=ink.score(phase);
      const wet=ink.rise(phase,.57,.702);
      ctx.globalAlpha=wet;
      oval(ctx,'#183a577d',1074,554,129,4);
      ctx.globalAlpha=1;
      at(ctx,1073,552,.83,()=>{
        lacquer(ctx,k);
        ctx.globalAlpha=wet;
        line(ctx,'#f8e6cf',1.5,'M-87 4H9M44 6H101M-43 13H18');
      });
    },4);
    live(868,529,435,171,(ctx,t,phase)=>{
      const wet=ink.rise(phase,.619,.771);
      if(!wet)return;
      // Broken horizontal bands share a fixed contact line with the hull.
      for(let i=2;i<94;i+=2){
        const f=i/94, shift=(.17+f)*(Math.sin(t*1.35+i*.22)*6+Math.sin(i*3.37+t*.93)*6);
        ctx.globalAlpha=ink.rise(phase,.627+.038*f,.69+.07*f)*(1-f*f)*(.39+.121*Math.sin(t*1.04+i*8));
        ctx.drawImage(mirror,0,i,310,2,945+shift,552+i,310,2);
      }
      ctx.globalAlpha=1;
      ctx.save();ctx.beginPath();ctx.rect(855,525,470,182);ctx.clip();
      ripples(ctx,t,1071,555,154,.113,'#faffed',.09,wet);
      ripples(ctx,t,956,622,72,.118,'#cdebf7',.5,wet);ctx.restore();
      for(let i=0;i<16;i++){
        const a=t*.7+i*.9,dx=Math.cos(a)*6;
        ctx.globalAlpha=wet*(.39+.28*Math.cos(i*3.57+t*1.24));
        rect(ctx,'#ebf5fc',1012+(i*57)%115+dx,560+i*5.8,14+Math.sin(a)*9,1.3);
      }
    });
  });
  layer(.7,c=>{
    const stump=grad(c,150,790,'#274967','#284863','#355b7391','#5a859843');
    path(c,stump,'M-10 628L100 617 222 641 423 630 550 611 592 608 609 592 655 596 671 615 757 613 776 629 855 630 886 642 775 663 324 700 -10 700Z M1600 570L1423 575 1390 592 1287 586 1238 601 1294 606 1420 615 1610 626Z');
    path(c,stump,'M1332 595L1324 432 1352 285 1344 173 1356 77 1353 -10 1370 -10 1368 90 1357 162 1366 282 1361 324 1418 165 1433 106 1440 117 1428 172 1354 378 1344 481 1350 602Z');
    twig(c,rand,stump,1350,291,-.66,128,5.5,5);
    twig(c,rand,stump,1427,150,.57,93,4,5);
    for(let i=0;i<140;i++)tuft(c,rand,stump,i%2?rand()*730:1300+rand()*330,i%2?631+rand()*18:593+rand()*16,.2+rand()*.7);
    for(let i=0;i<11;i++)twig(c,rand,stump,580+rand()*201,633,rand()-.5,15+rand()*46,2.8,3);
  });
  layer(1,c=>{
    const ink=grad(c,0,850,'#142839','#163246','#19394e','#18394c');
    path(c,ink,'M-10 855L60 711 94 508 79 272 100 205 91 29 72 -15 99 -15 118 45 120 202 106 275 116 441 150 322 157 219 165 224 161 335 120 502 94 687 127 739Z M-4 490L30 343 12 170 -10 122Z M1610 -20L1565 -20 1555 146 1507 325 1501 462 1448 682 1473 711 1535 492 1541 341 1586 152Z');
    c.save();c.translate(77,0);
    path(c,ink,'M390 730L428 488 407 300 425 211 415 -12 427 -12 440 219 421 297 437 447 470 356 511 312 479 365 443 485 415 738Z');
    path(c,'#50778775','M413 708L432 501L415 293L427 238L429 270L422 306L440 472L453 425L425 567Z M429 204L418 43L429 126Z');
    line(c,'#081f36',2.4,'M395 739L420 564M422 552L426 493L420 428M423 386L405 294M422 231L427 183L421 91M434 478Q484 318 516 310');
    pencil(c,'#7f99ab8c',425,485,7,1.7,5,-4,22,2.4);
    pencil(c,'#081f34b5',417,355,9,.8,6,9,-18,1.8);
    twig(c,rand,ink,429,489,.5,158,7,5);c.restore();
    twig(c,rand,ink,95,299,-.43,107,6,4);
    twig(c,rand,ink,1527,353,.89,109,7,4);
    twig(c,rand,ink,1535,248,-.94,163,8,5);
    // The red strip is attached to the near tree, not the distant procession.
    line(c,'#80232a',1.7,'M1547 214Q1431 282 1319 203L1318 241M1319 203L1398 147');
    oval(c,'#962527',1318,244,5.5);
    live(1296,234,84,107,(p,t)=>{
      const wind=7*Math.sin(t*.97)+2.6*Math.cos(1.8*t);
      const end=1342+wind;
      path(p,'#71172b',`M1311 248L1326 245Q${1319+wind*.32} 280 ${end+9} 318L${end} 313L${end-4} 321Q${1311+wind*.4} 286 1311 248Z`);
      path(p,'#c52a20',`M1314 248L1323 247Q${1318+wind*.3} 283 ${end+4} 314L${end-1} 311L${end-4} 317Q${1316+wind*.4} 283 1314 248Z`);
      line(p,'#ee803d',1.45,`M1316 252Q1317 284 ${end-7} 305`);
    });
    pencil(c,'#81a5b994',1544,266,10,-1.9,6,16,-23,2.1);
    line(c,'#84b7c07d',1.9,'M1557 40L1554 122L1530 218M1507 349L1498 456L1460 622M86 707L115 467L110 431M100 212L107 96');
    path(c,ink,'M1527 225Q1455 189 1394 143L1333 133L1399 140Q1475 185 1531 210ZM1399 143L1389 119 1393 88 1393 121 1406 148Z');
    const bank=ridge(c,rand,ink,[[0,596],[155,589],[286,648],[446,676],[541,687],[658,754],[767,760],[934,831],[1180,820],[1401,724],[1521,672],[1601,675]],9);
    for(let i=0;i<bank.length;i+=2){
      const [x,y]=bank[i];tuft(c,rand,ink,x,y+4,.15+rand()*(x<590||x>1270?1.4:.64),.3);
      if(rand()<.14)twig(c,rand,ink,x,y+5,rand()-.4,30+rand()*40,2.5,3);
    }
    rect(c,grad(c,440,899,'#3c729400','#3c729409','#2454746c'),0,440,1600,460);
  });
};
// Tyrant's Court. The broken halves make a proscenium for the empty throne.
scenes.court=({layer,rand,live=()=>{}})=>{
  layer(0,c=>{
    rect(c,grad(c,0,900,'#953448','#e4754f','#ffc66b','#ffe9a4','#eb8146','#a44c35'),0,0,1600,900);
    light(c,1081,342,496,'#fff9ce','#ffdb72a3','#ff9f3800');
    oval(c,'#fff1b3',1081,312,168);
    for(let j=0;j<30;j++){
      const x=425+rand()*1135,y=87+rand()*381;
      path(c,'#ffefa72a',`M${x} ${y}l${rand()*263} -2 -41 5Z`);
    }
  });
  const tower=(c,col,x,y,w)=>{
    at(c,x,y,w/88,()=>{
      path(c,col,'M-44 520V23L-52 15L-36 12L-36 1Q-1 -39 -2 -99L0 -151L3 -98Q4 -39 36 1V12L50 15L41 23V520Z');
      for(const k of [-1,1])path(c,col,`M${37*k} 10l0 -52 ${7*k} 56Z`);
    });
  };
  layer(.12,c=>{
    ridge(c,rand,'#d5804979',[[0,292],[467,328],[763,373],[1083,463],[1267,364],[1482,307],[1600,301]],20);
    for(let j=0;j<86;j++){
      const x=rand()*1610;
      tower(c,'#d99058',x,450-95*rand()-Math.abs(1060-x)*.098,rand()*37+12);
    }
    rect(c,grad(c,202,507,'#ffd27a00','#ffdb946b','#ffdb93'),0,210,1600,510);
    for(let j=0;j<53;j++){
      const x=rand()*1620;
      if(Math.abs(x-1081)>73)tower(c,'#d0804a',x,456-71*rand()-Math.abs(1060-x)*.15,rand()*56+28);
    }
    rect(c,grad(c,319,563,'#ffd87800','#ffcf82ce','#fcb46c'),0,320,1600,430);
    light(c,1077,381,345,'#fff7c0ad','#fee3a000');
  });
  layer(.26,c=>{
    const russet=grad(c,120,575,'#8c3c39','#aa523b','#f1a45e');
    for(const [x,y,w] of [[496,223,139],[678,333,84],[760,349,65],[1320,351,103],[1428,291,149],[1543,201,100]])tower(c,russet,x,y,w);
    // Side galleries are built on continuous parapets. The columns sink
    // into the masonry behind the stairs, including at the camera limits.
    path(c,russet,'M0 578H949V441L693 487 641 452 590 401 0 391Z M1238 610L1238 426 1602 533V650Z');
    path(c,'#ffdc88','M570 506L958 436V442L591 513ZM1232 423L1584 524L1550 519L1232 429Z');
    const hall=(x,y,w,base,dir)=>{
      at(c,x,y,1,()=>{
        c.scale(dir*w/100,w/100);
        const b=(base-y)*100/w;
        path(c,russet,`M-13 ${b+29}L-12 -580H114V${b}H92L90 77C87 32 68 22 50 2C30 22 13 42 11 77L9 ${b+29}Z`);
        path(c,'#84353883',`M-13 -380H-1V${b+30}H-10L-11 100L-20 83H-13ZM-7 22Q49 5 50 -15Q66 10 97 18L72 -7L51 -26Z`);
        path(c,'#ffd77cb5',`M9 ${b+32}L6 79Q8 31 50 2Q15 35 12 78ZM0 ${b+1}L-4 102L-1 104Z`);
        line(c,'#7c2c3178',1.7,'M13 66Q16 39 50 8Q83 35 87 65M-15 80L14 78M-13 87H10M-13 91H6');
        path(c,russet,`M-18 ${b+24}h34v-15h-3v-8h-28v8h-3Z`);
        line(c,'#ffe08d',2.6,`M-15 ${b+3}l28 -2M-15 ${b+10}h33`);
      });
    };
    hall(641,78,114,475,1);hall(755,139,87,456,1);hall(842,197,67,447,1);
    hall(1446,74,108,487,-1);hall(1338,156,86,458,-1);
    // End capitals taper off against the skyline.
    for(const [x,y,k] of [[909,197,1],[1252,156,-1]]){
      at(c,x,y,1,()=>{
        c.scale(k,1);
        path(c,russet,'M-8 -530L-5 -167L3 -117L4 -23L18 -11L18 -3L11 1L11 52L16 53L14 62L9 69L9 237L15 245V259H-4Z');
        line(c,'#ffcd68',3,'M4 -66L4 -23L18 -11L17 -3L10 1L10 52L15 54L8 70L9 235L15 240');
      });
    }
    path(c,'#ffea9a42','M1101 -50L238 612L536 619L1248 -50ZM1295 -50L613 587H702Z');
    path(c,'#ffe7a73c','M1036 -55L358 433L998 5Z');
    rect(c,grad(c,315,559,'#ffc27e00','#ffbb73b5'),0,320,1600,310);
  });
  layer(.43,c=>{
    const marble=grad(c,430,898,'#e1924f','#853329','#321928');
    path(c,marble,'M-1 760L924 441H1227L1601 701V920H-1Z');
    path(c,'#ac1724','M1048 441L1119 441L1264 945 471 945Z');
    for(let i=0;i<34;i++){
      const d=4.3*i+.29*i*i;
      const x=Math.max(0,924-2.91*d),r=Math.min(1600,1227+1.43*d);
      rect(c,'#5120284c',x,441+d,r-x,1.75+i*.28);
      rect(c,'#ffbf6c94',x,441+d,r-x,.72+i*.035);
    }
    // The carpet turns over each nosing. Long seams converge at the dais.
    path(c,'#ec842e','M1051 441L1054 441L520 909H511Z M1116 441L1118 442L1249 908H1241Z');
    path(c,'#ffbd5c','M1055 441H1057L531 910H526Z M1112 441H1114L1234 914H1229Z');
    for(let i=0;i<34;i++){
      const d=4.3*i+.29*i*i, w=1+i*.085,y=441+d;
      const x=1051-d*1.15,W=1119+d*.286;
      path(c,'#510d257c',`M${x} ${y} L${W} ${y-.25} l1 ${w*1.75} L${x-w} ${y+w}Z`);
      line(c,'#ffce759e',.67+i*.027,`M${x-18} ${y-.66}h${w*10}M${W-8} ${y-.54}l27 -.26`);
      if(i%3===0)pencil(c,'#60242ba3',x-45,y+2,5,6,.25,10,-w*2.8,1.3);
    }
    path(c,'#371928a8','M988 441L1123 436L1171 443 1145 452H987L958 446Z');
    path(c,'#732332','M972 441L1001 429H1161L1191 441V450H972Z');
    path(c,'#ffab44','M970 440H1193V443L972 445Z');
    line(c,'#451225',2.8,'M972 450H1190M1002 447L1105 446M1158 446H1185');
    // The throne silhouette is a sequence of lancets against the light.
    at(c,1082,439,1,()=>{
      path(c,'#56202b','M-74 0V-11H-59L-60 -59H-49L-47 -102L-42 -163L-37 -126Q-17 -107 -4 -178L0 -213L4 -178Q21 -105 38 -126L43 -163L46 -101 48 -59H60V-12H74V0Z');
      path(c,'#cf7228','M-46 -119L-43 -163 -37 -121Q-17 -108 0 -195Q19 -111 36 -121L43 -163L44 -64H-45Z');
      path(c,'#79152a','M-36 -33V-95L0 -153 36 -95V-33Z');
      path(c,'#ac1b25','M-28 -40L-29 -89 0 -131 30 -89V-40Z');
      path(c,'#eb942a','M-45 -38H46L49 -27H-47ZM-62 -64H-40V-54H-60ZM40 -64H62L59 -55H40Z M0 -96L5 -81 0 -70 -5 -81Z');
      path(c,'#721120','M-30 -28H30L36 2H-34Z');
      for(const k of [-1,1]){
        oval(c,'#642329',k*52,-68,6);oval(c,'#f7b449',k*52-2,-70,3.4);
        rect(c,'#f3ab47',k*43,-122,2.3,57);
        c.save();c.scale(k,1);
        path(c,'#e88d36','M42 -56H56L54 -15L46 -11Z M37 -89L35 -42L30 -52Z');
        path(c,'#340e22','M48 -54H53L51 -21Z M16 -32L28 -34L27 -54Z');
        line(c,'#ffcf60',1.8,'M41 -158L47 -103L47 -78M4 -187Q18 -116 39 -120M39 -92L19 -125M44 -43L43 -52L57 -54M30 -27H53M41 -11H66M35 -16H55');
        pencil(c,'#51122e',23,-100,3,3,5,8,-7,1.4);
        c.restore();
      }
    });
    live(840,118,526,327,(p,t)=>{
      // A soft glint travels through the openings, never through a stone pier.
      const x=1047+8*Math.sin(t*.52);
      p.save();p.globalAlpha=.38+.29*Math.sin(t*.86);
      path(p,'#ffeb9a23',`M${x+206} 163L${x+217} 162L885 418L949 389Z`);
      const a=1082,b=357;
      p.translate(a,b);p.scale(.9+.17*Math.sin(t*1.35),1);
      path(p,'#fff4aa','M-19 0L-2 -1L0 -11L2 -1L18 0L2 1L0 11L-2 1Z');
      p.restore();
    });
  });
  layer(.58,c=>{
    const stone=grad(c,0,679,'#33152a','#5e1c24','#7a3032','#381830');
    path(c,stone,'M0 -10H975C817 66 681 144 659 296L631 459L545 556L0 709Z M1510 487L1491 230Q1480 93 1317 -5H1631V600Z');
    path(c,'#c85e2f','M544 553L628 457L654 286C674 165 753 79 912 17Q676 148 665 290L646 463Z');
    path(c,'#ffcf5a','M621 464L656 312L642 454Z');
    path(c,'#9c1027','M0 0H801Q529 56 486 315L462 292L409 352Q430 260 421 194Q339 376 35 438H0Z');
    path(c,'#ce1b26','M87 234Q486 120 599 -12H746Q584 57 535 128L542 94Q477 143 474 198L486 99Q334 235 87 234Z');
    path(c,'#530d1e','M-10 -10H597Q311 207 -7 238Z M-10 298Q152 316 394 213Q228 422 0 443Z');
    path(c,'#e5372d','M37 254L303 197L293 207L182 237L246 214ZM412 225Q459 143 503 134Q473 157 455 182L468 155Z');
    line(c,'#f0883793',2.5,'M404 211Q439 130 564 38M453 267Q514 91 630 51M616 411L634 353M792 88L840 57');
    pencil(c,'#2a0c1fa6',439,318,9,4,1,20,-59,1.95);
    pencil(c,'#ff964688',636,346,10,-1,5,14,-28,1.9);
    live(1262,0,278,333,(p,t)=>{
      const h=6*Math.sin(t*.85)+2.3*Math.sin(t*1.51);
      const fold=1391+h;
      path(p,'#511325',`M1309 -6H1391Q${1538+h} 74 ${fold+23} 304Q${fold+48} 210 ${fold+11} 169L${fold-4} 208Q${fold-41} 156 1361 105Z`);
      path(p,'#ac192a',`M1344 -4H1420Q${1507+h} 55 ${fold+38} 248Q${fold+57} 151 ${fold+5} 117Q${fold+39} 182 1367 98Z`);
      line(p,'#f0b457',2.2,`M1358 -2Q1340 109 ${fold-1} 193Q${fold+15} 83 ${fold+17} 95M1432 36Q${fold+88} 121 ${fold+32} 274`);
      path(p,'#ec9734',`M${1375+h*.6} 81L${fold-5} 126L${fold} 90L${fold-6} 103Z`);
    });
  });
  layer(.8,c=>{
    const dark=grad(c,200,930,'#311321','#251825','#180f20');
    path(c,dark,'M-20 210L327 287 451 379 482 350 525 408 593 410 606 445 784 546 751 559 774 590 719 630 724 658 625 763 591 762 536 915 -20 915Z');
    path(c,'#b7632b','M100 266L463 367 497 410 594 418 608 459 751 536 646 481 583 429 512 425 477 409 452 373Z');
    path(c,'#e29c46','M523 455L618 564 586 412 597 410 701 557 763 539 749 561 770 589 744 613 579 631ZM582 648L736 626 719 640 719 663 597 674Z');
    path(c,dark,'M733 566L774 537 762 561 775 590 724 639 736 622 769 585 743 578Z');
    line(c,'#dc8627',1.7,'M721 638L725 657 624 762 588 762 547 866');
    path(c,'#f5bd67','M524 457L580 601L579 625ZM530 464L622 569L617 571L544 492ZM589 421L611 484L599 465Z M589 615L735 605L690 613Z');
    line(c,'#ffcc73',2.1,'M522 455L615 566M595 420L640 479M603 649L724 636M717 662L654 725M487 412L555 422');
    line(c,'#411e23',2.6,'M548 510L576 613M603 667L647 665M635 570L624 535');
    pencil(c,'#6a3433b5',578,628,12,5.1,-.55,10,-24,2.8);
    pencil(c,'#ee9f468c',651,694,9,6,-4,12,-30,1.5);
    oval(c,'#ffcb73',526,459,12);oval(c,'#dea044',588,420,9);
  });
  layer(1,c=>{
    // The second half of the card is close enough to cut through the stair.
    path(c,'#1b1020','M1601 139L1561 153 1490 255 1440 351 1451 378 1389 410 1402 421 1307 468 1322 480 1194 605 1207 627 866 914H1620Z');
    path(c,'#e6a141','M1601 143L1561 155 1492 255 1440 351 1455 379 1390 409 1402 421 1307 468 1320 480 1194 605 1208 627 894 897 1197 621 1187 602 1314 476 1300 467 1394 418 1378 408 1442 376 1430 352 1559 145Z');
    path(c,'#bc6b2c','M1310 470L1401 423 1443 449 1475 342 1504 401 1594 307 1550 484 1234 552 1323 482Z M1217 578L1547 511 1539 540 1201 601Z');
    path(c,'#ef9f4c','M1260 540L1425 451L1483 422L1594 307L1551 475L1499 482L1531 421L1466 483L1391 498Z');
    line(c,'#ffcd74',2,'M1281 534L1429 501M1221 581L1407 541M1490 254L1442 353L1457 380M1401 457L1444 448L1477 344M1509 398L1588 319');
    pencil(c,'#4f2033c9',1288,539,19,6,-1.4,33,-33,2.3);
    pencil(c,'#74352bab',1466,511,10,6,-1,-20,21,2.3);
    oval(c,'#dda249',1475,343,12);oval(c,'#dda249',1593,308,14);
    line(c,'#8b4c2d',3,'M1560 237L1528 184M1579 601L1513 865H991M1579 570L1500 846H979');
    for(const [x,y,a] of [[1392,327,.7],[653,402,-.6],[770,622,.32],[1299,418,-.2],[1146,667,-.36]]){
      at(c,x,y,1,()=>{c.rotate(a);path(c,'#ffc252','M-8 4L-1 -9 12 -5 0 1Z')});
    }
  });
};
// White cloud banks have an unpainted centre. Only their contours need broken edges.
function cumulus(c,rand,bank,tint='#ffffff'){
  for(const [x,y,r] of bank){
    oval(c,tint,x,y,r,r*.91);
    for(let i=0;i<36;i++){
      const a=rand()*Math.PI*2;
      const dx=Math.cos(a)*r,dy=Math.sin(a)*r*.91;
      const rr=.008+rand()**3*.132;
      oval(c,tint,x+dx*.985,y+dy*.98,r*rr+1.2);
      if(rand()<.58) oval(c,tint,x+dx*1.12,y+dy*1.13,rand()*2.6);
    }
  }
}
scenes.magnets=({layer,rand,live=()=>{}})=>{
  layer(0,c=>{
    rect(c,grad(c,0,610,'#16baf4','#6bd7ff','#baebfa','#fff9dd'),0,0,1600,900);
    light(c,25,206,1111,'#fffdf6','#f2f3fbbe','#eedde900');
    light(c,762,642,757,'#ffffffcb','#fff6e600');
    // High warm light, concentrated along the left shoulder of the valley.
    path(c,'#ffffff82','M924 168Q1126 95 1349 53Q1114 105 924 168ZM1221 137L1444 75Q1440 82 1221 137Z');
  });
  layer(.09,c=>{
    cumulus(c,rand,[[-15,162,237],[140,302,170],[291,230,72],[321,326,86],[390,274,50],[473,363,96],[531,392,98],[351,493,179],[161,509,198],[639,501,91],[705,492,56],[799,529,56]]);
    cumulus(c,rand,[[962,484,26],[917,501,37],[1024,487,39],[1251,468,79],[1375,453,71],[1525,354,83],[1570,413,125],[1538,438,126],[1620,247,94],[1430,443,45]]);
    path(c,'#fff','M-20 265L360 359 582 437 769 503 843 498 993 470 1198 451 1358 432 1450 428 1577 345 1610 370V578H-20Z');
    cumulus(c,rand,[[675,434,39],[614,416,45],[718,457,23],[839,498,25],[1193,451,47],[1128,464,27],[1362,401,28],[1338,422,33]]);
    // These high wisps float behind the peak. The large banks stay put.
    const drift=(x,y,w,h,phase)=>{
      live(x,y,w,h,(p,t)=>{
        p.translate(w*.5+x+32*Math.sin(t*.102+phase),y+h*.5+2*Math.cos(.32*t+phase));
        p.scale((w-100)/252,h/68);
        path(p,'#ffffffde','M-122 7Q-119 1 -90 3L-79 2Q-77 -7 -65 -4Q-60 -15 -45 -11Q-42 -21 -35 -19Q-15 -30 -3 -18Q6 -23 10 -14Q22 -12 23 -6Q41 -8 48 2Q84 1 95 8L119 10L-120 11Z');
        path(p,'#dff5fcbd','M-73 9Q-39 3 -35 -3Q-16 0 -12 -9Q-7 -4 1 2L25 7L67 10Z');
        line(p,'#fffeef',2,'M-122 16L-46 14M27 17L88 17M99 12L125 12');
        oval(p,'#fff',-82,-6,2.6);oval(p,'#fff',34,-9,3);
      });
    };
    drift(1077,326,333,70,.85);
    drift(251,226,217,39,3.2);
    for(let i=0;i<21;i++){
      const x=rand()*440,y=rand()*87;
      oval(c,'#ffffff92',x+296,y+241,rand()*2.5+.52);
    }
  });
  layer(.15,c=>{
    const mauve=c.createLinearGradient(95,280,1150,530);
    mauve.addColorStop(0,'#efdfcf');mauve.addColorStop(.5,'#c4bed3');mauve.addColorStop(1,'#889fc4');
    ridge(c,rand,mauve,[[0,501],[222,456],[398,462],[463,424],[490,414],[577,348],[596,365],[604,361],[740,434],[819,443],[845,470],[866,462],[943,508],[1123,480],[1193,443],[1237,422],[1321,487],[1511,426],[1600,463]],6,4);
    path(c,'#fffbf0c9','M432 437L577 348 588 360 556 374 536 385 497 416 489 415Z M577 350L619 384 644 424 615 388Z');
    path(c,'#9077a742','M589 366L622 397L618 387L678 424L640 410L703 454L615 420L620 431L588 405Z');
    line(c,'#fff1c697',1.9,'M475 421L531 389L545 382M551 376L570 356');
    pencil(c,'#805d8d55',595,402,9,4.2,3.4,14,-11);
    rect(c,grad(c,374,557,'#fffae700','#dcebf388','#f0f9fc'),0,374,1600,185);
    for(const [x,y,s] of [[389,482,130],[682,472,69],[754,484,96],[1276,489,48]]){
      oval(c,'#fff9ec8e',x,y,s,3);oval(c,'#fffdefd9',x+15,y+4,s*.6,1.7);
    }
  });
  layer(.24,c=>{
    const hills=[
      [[0,438],[163,508],[273,477],[348,493],[507,453],[624,485],[713,478],[820,528],[1022,485],[1090,464],[1141,479],[1184,454],[1275,475],[1330,449],[1456,469],[1546,427],[1600,449]],
      [[0,515],[142,483],[190,494],[298,482],[417,524],[517,495],[675,519],[784,506],[893,528],[977,495],[1076,539],[1207,491],[1258,495],[1414,446],[1562,482],[1600,461]],
      [[0,482],[88,467],[179,485],[265,533],[416,546],[549,515],[684,550],[754,545],[865,562],[1038,528],[1238,541],[1459,480],[1600,489]],
      [[0,538],[152,499],[282,532],[460,546],[679,562],[714,577],[757,581],[895,561],[994,575],[1267,525],[1366,536],[1550,484],[1600,500]]
    ];
    hills.forEach((hill,i)=>{
      const g=c.createLinearGradient(200,360,1311,485);
      const palette=[['#f1d9a3','#b3bcca','#496a9e'],['#eed484','#8ea5a5','#3b6184'],['#9bb456','#819880','#244b70'],['#819b41','#627e6e','#214467']][i];
      g.addColorStop(0,palette[0]);g.addColorStop(.54,palette[1]);g.addColorStop(1,palette[2]);
      const edge=ridge(c,rand,g,hill,8,4);
      if(i>1)for(const [x,y] of edge){
        const h=rand()*(i*3.5)+1;
        oval(c,g,x,y-h*.17,rand()*4+1,h);
        for(let k=0;k<8;k++)oval(c,rand()<.5?'#ffffff0c':'#14384f0c',x+rand()*8,y+rand()*28,rand()*5,rand()*10);
      }
      rect(c,grad(c,484,628,'#f7f4ee00','#eef8e63e','#acd9de98'),0,484,1600,209);
    });
    light(c,40,542,794,'#ffff7db5','#ffe5976f','#ffe7a000');
  });
  layer(.39,c=>{
    rect(c,grad(c,595,890,'#e4f4bd','#90d8d7','#478ca6'),0,595,1600,306);
    for(let i=0;i<165;i++){
      const x=rand()*1600;
      rect(c,i%3?'#fffbe276':'#b8faef6e',x,596+rand()*96,rand()*86,.4+rand());
    }
    const grove=c.createLinearGradient(104,0,1557,0);
    grove.addColorStop(0,'#b4bd37');grove.addColorStop(.45,'#64813e');grove.addColorStop(1,'#183f38');
    // The treeline meets one continuous shadow at meadow level.
    path(c,'#4776408f','M0 597L344 595L621 599L902 596L1054 597L1257 594L1600 596V604H0Z');
    for(let i=0;i<445;i++){
      const x=rand()*1600,h=(14+Math.sin(x/80)*8+rand()*14+Math.abs(x-794)*.03);
      const y=597+rand()*9;
      rect(c,grove,x,y-h,2.2,h+5);
      for(let j=0;j<5;j++) oval(c,grove,x+(rand()-.5)*16,y-.41*h-rand()*.39*h,h*.11+1,h*(.15+.17*rand()));
    }
    rect(c,grad(c,600,730,'#aed350','#89bb42','#6a9533'),0,602,1600,150);
    path(c,'#cdec66','M1600 607L226 628L418 619Z');
    path(c,'#c7da6a','M688 610C1200 596 1160 618 897 636Q660 654 1084 661Q1313 668 1102 784L603 786C617 695 1123 697 1086 682C971 671 709 682 705 654C699 634 1117 628 1039 613Q1021 607 688 610Z');
    path(c,'#ccf6f1','M816 610C1164 598 1153 618 904 637C692 653 957 660 1071 662C1280 669 1200 727 1080 796L625 804C624 696 1093 696 1070 680C1058 670 791 674 757 655C722 628 1137 623 1030 612Q984 608 816 610Z');
    rect(c,grad(c,650,806,'#7dcaa900','#75bdb5','#5987a5'),0,646,1600,254);
    // A few slashes along the water's bends and one small current.
    path(c,'#83d8d782','M928 682L1047 676Q1122 673 1129 680C1095 685 1054 685 1025 686L1062 682Z M839 671L931 675L825 677Z');
    line(c,'#fffee0',1.65,'M802 651Q807 647 848 644M928 663Q1036 666 1088 666M1003 623L971 628M733 706L793 703');
    live(731,606,454,145,(p,t)=>{
      for(let j=0;j<21;j++){
        const k=t*(.42+j%5*.16)+j*2.16;
        const x=875+j*33%170+Math.sin(k)*9;
        const y=j<6?666+j*1.6:693+j*1.84+Math.cos(k)*1.3;
        p.globalAlpha=(.45+.4*Math.cos(k))*Math.min(1,1.5-j*.04);
        path(p,'#fcffda',`M${x} ${y}l${26+Math.sin(k)*18} -1l-15 2Z`);
      }
      p.globalAlpha=1;
      ripples(p,t,1038,717,60,.14,'#ddeee3',.28);
    });
    light(c,111,613,508,'#fffb66ba','#ffe98300');
  });
  layer(.61,c=>{
    // Two grassy banks. The trail of tiny flowers stops at the gap.
    const turf=grad(c,575,811,'#cbe647','#8cbd36','#1f7739','#18505d');
    const blue=grad(c,657,903,'#284761','#426078','#61a6aa');
    path(c,blue,'M-30 669L756 707 843 726 847 750 825 753 819 831 776 844 749 910H-40Z M1108 742L1118 760 1100 769 1144 865 1129 875 1139 913H1620V638Z');
    path(c,turf,'M0 559Q518 713 754 703L842 717 849 735 825 733 823 750 803 738 704 770 697 793 666 779 347 813 0 836Z M1101 729L1211 717 1600 585V758L1227 756 1211 773 1198 751 1128 751 1112 768Z');
    path(c,'#e8eb55','M476 686L739 702 800 709 779 712 557 701Z M1101 729L1248 705 1422 657 1202 725 1110 734Z');
    path(c,'#183649ad','M655 785L822 737L804 748L824 742L801 762L781 772L812 775L770 787L761 852L702 907L661 844Z M1104 769L1141 760L1212 756L1212 779L1133 784L1196 786L1145 822Z');
    line(c,'#1d3448',2.4,'M825 769L819 822L816 829M823 750L832 740M1112 765L1133 819L1120 787M1118 757L1170 754M689 765L723 758L740 749L759 749M725 844L784 812');
    line(c,'#77b6b8a8',2.1,'M1134 811L1147 857L1150 840M808 822L813 790M805 764L819 759L810 800');
    pencil(c,'#182f48cf',723,782,13,6,-1.8,22,-26,2.5);
    pencil(c,'#122f45ab',1156,787,9,6,-2.5,15,-20,2.8);
    pencil(c,'#8fb85f9e',661,700,13,5,1.4,16,-7,2.1);
    pencil(c,'#fdf68e',1145,723,8,6,-1,18,-10);
    for(let j=0;j<195;j++){
      const right=j%3===0,x=right?1111+rand()*461:rand()*828;
      const y=(right?730-Math.max(0,x-1180)*.303:713-Math.max(0,720-x)*.16)+rand()*14;
      oval(c,['#fff9bd','#fd9f36','#fcfff5','#fc7992','#b6eb40'][j%5],x,y,rand()*3+.5,1.5+rand()*1.5,-rand());
    }
    for(const [x,y,dir,color] of [[803,720,1,'#ed492e'],[1140,734,-1,'#1e5ac0']]){
      // Both pennants face their partner. The stitched edges stay fixed to
      // the pole even as the loose tips dip in the breeze.
      oval(c,'#173b4290',x+3,y,10,2.4);
      path(c,'#23483c7f',`M${x-2} ${y}l5 -1l38 4l-11 2l-4 4l-24 -5Z`);
      live(x-75,y-80,150,94,(p,t)=>{
        at(p,x,y,1.05,()=>{
          p.scale(dir,1);p.rotate(.045);
          line(p,'#192b45',3.3,'M0 2L.3 -61');
          line(p,'#f5d584',1.3,'M-.65 -56L-.8 -20');
          const b=3*Math.sin(1.7*t+dir)+1.4*Math.sin(.67*t),tip=b*1.51-47;
          const outline=`M0 -56Q14 ${-60-b*.4} 31 ${-53+b}Q43 ${-48+b} 56 ${tip}Q45 ${-43+b} 32 ${-41+b*.7}Q18 -36 0 -34Z`;
          path(p,color,outline);line(p,'#1e2946',1.9,outline);
          path(p,'#23204450',`M1 -38Q13 -42 33 ${-44+b*.7}Q16 -35 1 -34Z`);
          path(p,'#fff9d3','M8 -50L18 -45 9 -40Z');
          line(p,'#fff0b8b5',1.3,`M3 -55Q14 -57 28 ${-53+b}M2 -54L3 -42`);
          pencil(p,'#25173998',3,-39,4,2.9,-.34,2,-5,.9);
          oval(p,'#2d3446',0,-61,4.3);oval(p,'#ffe898',-.7,-62,2.8);
        });
      });
    }
  });
  layer(1,c=>{
    const ink=grad(c,462,900,'#46802a','#204e42','#112f4b');
    const edge=ridge(c,rand,ink,[[0,418],[89,456],[266,546],[484,619],[602,705],[747,820],[860,903],[1096,924],[1257,811],[1441,753],[1600,523]],12);
    for(const [x,y] of edge){
      const s=.42+rand()*.64;
      tuft(c,rand,ink,x,y+6,s,.68);
      if(rand()<.4)tuft(c,rand,'#9ac443ce',x,y+3,s*.73,.93);
      if(rand()<.21){
        const h=rand()*45+16;
        line(c,'#90b940',1.4,`M${x} ${y}q2 -15 23 -${h}`);
        oval(c,rand()<.42?'#f2a752':'#fffbd9',x+23,y-h,4.3,2,-.55);
      }
    }
    pencil(c,'#79a86886',216,550,10,4.1,2,31,-15,2.6);
    pencil(c,'#c3cf7280',499,668,8,6,4.2,14,-29,2.6);
    pencil(c,'#102f44bc',1328,836,9,5,-3.4,26,-29,2.3);
    line(c,'#7fb271b5',1.8,'M86 499Q224 580 340 602M368 612L402 619M1306 825L1398 808');
    // Foreground flowers: stems emerge from dark grass, with sunlit tips.
    for(const [x,y,s,angle] of [[248,564,.66,-.4],[263,571,.89,.36],[309,590,.51,.44],[575,710,.89,.44],[1422,803,.75,.32],[1448,782,1.14,.27],[1491,756,.96,-.38],[1510,730,.62,.34]]){
      at(c,x,y,s,()=>{
        c.rotate(angle);line(c,'#123748',3.6,'M0 0Q-6 -26 7 -64');
        line(c,'#c5de76',1.4,'M-1 -5Q-6 -32 6 -68');
        path(c,'#548836','M-1 -22Q-17 -24 -20 -42Q-8 -42 -1 -22ZM1 -27Q4 -45 22 -48Q17 -31 1 -27Z');
        for(let j=0;j<5;j++)at(c,7,-64,1,()=>{
          c.rotate(j*1.257+.35);oval(c,'#1f4256',1,8,5,9);
          oval(c,j%2?'#ffe899':'#fffce2',0,7,4.5,8);
        });
        oval(c,'#f08f36',7,-64,4.6);oval(c,'#ffee88',6,-66,2);
      });
    }
  });
};

})();


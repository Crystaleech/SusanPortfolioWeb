// Sushi Go Go Go — a late seating at the window. 1600 × 900.
(() => {
  'use strict';
  const scenes=window.PocketScenes ||= {};
  const ink='#351d3a', light='#fff6b3';
  const circle=2*Math.PI;
  const brush=(...a)=>window.AtelierAir.brush(...a);
  function fill(c,col,d,stroke,width=2.8){
    const p=new Path2D(d);c.fillStyle=col;c.fill(p);
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  }
  function pen(c,col,width,d){
    c.strokeStyle=col;c.lineWidth=width;c.stroke(new Path2D(d));
  }
  function oval(c,x,y,rx,ry,col,r=0){
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,r,0,circle);c.fill();
  }
  function rect(c,col,x,y,w,h){
    c.fillStyle=col;c.fillRect(x,y,w,h);
  }
  function at(c,x,y,s=1,r=0){
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
  }
  function tint(g,cols){
    cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g;
  }
  const grad=(c,x,y,u,v,...cols)=>tint(c.createLinearGradient(x,y,u,v),cols);
  const wash=(c,y,v,...cols)=>grad(c,0,y,0,v,...cols);
  function glow(c,x,y,r,...colors){
    rect(c,tint(c.createRadialGradient(x,y,0,x,y,r),colors),x-r,y-r,r*2,r*2);
  }
  function hatch(c,x,y,count,step,h,col,tilt=0){
    at(c,x,y,1,tilt);c.fillStyle=col;c.beginPath();
    for(let j=0;j<count;j++){
      const u=j*step+Math.sin(j*1.7),v=Math.cos(j*4)*1.8;
      const len=h*(.8+.25*Math.sin(j*15)),w=step*(.32+.11*Math.sin(j*2.4));
      c.moveTo(u,v);c.lineTo(u-len*.55,v+len);c.lineTo(u-len*.31+w,v+len*.62);
    }
    c.fill();c.restore();
  }
  function hills(c,rand,col,points,bottom=462){
    c.fillStyle=col;c.beginPath();c.moveTo(points[0],bottom);
    function edge(x,y,u,v,n){
      if(u-x<4){c.lineTo(x,y);return}
      const X=(x+u)*.5,Y=(y+v)*.5+(rand()-.5)*n;
      edge(x,y,X,Y,n*.62);edge(X,Y,u,v,n*.62);
    }
    for(let i=0;i<points.length-2;i+=2)edge(...points.slice(i,i+4),17);
    c.lineTo(points.at(-2),points.at(-1));c.lineTo(points.at(-2),bottom);c.fill();
  }

  function harbor({layer,rand,live}){
    layer(0,c=>{
      rect(c,wash(c,0,438,'#675d9c','#cd7695','#fc9b80','#ffd48e','#ffeeae'),0,0,1600,900);
      glow(c,920,300,552,'#fffab4','#ffba65a4','#ffc46d00');
      // Flat rose cloudbanks catch just one luminous edge.
      for(const [x,y,w,h,a] of [[151,135,540,23,.065],[216,168,470,13,.046],[486,188,264,8,.033],[1129,153,374,19,-.081],[1060,170,478,10,-.053],[1171,245,420,17,-.09]]){
        brush(c,'#b74d7944',x,y,w,h,a);
        brush(c,'#ffd19e8f',x+15,y+h*.25,.89*w,h*.6,a-.002);
        brush(c,'#fff6bb80',x+.16*w,y+h*.47,w*.47,h*.19,a);
      }
      glow(c,923,285,213,'#fffdcf','#ffef9764','#ffe89a00');
      oval(c,923,280,82,82,wash(c,205,345,'#fffef7','#ffffc9','#fff4ad'));
      live(538,185,721,101,(p,t)=>{
        p.translate(Math.sin(.14*t)*32,Math.cos(t*.28)*1.7);
        fill(p,'#fff4c9a0','M574 249L756 250 734 247 910 258 813 257 839 261 641 254Z M1021 239L1084 231 1063 230 1220 217 1132 231 1147 232Z');
        fill(p,'#ffb77f77','M695 269L824 262 789 266 850 272 761 268Z');
      });
      for(const [x,y,s,r] of [[677,234,.8,.04],[744,203,.94,-.18],[798,194,.57,.11],[732,231,.36,.08]]){
        at(c,x,y,s,r);
        fill(c,'#854556','M-18 -7Q-7 -6 0 0Q9 -9 21 -8Q6 -5 0 5Q-6 -3 -18 -7Z');c.restore();
      }
    });
    layer(.095,c=>{
      hills(c,rand,wash(c,223,365,'#c387a4','#f1988e','#ffd5a1'),[0,201,175,266,314,224,483,270,557,260,652,309,738,305,867,352,997,368,1104,305,1242,281,1282,288,1519,207,1600,213]);
      fill(c,'#ffcf8b6c','M210 268L626 314 519 308 799 331 391 309Z M1062 331L1389 288 1346 307Z');
      hills(c,rand,grad(c,387,301,1419,282,'#8e6391','#e38d92','#ffc695','#d47e85','#9e6492'),[0,256,198,225,288,288,399,275,502,299,605,320,687,319,814,351,926,375,1040,343,1153,334,1334,286,1485,280,1600,194]);
      rect(c,wash(c,241,367,'#fadacc00','#ffdcbe1c','#ffe9bb76'),0,241,1600,138);
      brush(c,'#ffdb995f',500,292,136,9,.19);
      brush(c,'#ffbba8a8',1052,329,219,13,-.172);
      brush(c,'#ffc69296',1090,321,106,4,-.203);
      glow(c,916,335,231,'#ffed9880','#ffdb9900');
    });
    layer(.18,c=>{
      const sea=347;
      rect(c,wash(c,sea,496,'#ffd79a','#f49a7a','#c36981','#633f69'),0,sea,1600,554);
      c.save();c.beginPath();c.rect(0,sea,1600,300);c.clip();
      glow(c,923,345,238,'#fff4a9','#ffca6866','#ffbd5400');
      c.restore();
      for(let i=0;i<135;i++){
        const u=rand(),x=rand()*1600,y=sea+rand()*152;
        const w=14+43*rand(),h=.73+1.4*u;
        fill(c,i%3?'#ffda9349':'#9c456233',`M${x} ${y}l${w} ${-h}l${.6*w} ${.7*h}l${-w*1.2} ${.95*h}Z`);
      }
      for(let i=0;i<91;i++){
        const u=rand(),x=921+(rand()-rand())*(76+125*u),y=349+u*134;
        oval(c,x,y,4+rand()*23,.51+rand(),i%3?'#ffed9287':'#ffb65d');
      }
      live(696,345,434,140,(p,t)=>{
        for(let k=0;k<56;k++){
          const u=k/56, a=t*1.04+k*3.12, w=Math.sin(k*2.32+t*1.8);
          const x=920+Math.sin(14.21*k)*(54+u*81)+w*4.8,y=352+119*u+Math.cos(a)*1.2;
          at(p,x,y);
          p.scale(15+9*Math.cos(a+k)+9*u,1.21+u);
          p.globalAlpha=.61+.29*Math.cos(a);
          fill(p,k%4?'#fff9b6':'#ffb555','M-1 0L-.61 -.4 -.46 -1 .96 0 .25 .19 .58 .9 -.6 .3Z');p.restore();
        }
      });
      hills(c,rand,grad(c,375,286,783,352,'#77517a','#af6988','#ed9088'),[0,178,232,261,329,295,443,279,535,323,658,347,711,368,792,379],381);
      hills(c,rand,wash(c,260,389,'#7e5383','#ab5883','#d97882'),[1023,359,1100,344,1150,322,1251,300,1317,311,1363,271,1600,181],360);
      fill(c,'#ae577340','M203 376L793 380 712 387 772 389 598 397 265 409Z M1022 360L1391 357 1548 413 1145 386 1217 381Z');
      // Beacon directly on the headland plus a low fishing skiff.
      at(c,1136,342,.87);
      fill(c,'#995069','M-24 2V-8H-14L-8 -51H-12V-56H-7V-66H-10L0 -72 9 -66H7V-56H12V-51H8L12 -12 29 -3V1Z');
      fill(c,'#ffba79','M-14 -9L-8 -50H-2L-4 -10Z');rect(c,light,-5,-64,9,8);
      glow(c,0,-60,16,'#fff286c9','#ffd76c00');c.restore();
      // Reflected light softens the meeting of headland and water.
      rect(c,wash(c,267,428,'#ffdebc00','#ffc5a32a','#ffdeb04a','#fff1a100'),195,267,1281,161);
      brush(c,'#fff6cd7f',771,347,254,4,-.003);
      // Bands of silver under the sun. Keep the sides of the bay calm.
      for(const [x,y,w] of [[861,360,93],[883,369,48],[919,383,50],[857,390,75],[890,409,44],[879,412,37],[888,433,75],[883,448,43]]){
        brush(c,'#fff9c8be',x,y,w,2.7,-.018);
        brush(c,'#fff7ba63',x-11,y+3.5,w*.7,1.4,.009);
      }
      brush(c,'#f4ada3aa',625,384,114,5,.026);
      live(946,336,241,101,(p,t)=>{
        at(p,1072+Math.sin(.17*t)*23,392+Math.cos(t*1.36)*1.6,.7,Math.sin(t*1.21)*.018);
        fill(p,'#87395a','M-54 -13Q-14 -6 43 -9L34 0H-39L-60 -15Z M-11 -7V-24L22 -22 27 -8Z');
        fill(p,'#e3795a','M-7 -11V-20H13V-12Z');
        pen(p,'#8f4363',2,'M-19 -9V-49L-32 -29M-14 -25H27M4 -25V-38M-18 -16L17 -35');
        fill(p,'#a34659','M-17 -49L4 -46 -18 -42Z');
        pen(p,light,2,'M-73 -1L-29 0M23 1L80 0M63 5L92 4');
        fill(p,'#8633568c','M-44 2L41 1 30 6 6 5 32 9 -27 8Z');p.restore();
      });
    });
  }
  function town({layer,rand}){
    layer(.33,c=>{
      // Tiled roofs step down the slope. Side faces run behind the sill.
      function roof(x,y,s,wall,tile){
        at(c,x,y,s);
        fill(c,wall,'M-101 35L55 9 108 29V208H-100Z');
        fill(c,'#47234c79','M-101 35L44 26 44 199H-100Z');
        fill(c,tile,'M-137 50L-62 4 50 -7 119 31 103 36 50 7 18 41Z');
        pen(c,'#ffab7c83',2.9,'M-115 34L-64 2 50 -8 119 30M50 1L27 29');
        for(let j=0;j<6;j+=2)pen(c,'#48224a50',1.8,`M${-43+j*17} ${2-j*1.65}l-45 38`);
        pen(c,'#fc8a66',2.3,'M-108 48L-32 43M83 29L110 39');
        for(let j=0;j<5;j++)rect(c,j===3?'#ffbe75':'#4c2851',-76+j*17,58,12,20);
        rect(c,tile,11,57,5,93);
        rect(c,'#99505e',62,54,24,34);
        pen(c,'#f29d75',2,'M64 55V88M63 89H88');
        c.restore();
      }
      roof(571,367,.55,'#dd8176','#8b4a6a');
      roof(682,398,.44,'#c36361','#834362');
      glow(c,598,376,242,'#fbb78a6b','#ffb68700');
      roof(504,381,1.05,'#c46861','#663258');
      roof(705,448,.66,'#974254','#793958');
      glow(c,623,417,266,'#fda18733','#ff968900');
      roof(337,330,1.31,'#994456','#512852');
      roof(526,441,1.13,'#9c4757','#46244c');
      roof(113,366,1.46,'#7e364a','#472040');
      roof(1226,435,.91,'#b6605e','#763052');
      roof(1447,325,1.72,'#b45050','#522549');
      // Cross arms carry the cables, the low ends hidden by the roofs.
      const pole='#58355b';
      fill(c,pole,'M573 429L579 233 587 231 592 438Z');
      pen(c,pole,5,'M549 259L607 252M554 274L603 269M585 280L604 293V327');
      pen(c,pole,2.6,'M557 250V258M568 249V258M598 244V253M604 243V251');
      rect(c,pole,594,282,13,24);
      pen(c,'#ffae6d',2,'M586 234L589 332M607 287V303M553 257L566 255');
      pen(c,'#492348cc',1.9,'M141 130Q416 293 557 249M166 179Q397 276 567 249M113 190Q326 319 563 269M576 264Q539 330 386 343');
      brush(c,'#fda58455',276,397,338,18,-.06);
      brush(c,'#ee937f48',634,418,173,8,-.08);
      glow(c,730,417,192,'#ffaf7d2a','#ff976c00');
      rect(c,wash(c,239,515,'#e4a2c100','#faa89611','#fab08f23'),0,239,1600,276);
    });
  }

  function room({layer,live}){
    layer(.55,c=>{
      const timber='#39203b';
      // Eaves and paired timber stiles. The narrow gold planes face the sea.
      fill(c,timber,'M0 -10H1610V930H1451L1475 90 179 46 204 610 0 730Z');
      fill(c,'#6b2d3d','M173 36L1475 85 1454 465H1430L1450 107 203 71 216 529 198 533Z');
      fill(c,'#3a1630','M188 29L1513 70 1482 90 182 52Z');
      fill(c,'#ed8751','M205 73L1453 104 1437 434 1429 445 1444 111 209 76Z');
      pen(c,'#cf622f',3,'M1479 100L1461 410M1443 83L938 66M219 70L233 542');
      pen(c,'#221732',6,'M1500 80L1478 473M266 48L1448 82');
      hatch(c,1352,81,15,6,19,'#321836');
      fill(c,'#8d43488a','M191 57L1444 107 1444 121 215 91Z');
      for(const [x,y,h,w,slant] of [[447,58,501,34,.035],[1382,86,369,22,-.014]]){
        at(c,x,y,1,-slant);
        fill(c,timber,`M0 -8H${w}V${h}H0Z`);
        rect(c,'#8a3a3c',w-7,19,7,h-17);
        fill(c,'#ffaf64',`M${w} 20L${w+1} ${h*.7}L${w-4} ${h}V${h*.23}Z`);
        pen(c,'#552246',1.7,`M7 19L6 302M15 150L16 ${h-10}`);
        c.restore();
      }
      // A glass wind chime. The tied top rests at the eave, the paper strip
      // moves farther than the bell, with a short delay.
      live(1115,78,185,245,(p,t)=>{
        const a=.041*Math.sin(t*.91)+.019*Math.sin(t*1.52);
        at(p,1216,105,.83,a);
        pen(p,'#592742',2.6,'M0 -16V60');
        oval(p,0,-8,4,5,'#612848');oval(p,0,55,4,4,'#8c2b39');
        fill(p,'#fff7e139','M-32 97Q-32 59 -3 58Q31 57 32 95Q8 108 -32 97Z','#763651',2.25);
        pen(p,'#fffad5',3,'M-28 90Q-24 66 -7 62M-24 97Q0 105 24 96');
        fill(p,'#fff0b7','M17 66Q29 75 27 87L20 75ZM-21 77L-18 86 -15 73Z');
        fill(p,'#e54338','M-12 79Q-3 67 13 78L21 73 20 86 13 81Q2 91 -12 79Z');
        oval(p,-5,78,1.9,1.9,ink);
        pen(p,'#663151',1.6,'M0 60V126');
        oval(p,0,102,4.5,5.5,'#863049');
        at(p,0,122,1,.15+.105*Math.sin(t*.93-.58));
        fill(p,'#287585','M-10 0H9Q8 28 17 63L-6 67Q-13 32 -10 0Z',ink,1.75);
        fill(p,'#75b9ab','M-9 0L-2 0 -5 25 -1 48 -7 59Z');
        pen(p,'#fff6c8',1.8,'M-6 9H1M-4 13H6M4 56L10 53M1 60L8 58');
        p.restore();p.restore();
      });
      // Overlapping rails, glazed bevel, and the step down onto the countertop.
      fill(c,'#3c172f','M0 499L1600 421V900H0Z');
      fill(c,'#ba523b','M0 506L1600 421V436L0 538Z');
      fill(c,'#ff9450','M146 510L1435 433 1420 442 75 531Z');
      fill(c,'#84333a','M0 527L1600 438V474L0 575Z');
      fill(c,'#421935','M0 548L1600 447V463L0 556Z');
      pen(c,'#ffe49a',3,'M351 485L868 456M864 459L1179 441M1163 443L1418 431');
      pen(c,'#441134',2.5,'M290 523L911 484M789 475L1520 429');
      hatch(c,550,493,17,7,26,'#51142fb3',-.064);
    });
  }

  function counter(c,rand){
    const wood=grad(c,723,504,813,897,'#ec8959','#c85e46','#843750','#472642');
    fill(c,wood,'M-15 551L1610 453V930H-15Z');
    fill(c,'#39173775','M25 542L447 514 922 900H0Z M1353 465L1600 452V913H1479L1501 847Z');
    c.save();c.clip(new Path2D('M-15 551L1610 453V930H-15Z'));
    // Warm light widens across the grain, interrupted where the window bars cast shadows.
    glow(c,942,511,523,'#ffdf84b8','#f8a14e78','#ea774400');
    fill(c,grad(c,714,495,742,905,'#ffc96980','#ffdb7a20','#ffd78200'),
      'M565 518L1357 473L1651 830L1560 899L614 937Z');
    fill(c,'#ffba6d70','M530 520L1433 461 1401 478 521 534Z');
    glow(c,911,513,236,'#ffe9ad9c','#ff925e46','#ffc47100');
    for(let j=0;j<19;j++){
      const y=512+rand()**2*230;
      brush(c,j%3?'#fff4a623':'#ffd78b62',750+rand()*191-(y-512)*.34,y,
        60+rand()*214,1+rand()**2*8,-.075-(y-510)*.00017);
    }
    // The grain and joins fan out toward a vanishing point far beyond the right edge.
    for(const [y,h] of [[594,478],[655,513],[748,573],[857,634],[1000,727]]){
      pen(c,'#5b25346d',2.5,`M-6 ${y}L1605 ${h}`);
      pen(c,'#ec856053',1.6,`M-6 ${y+3}L1605 ${h+2}`);
    }
    for(let j=0;j<62;j++){
      const x=rand()*1574, y=550+rand()*457-x*.068;
      const w=32+rand()**2*271,dy=-w*(.07+(y-550)*.00019),ht=.48+2.4*rand();
      fill(c,j%3===1?'#ffc86b4a':'#340f2936',`M${x} ${y}l${w} ${dy}q${-w*.31} ${-dy*.46+1} ${-w*.84} ${-dy*.81+ht}Z`);
    }
    fill(c,grad(c,606,553,350,749,'#44173520','#37152e7c'),'M0 550L612 516 730 900H0Z');
    fill(c,'#4818366a','M0 551L371 529 496 900H0Z');
    pen(c,'#ffae69b0',2,'M555 769Q778 752 826 734L769 739M594 574L1061 546M682 593L716 589M1128 820L1463 762');
    brush(c,'#ffdc969a',645,532,182,3.6,-.09);
    c.restore();
  }

  function tea(c,live){
    const x=1246,y=491,s=.79;
    oval(c,x+63,y+15,106,16,'#55193694',.111);
    brush(c,'#3d152f68',x-19,y+5,172,20,.053);
    at(c,x,y,s,-.035);
    oval(c,6,6,66,10,'#2c152a');
    fill(c,'#24425a','M-56 -127Q-60 -69 -42 -2Q0 12 43 -3Q55 -65 54 -127Z','#261731',4.4);
    fill(c,'#2e7275','M-51 -124Q-55 -79 -42 -22Q-28 -11 -12 -11Q-31 -41 -20 -70L-12 -61L-2 -121Z');
    fill(c,'#71bab0','M-52 -121Q-49 -65 -45 -38L-33 -25L-40 -56L-35 -97L-23 -124Z');
    fill(c,'#754965','M45 -96L49 -119 48 -71 39 -37Z');
    pen(c,'#28162d',2.4,'M-41 -11Q0 -3 41 -11M-39 -10V-4M-43 -83L-45 -114');
    oval(c,-1,-126,56,12.1,'#ffd297');
    oval(c,-1,-126,49,7.3,'#4c2837');
    oval(c,0,-123,43,5,'#bc7e3c');
    pen(c,'#ffc86c',2.3,'M-47 -127Q-1 -136 50 -127M-31 -124L-8 -126M-51 -107L-46 -51');
    for(const y of [-102,-96,-33])pen(c,'#9eb4a4aa',2,`M-48 ${y}Q-18 ${y+12} 8 ${y+9}`);
    brush(c,'#caecc994',-43,-105,54,4,1.39);
    brush(c,'#bfb18c88',37,-64,35,2.8,1.71);
    hatch(c,-12,-30,8,5,16,'#1b172cc9');
    c.restore();
    // The live patch is drawn in paper space. Register the plume to the rim.
    live(x-52,y-232,125,149,(p,t)=>{
      for(let i=0;i<3;i++){
        const q=(t*.138+i/3)%1;
        at(p,x+s*(Math.sin(q*6+i*2)*14+q*20-3),y-s*(125+q*100),s*(.64+q*.61),Math.sin(q*6)*.21);
        p.globalAlpha=Math.sin(q*Math.PI)*.37;
        fill(p,'#fffbcd','M0 0C-23 -19 17 -31 -7 -49C20 -35 -12 -16 0 0Z');
        p.restore();
      }
    });
  }
  function rice(c,rand){
    const shape='M-89 -28C-95 -63 -65 -75 -32 -71L25 -73Q74 -68 84 -46L86 -38L91 -39Q97 -8 74 -6L64 -2 47 -3Q36 4 21 -1L11 2 2 1Q-22 6 -32 0L-54 1Q-86 0 -89 -28Z';
    fill(c,wash(c,-66,5,'#ffc690','#fff6cd','#fabe87'),shape,'#54193b',3.8);
    fill(c,'#b24d4459','M-84 -31Q-60 -13 -15 -17L-6 -10Q29 -8 62 -22L64 -19L83 -33Q76 -6 61 -9L53 -5Q12 2 -17 -4L-37 -3Q-74 -1 -84 -31Z');
    for(let i=0;i<37;i++){
      const x=rand()*149-75, y=-8-rand()*36-.00084*x*x;
      oval(c,x,y,4.3+rand()*3,2.9,i%4?'#fffbe58c':'#df77567a',(rand()-.5)*2.35);
    }
    pen(c,'#bd5455',1.7,'M-61 -17L-53 -20M-38 -9L-35 -12M7 -12Q12 -9 14 -12M44 -18L48 -22M76 -18L79 -17');
  }
  function salmon(c,rand){
    rice(c,rand);
    fill(c,'#ce42399a','M-87 -24Q-68 -34 -38 -35Q23 -36 78 -24L93 -38L80 -68L-68 -68Z');
    fill(c,grad(c,-57,-98,4,-18,'#ffb144','#fc7131','#ec382b','#9f1831'),
      'M-116 -32Q-94 -94 -48 -104C-17 -113 58 -104 73 -85Q95 -72 113 -36Q116 -27 109 -26C46 -49 30 -53 -32 -47Q-80 -43 -106 -22Q-113 -18 -116 -32Z','#681939',4);
    fill(c,'#ff9745','M-108 -44Q-69 -108 -43 -102Q11 -112 59 -91Q12 -93 -14 -84Q-74 -74 -108 -44Z');
    fill(c,'#ffdf8d','M-110 -28Q-80 -81 -46 -101L-33 -103Q-77 -74 -102 -31ZM-80 -44Q-55 -87 -11 -105L2 -105Q-43 -81 -68 -49ZM-46 -49Q-18 -89 23 -103L37 -99Q-4 -84 -34 -52ZM-5 -53Q31 -91 56 -93L65 -87Q37 -85 6 -53ZM32 -53Q62 -78 78 -78L83 -73Q69 -73 43 -51ZM65 -47L93 -62L98 -57 76 -45Z');
    fill(c,'#fff4bb','M-96 -62Q-61 -109 -13 -104L-33 -98L-27 -96L-62 -87L-58 -91Z M-10 -99L26 -100L2 -94Z');
    pen(c,'#f79454',2.2,'M-104 -32Q-62 -56 -13 -57M27 -58Q71 -52 109 -31');
    pen(c,'#a52731',2.2,'M-102 -20Q-103 -33 -83 -39M-70 -46L-59 -49M28 -43Q71 -45 88 -30');
    // Flecks along the illuminated edge, broken up where the grain changes.
    brush(c,'#fffadae0',-87,-74,44,5,-.55);
    brush(c,'#fffecc',-39,-101,30,4,-.12);
    brush(c,'#ffedc5b0',3,-94,18,3,.03);
    brush(c,'#ffc456ba',43,-89,28,4,.22);
    hatch(c,74,-55,7,3.8,12,'#c22b339a',.35);
  }
  function tamago(c,rand){
    rice(c,rand);
    fill(c,'#e15c22','M-103 -30L-101 -67L-75 -97L94 -90L105 -45L80 -31Q-10 -48 -103 -30Z','#621e36',3.25);
    fill(c,'#ffa920','M-100 -35L-98 -67Q-74 -78 76 -69L79 -38Q-16 -51 -100 -35Z');
    fill(c,'#ffde49','M-102 -69L-73 -98Q32 -100 94 -90L77 -67Q-35 -77 -102 -69Z','#ab4730',2);
    fill(c,'#fff8a5','M-98 -69L-74 -98Q-9 -102 52 -94L23 -92L-1 -91L-67 -92L-75 -82Z');
    pen(c,'#ef7527',3,'M-96 -42Q-43 -53 77 -43M-97 -57L-75 -59M56 -55L72 -53');
    fill(c,'#29213a','M-10 -99Q2 -64 1 0L36 -4Q38 -76 18 -99Z','#31192f',2);
    fill(c,'#46556a','M-8 -98L17 -98L28 -72L14 -78L19 -73L1 -75ZM25 -65L29 -62L31 -34L29 -38L29 -9L24 -43Z');
    pen(c,'#a5a69d',1.8,'M-7 -96L12 -96M27 -58L30 -19');
    hatch(c,83,-63,5,3,14,'#a24421ab',-.32);
  }
  function roe(c,rand){
    fill(c,'#251b34','M-75 -74C-66 -99 53 -102 73 -78L66 -10Q13 13 -70 -7Z','#48213a',4);
    fill(c,'#45334b','M-68 -69L-55 -59L-49 -9L-62 -12Z M42 -32L52 -56V-17L28 -7L35 -41Z');
    fill(c,'#a36a63','M-74 -62L-70 -66 -63 -12 -67 -23ZM56 -31L62 -47L57 -18L54 -16Z');
    oval(c,-1,-74,74,19,'#ba542f');
    oval(c,-1,-75,66,15,'#ffd493');
    for(let i=0;i<3;i++){
      for(let j=0;j<5+i;j++){
        const x=-36-i*10+j*18+rand()*5,y=-95+i*13+rand()*6+.0022*x*x;
        oval(c,x,y,12.3,11.7,'#9b2534');oval(c,x-.8,y-.8,10,10,'#f44922');
        oval(c,x-1,y-3,8,7,'#ff8428');oval(c,x-4,y-5,3.2,2.4,'#fffcb5');
      }
    }
    fill(c,'#31233a','M-74 -72Q-14 -47 73 -73L69 -51L-66 -39Z');
    pen(c,'#dd8f66',1.9,'M-76 -71Q-52 -53 21 -58M63 -61L72 -68');
    hatch(c,-43,-30,11,4,22,'#544054b8');
  }

  function dish(c,rand){
    at(c,1031,552,.679,-.059);
    brush(c,'#44182875',-257,79,710,62,.05);
    brush(c,'#38152783',-269,81,662,43,-.007);
    oval(c,40,63,328,60,'#3b182ca8',.013);
    oval(c,13,51,277,48,'#35142f');
    fill(c,'#481431','M-334 0Q-327 49 -205 75Q-59 106 172 80Q319 66 333 3Z','#2d142b',4);
    fill(c,'#9b233b','M-324 18Q-220 86 8 69Q155 73 304 36Q171 85 -71 84Q-313 70 -324 18Z');
    pen(c,'#f87d39',3.4,'M-300 38Q-247 76 -128 81M31 87L120 81M219 70Q275 60 296 42');
    hatch(c,119,73,17,6,12,'#260e32a1',-.145);
    oval(c,0,0,336,75,'#40132d');
    oval(c,0,-2,331,72,grad(c,-252,-54,216,60,'#ef5430','#ffd278','#fb633c','#ffad57'));
    oval(c,0,-2,325,68,'#c22c35');
    oval(c,0,-3,308,60,'#711d30');
    brush(c,'#ff8c66bb',-318,4,49,7,.51);
    brush(c,'#fee6a185',-288,26,71,4,.29);
    oval(c,0,-7,295,55,'#26324a');
    oval(c,-7,-6,281,49,'#36576b');
    pen(c,'#fff8ac',3.6,'M-328 -7Q-323 -26 -235 -47M-239 46Q-168 61 -47 64M136 61L190 56');
    // Two serrated shiso leaves, tucked in at the back of the plate.
    for(const [x,y,r] of [[91,-17,.61],[-69,-6,-.33]]){
      at(c,x,y,.99,r);
      fill(c,'#166762','M0 -11L-44 -60L-36 -60L-48 -83L-41 -83L-44 -110L-36 -106L-26 -123L-18 -119L-10 -148L6 -132L12 -138L27 -106L33 -116L37 -81L42 -90L39 -52Z','#452037',2.4);
      fill(c,'#86a744','M-9 -144L4 -131L10 -136L25 -105L30 -112L37 -76L19 -100L12 -109L6 -119L6 -110Z');
      pen(c,'#aac84d',2.1,'M0 -21L-7 -131M-4 -100L-22 -108M-3 -83L18 -100M-1 -75L-32 -90');
      c.restore();
    }
    oval(c,-5,4,250,31,'#26162e');
    oval(c,49,23,206,12,'#1e102686');
    at(c,-184,-10,.89,-.013);roe(c,rand);c.restore();
    at(c,166,-8,.92,.068);tamago(c,rand);c.restore();
    at(c,-9,25,1.13,.015);salmon(c,rand);c.restore();
    at(c,-161,14,.89);
    fill(c,'#6e9540','M-33 7Q-44 -14 -23 -18Q-24 -27 -8 -28Q8 -49 19 -23L34 -16L36 5Q-2 16 -33 7','#3a263a',3);
    fill(c,'#b8d34e','M-31 -8L-23 -16L-14 -15L-9 -27L4 -28L16 -24L1 -20L-6 -10L-12 -11L-12 -4L-24 1Z');
    pen(c,'#f1f16e',2.4,'M-20 -14L-12 -15M-5 -29L8 -31');c.restore();
    c.restore();
  }

  function chopsticks(c){
    at(c,948,681,.766,-.12);
    // Porcelain hashioki props the two lacquered tips off the cedar.
    oval(c,-113,32,30,39,'#29152fc4');
    at(c,-124,17,1,-.08);
    fill(c,'#659192','M-18 -40Q-1 -54 19 -40L20 38Q14 49 -17 45Z','#381d34',3.2);
    fill(c,'#fff0b3','M-18 -40Q0 -51 18 -39L14 33Q0 42 -16 35Z');
    pen(c,'#54778c',3,'M-16 31Q-1 37 14 29M-16 -35Q-4 -43 16 -35M-15 -31Q-4 -38 16 -30');
    pen(c,'#fff1bd',1.6,'M-12 42H0');
    c.restore();
    for(const [y,rot] of [[1,-.008],[33,-.037]]){
      at(c,0,y,1,rot);
      fill(c,'#28172caa','M-228 10L221 0L236 14L-230 17Z');
      fill(c,'#f5a34b','M-224 0L213 -10L214 5L-223 5Z','#3b1c32',2.7);
      fill(c,'#a6362e','M66 -7L213 -10L214 4L66 4Z');
      fill(c,'#702035','M-135 4L214 0L214 4Z');
      pen(c,light,2,'M-176 1L62 -5M169 -7L171 3M175 -7L177 3M196 -8L206 -8');
      c.restore();
    }
    c.restore();
  }

  function noren(c){
    // Indigo cotton. The split below the rod curls toward the open window.
    fill(c,'#2d192f','M-10 -12H677Q669 125 613 187Q517 199 385 220L368 210L366 227L-20 296Z');
    fill(c,grad(c,204,7,293,282,'#1c1938','#262342','#33406a'),
      'M0 -8H413Q399 104 330 225L-9 305Z',ink,5);
    fill(c,grad(c,409,110,672,183,'#354768','#29365a','#334971'),
      'M419 -5H690Q660 108 610 185L362 218Q414 72 419 -5Z',ink,4.3);
    fill(c,'#171637b9','M0 0H154Q65 207 53 281L0 297ZM235 -10L300 -10L145 203ZM352 59Q299 151 281 232L329 223ZM408 33Q404 121 361 219L406 210L445 38L435 60L461 -5H416ZM531 0L504 165L542 -7Z');
    fill(c,'#69688a86','M110 265L184 241L277 236L84 281L176 84ZM338 213L371 131L341 186ZM606 184L637 71L628 89L636 25L682 0Q664 85 606 184Z');
    pen(c,'#c49e82',2.1,'M400 88Q361 182 327 217L20 287M366 210L609 176Q636 127 662 67');
    pen(c,'#fdb36e',2.6,'M321 225L205 253M606 185L566 191M608 183Q636 152 663 73');
    brush(c,'#8389a33d',227,20,246,15,2.04);
    brush(c,'#bfa49c54',310,124,76,8,2.1);
    brush(c,'#9987a14c',647,39,108,18,1.89);
    brush(c,'#ffd5998a',402,208,88,3.8,-.14);
    hatch(c,330,198,6,5,23,'#b9896d94',-.36);
    at(c,498,116,1.034,-.13);c.transform(1,0,-.26,1,0,0);
    const rice='#ffdda0';
    pen(c,rice,4,'M-52 4A52 52 0 1 0 -50 -14M-38 18Q-25 12 -10 19T18 18T38 18M-31 29Q-18 24 -8 29T18 29');
    fill(c,rice,'M-43 -9Q-13 -36 19 -10L36 -21L32 3L17 -5Q-13 19 -43 -9Z M-16 -12Q-12 -28 -2 -33L6 -18Z');
    oval(c,-26,-10,4.3,4.3,'#2c395c');pen(c,'#2c395c',1.9,'M-18 -18Q-11 -8 -17 3');c.restore();
  }
  scenes.sushi=({layer,rand,live=()=>{}})=>{
    harbor({layer,rand,live});town({layer,rand});room({layer,live});
    layer(.78,c=>{counter(c,rand);tea(c,live);dish(c,rand);chopsticks(c)});
    layer(1,c=>{
      noren(c);
      fill(c,'#21162f','M-12 257L113 231L73 557L1 932H-12ZM1600 0H1589L1533 915H1608Z');
      fill(c,'#583044','M88 261L67 480L32 699L61 481Z M1589 229L1591 281L1540 870Z');
      glow(c,924,296,373,'#ffef9619','#fc964200');
    });
  };
})();

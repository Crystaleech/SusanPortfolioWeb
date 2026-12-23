/* Summer panoramas. Layers share a 1600 × 900 registration grid.
   Draw silhouettes far past the edge of each intervening ridge. */
(() => {
  'use strict';
  const scenes=window.PocketScenes ||= {};
  const TAU=Math.PI*2;
  function path(c,d,colour){
    c.fillStyle=colour;
    c.fill(typeof d==='string'?new Path2D(d):d);
  }
  function pen(c,d,colour,width=1){
    c.strokeStyle=colour;
    c.lineWidth=width;
    c.stroke(typeof d==='string'?new Path2D(d):d);
  }
  function oval(c,x,y,rx,ry,colour,angle=0){
    c.fillStyle=colour;c.beginPath();
    c.ellipse(x,y,rx,ry,angle,0,TAU);c.fill();
  }
  function stops(g,colours){
    colours.forEach((col,i)=>typeof col==='string'?g.addColorStop(i/(colours.length-1),col):g.addColorStop(...col));
    return g;
  }
  const linear=(c,x0,y0,x1,y1,...cols)=>stops(c.createLinearGradient(x0,y0,x1,y1),cols);
  const vert=(c,y0,y1,...cols)=>linear(c,0,y0,0,y1,...cols);
  function glow(c,x,y,r,...colours){
    c.fillStyle=stops(c.createRadialGradient(x,y,0,x,y,r),colours);
    c.fillRect(x-r,y-r,2*r,2*r);
  }
  function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function at(c,x,y,sx,sy,angle){
    c.save();c.translate(x,y);
    if(angle)c.rotate(angle);
    c.scale(sx,sy);
  }
  // Displaced midpoints break up a horizon but leave its large gesture intact.
  function silhouette(c,rand,points,base,amp,colour){
    const d=new Path2D();
    function segment(x1,y1,x2,y2,h){
      if(x2-x1<=2.8){d.lineTo(x2,y2);return}
      const x=(x1+x2)*.5, y=(y1+y2)*.5+(rand()-.5)*h;
      segment(x1,y1,x,y,h*.65);segment(x,y,x2,y2,h*.65);
    }
    d.moveTo(points[0],base);d.lineTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)segment(points[i-2],points[i-1],points[i],points[i+1],amp);
    d.lineTo(points.at(-2),base);d.closePath();path(c,d,colour);
  }
  function glints(c,rand,x,y,w,h,n,a,b,col){
    const d=new Path2D();
    for(let i=0;i<n;i++){
      const u=rand(),cx=x+(rand()+rand()-1)*w*(.38+u*.67), cy=y+u*h;
      const l=(.22+rand())*(.47+u)*a,t=(.45+rand())*(.4+u)*b;
      d.moveTo(cx-l,cy);d.lineTo(cx,cy-t);d.lineTo(cx+l,cy+.5*t);d.lineTo(cx-.55*l,cy+.44*t);
    }
    path(c,d,col);
  }
  function birds(c,x,y,s,colour){
    for(const [dx,dy,k,r] of [[-70,16,.6,-.12],[-30,-16,.8,.19],[18,4,1,-.35],[55,-27,.37,-.29],[77,-14,.45,-.2]]){
      at(c,x+dx*s,y+dy*s,s*k,s*k,r);
      path(c,'M-17 -3Q-7 -5 0 0Q5 -8 18 -9Q6 -6 1 4Q-6 -2 -17 -3Z',colour);
      c.restore();
    }
  }
  // A wind-blown pine canopy, built from irregular ink dabs.
  function parasol(c,rand,x,y,s,ink,light){
    at(c,x,y,s,s);
    path(c,'M-7 3Q-16 -29 1 -49L-12 -67 -39 -68 -12 -70 8 -52Q30 -62 22 -91L13 -99 19 -99 18 -114 24 -103 39 -110 26 -94Q36 -62 11 -47L45 -55 71 -79 66 -67 103 -73 66 -63 46 -49 5 -39Q-9 -24 10 3Z',ink);
    for(const [u,v,r] of [[18,-112,34],[-41,-74,38],[78,-83,31],[96,-75,26],[1,-91,16]]){
      const top=new Path2D();
      top.moveTo(u-r,v+2);
      for(let i=0;i<=34;i++){
        const a=Math.PI*i/34;
        top.lineTo(u-Math.cos(a)*r,v-(.29+rand()*.15)*r*Math.sin(a)+rand()*3);
      }
      top.lineTo(u+r*.51,v+r*.08);top.lineTo(u-r*.82,v+r*.15);top.closePath();
      path(c,top,ink);
      for(let i=0;i<20;i++){
        const a=rand()*Math.PI;
        oval(c,u-Math.cos(a)*r,v-r*.34*Math.sin(a)+rand()*5-2,r*(.02+rand()*.15),r*(.03+rand()*.05),i%6?ink:light);
      }
    }
    c.restore();
  }
  function grass(c,rand,left,right,y,size,ink){
    const blades=new Path2D();
    for(let i=0;i<(right-left)*.8;i++){
      const x=left+rand()*(right-left),b=y(x),h=(.07+rand()**3)*size,k=h*(rand()*.9-.24);
      blades.moveTo(x-1,b+2);
      blades.quadraticCurveTo(x+k*.24,b-h*.67,x+k,b-h);
      blades.lineTo(x+2,b+2);
    }
    path(c,blades,ink);
  }
  // A few short dry-pencil hatches in the lee of a form.
  function hatch(c,x,y,slant,count,stride,length,ink){
    at(c,x,y,1,1,slant);
    for(let k=0;k<count;k++){
      const u=k*stride+Math.sin(k*1.9)*.71,v=Math.sin(k*1.23)*1.65;
      const h=length*(.68+.28*Math.sin(k*1.45+.54));
      const l=stride*.26*(1+.42*Math.sin(k*8));
      path(c,`M${u} ${v}l${-h*.42} ${h}l${-l} -1.2Z`,ink);
    }
    c.restore();
  }

  scenes.sushi=({layer,rand,live=()=>{}})=>{
    const bay=438;
    layer(0,c=>{
      rect(c,0,0,1600,900,vert(c,0,470,'#694785',[.34,'#ce6885'],[.66,'#fb8278'],'#ffbf78'));
      glow(c,848,410,680,'#ffe585','#ffad618f','#ffac5700');
      // Horizontal ribbons of high cloud cut across the light.
      const cloud=linear(c,210,138,1440,298,'#ff92769c','#ffd08395','#ff8971b0');
      path(c,'M-5 177L159 158 351 159 310 165 484 171 309 179 449 187 260 190 131 198 -5 197ZM955 131L1325 92 1255 83 1608 41V132L1405 130 1207 150 1268 138 1134 143 1280 122Z',cloud);
      live(836,129,764,127,(b,t)=>{
        b.translate(24*Math.sin(t*.206),1.8*Math.sin(t*.158));
        path(b,'M915 233L1080 217 1132 218 1412 181 1346 174 1664 142V199L1429 211 1468 205 1269 213 1120 232 1152 223Z','#ffd68977');
      });
      path(c,'M304 322L508 304 553 299 541 297 710 297 622 300 572 309Z', '#ffd68977');
      glints(c,rand,1248,215,351,24,33,48,1.6,'#ffc580ba');
      glints(c,rand,478,306,276,32,28,30,1,'#ffd58391');
      glints(c,rand,227,154,280,45,23,34,2.4,'#ffb57d91');
      glow(c,843,359,167,'#fffed0','#fff28f6e','#ffdf6d00');
      oval(c,843,359,107,107,vert(c,257,435,'#ffffd6','#fff3a0','#ffcf7e'));
      birds(c,586,253,.8,'#9b5264');
    });
    layer(.09,c=>{
      silhouette(c,rand,[0,235,99,217,295,297,429,286,502,315,645,340,705,383,794,398,909,434,1010,414,1154,371,1269,367,1417,287,1600,262],517,16,vert(c,246,441,'#b96780','#fa9782','#ffb57b'));
      path(c,'M0 342H411L637 368 508 369 762 391 486 382 623 389 0 373M1026 396L1392 362 1290 365 1600 326V367Z','#ffe39c57');
      silhouette(c,rand,[0,265,91,302,183,285,293,316,382,373,533,391,673,420,738,437,916,444,1096,419,1273,389,1363,337,1466,335,1600,294],532,13,linear(c,338,323,1323,377,'#ac5680','#ff9a78','#aa5c80'));
      glow(c,843,447,193,'#ffec794d','#ff996700');
    });
    layer(.175,c=>{
      rect(c,0,bay,1600,900-bay,vert(c,bay,845,'#ffb582',[.32,'#e1727d'],[.59,'#9b507d'],'#3d325b'));
      rect(c,0,bay,1600,2,'#ffd08d');
      glow(c,830,443,409,'#ffed9bda','#ff996e5c','#ffa36d00');
      glints(c,rand,842,439,189,267,117,34,1.8,'#ffbb6992');
      glints(c,rand,837,441,97,243,180,23,1.45,'#ffe78dc9');
      glints(c,rand,846,441,66,251,62,22,1.1,'#fffbc2');
      // Short brush strokes flicker with the swell. The reflection widens in depth.
      live(630,448,431,335,(b,t)=>{
        for(let k=1;k<=76;k++){
          const u=k/76, a=k*3.71+t*.93, phase=Math.sin(a+k*1.82);
          const x=842+(36+66*u)*Math.sin(k*13.88)+phase*(6+4*u);
          const y=462+u*277+Math.sin(1.5*a)*1.58;
          at(b,x,y,16+u*18+12*Math.sin(1.47*a),.92+u,0);
          b.globalAlpha=(.61+.35*Math.cos(a))*(1-u**5);
          path(b,'M-1 0L-.4 -.32 -.49 -1 .88 -.12 .28 .1 1 .87Z',k%4?'#fff5ad':'#fa9a69');
          b.restore();
        }
      });
      for(const sx of [350,1140,1500]){
        glints(c,rand,sx,441,330,153,62,42,1.7,'#aa436743');
        glints(c,rand,sx,442,353,165,49,24,.98,'#ffc07d94');
      }
      path(c,'M0 454L625 459 556 464 696 466 499 477 0 488M1600 444L987 445 1104 454 1039 457 1322 462 1079 489 1600 494Z','#9b4a7554');
      glow(c,843,356,154,'#fff7b9a1','#fff7ac54','#fff5b200');
      const coast=vert(c,315,463,'#78426d','#9d5071','#d57b78');
      silhouette(c,rand,[0,329,95,296,222,344,260,369,330,371,414,419,467,426,507,449,574,454,657,462],463,13,coast);
      silhouette(c,rand,[978,444,1098,430,1187,412,1342,382,1453,350,1540,285,1600,277],448,13,vert(c,299,452,'#704772','#a95178','#bd6173'));
      for(const [x,y,s] of [[310,382,.16],[281,379,.24],[239,367,.32],[366,404,.1],[433,427,.12],[1490,340,.28],[1431,370,.18],[1362,389,.15],[1586,314,.45]])parasol(c,rand,x,y,s,'#88416b','#fb9d76');
      // A distant beacon, just visible on the headland.
      at(c,220,-50,1,1);
      path(c,'M1155 431V414L1166 410 1173 375 1171 373H1177V365H1174L1182 358 1190 365H1187V373H1192L1190 376 1196 417 1207 425V431Z','#a35069');
      rect(c,1179,366,6,6,'#fff7ae');
      glow(c,1182,369,11,'#fff28b9c','#fff28b00'); c.restore();
    });
    layer(.29,c=>{
      const cliff=vert(c,308,524,'#462b54','#763b62','#a64b67');
      silhouette(c,rand,[0,273,64,314,130,348,177,391,211,385,235,401,308,418,373,470,460,485,494,502],504,14,cliff);
      parasol(c,rand,218,398,.42,'#65345e','#d06b67');
      parasol(c,rand,116,361,.65,'#562e59','#df6967');
    });
    layer(.54,c=>{
      path(c,'M214 461Q249 418 311 433L315 495L274 512 190 493Z','#743350');
      path(c,'M244 478V451Q245 419 274 416Q305 414 309 445L311 479Z','#4b2a50');
      path(c,'M254 473V451Q257 427 277 426Q296 426 298 450V477Z','#ff9c67');
      path(c,'M262 477V451Q265 434 277 434Q289 434 292 451V477Z','#41204a');
      // The rim of the conveyor is the leading line all the way to the tunnel.
      const sides=linear(c,292,460,1512,574,'#a24960','#b74558','#7b274a','#441940');
      path(c,'M275 455Q794 455 1600 588V900H1393C1393 644 1308 555 1186 547C1051 526 998 594 998 806H961C964 592 924 508 823 500Q725 493 716 639H696Q697 488 609 482Q527 478 524 586H510Q512 475 453 470Q391 468 392 540H382Q381 467 349 466Q319 466 319 507H313Q314 466 274 463Z',sides);
      path(c,'M686 467Q1040 468 1409 563L1288 548 1303 555Q1108 505 686 467Z','#e173593c');
      hatch(c,720,476,.05,9,4,17,'#66264a94');
      hatch(c,958,495,.13,19,5,32,'#451c466b');
      hatch(c,1320,554,.27,31,6,40,'#30153689');
      pen(c,'M998 801C998 604 1044 528 1174 546Q1289 555 1339 649M962 799Q968 517 832 500M696 630Q696 489 610 482','#552047be',2.5);
      path(c,'M972 805Q977 539 1087 533Q998 547 998 805ZM1394 820C1358 668 1358 584 1233 554Q1394 580 1394 820M704 639Q699 520 747 510Q715 536 716 639M515 585Q512 506 538 500Q526 513 524 585Z','#67234d');
      path(c,'M998 687Q998 534 1121 534Q998 529 998 687Z','#ff9a69');
      for(const [x,y,w] of [[979,805,18],[706,638,10],[517,583,7],[387,538,5],[316,506,3]]){
        path(c,`M${x-w} ${y-1}h${2*w}l${w*1.6} 139h${-w*3.2}Z`,vert(c,y,y+144,'#9f3f53ac','#72295400'));
        // Project a shallow stone footing into the bay, with its own reflected edge.
        at(c,x,y,w/18,w/18);
        path(c,'M-27 -19L-21 -24H18L25 -20 29 -2 25 3 -21 3 -29 0Z','#551f46');
        path(c,'M-25 -18L15 -17L18 0 -25 1Z','#853151');
        path(c,'M-27 -20L-20 -24L18 -25 25 -20 12 -18Z','#b9545b');
        pen(c,'M-27 -19L-30 -1L-55 1M-23 -21H-4','#ffbe75',2);
        c.restore();
        glints(c,rand,x,y,w*4,3,12,w,.75,'#f48f77aa');
        glints(c,rand,x,y+6,w*5,64,21,w,1.5,'#cb676d78');
      }
      live(800,791,356,86,(b,t)=>{
        for(let i=0;i<5;i++){
          const f=(t*.168+i*.23)%1;
          b.globalAlpha=.72*Math.sin(Math.PI*f);
          b.beginPath();
          b.ellipse(982+Math.sin(i)*14,805+f*4,36+f*112,1+f*13,.012,.55+i*.97,3.9+i*.97);
          b.strokeStyle=i%3?'#f5977b':'#662651';b.lineWidth=1.65;b.stroke();
        }
      });
      path(c,'M275 455Q1104 451 1600 370V588Q1068 443 275 460Z',linear(c,590,450,1395,500,'#f9784f','#ed5c52','#ac2f4b','#882047'));
      path(c,'M275 457Q1030 455 1600 385V510Q974 455 275 458Z','#651d4699');
      path(c,'M275 455Q1104 451 1600 370L1600 379Q1104 454 275 456Z',linear(c,376,420,1459,420,'#ffc67d','#ffde87','#ff6f45'));
      path(c,'M275 459Q1084 447 1600 559V588Q1068 443 275 462Z',linear(c,448,513,1600,562,'#fa9d66','#ffdc7a','#ffb45d','#a6324b'));
      path(c,'M275 459Q1084 447 1600 559V562Q1047 451 275 459Z','#fff4b6');
      pen(c,'M275 455Q1104 451 1600 370M275 461Q1068 443 1600 588','#63213adb',2.4);
      path(c,'M1366 487L1541 483 1477 486 1581 487ZM1176 503L1385 525 1302 519 1357 526Z','#ed69626b');
      glow(c,821,468,93,'#ffce6dcc','#ff985e00');
      function plate(x,y,s,type){
        at(c,x,y,s,s,-.04);
        oval(c,39,13,131,18,'#56173ccd');
        oval(c,6,21,90,10,'#3e1636');
        path(c,'M-119 0Q-118 14 -84 21Q-17 35 74 24Q119 19 121 0Z','#521437');
        oval(c,0,0,121,20,linear(c,-115,-5,119,8,'#ffd37b','#fc6540','#c62238'));
        oval(c,0,0,112,17,'#9f263e');
        oval(c,-4,-1,93,11,'#481436');
        path(c,'M-117 2Q-107 -6 -70 -9L-90 -11Q-130 -6 -117 2','#fff8a9');
        pen(c,'M-119 0Q-118 14 -84 21Q-9 37 74 24Q119 19 121 0M82 -14Q121 -9 121 0','#471535',2.1);
        pen(c,'M-111 9Q-85 21 -44 22M28 19L53 18','#f17252',1.52);
        hatch(c,73,19,-.29,8,4,6,'#ff7868a1');
        const rice=linear(c,-64,-41,66,0,'#fff5c9','#ffce97','#ea8166');
        if(type===2){
          path(c,'M-55 -68Q-39 -76 58 -66L54 -8Q11 9 -53 -7Z','#34152e');
          oval(c,1,-65,57,14,'#fe6b30');
          for(let i=0;i<19;i++){
            const ex=rand()*84-42,ey=-65-rand()*24;
            oval(c,ex,ey,9,9,'#d53624');
            oval(c,ex-3,ey-4,4,3,'#ffb947');
          }
        }else{
          path(c,'M-72 -15C-82 -35 -64 -54 -44 -57Q7 -70 58 -49Q85 -37 69 -8Q54 3 29 -1Q-8 5 -39 -2Q-60 -1 -72 -15Z',rice);
          for(let i=0;i<32;i++){
            const u=rand()*114-57;
            oval(c,u,-3-17*rand()-u*u*.001,4.6,2.8,rand()>.48?'#f47a613a':'#fff7cd46',rand()*2);
          }
          path(c,'M-61 -24Q6 -50 63 -29L70 -11Q46 -13 26 -6L11 -12 -20 -9 -48 -15Z','#d453553f');
          pen(c,'M-74 -30Q-76 -3 -44 -3M-23 0Q10 4 42 -1M50 -1Q73 -5 74 -23','#74304e',2.3);
          if(type===1){
            path(c,'M-90 -33L-69 -77Q-2 -90 75 -71L85 -38Q0 -54 -90 -33Z','#ffc644');
            pen(c,'M-90 -33L-69 -77Q-2 -90 75 -71L85 -38Q0 -54 -90 -33Z','#682144',3.2);
            path(c,'M-90 -33L-75 -55Q-32 -69 80 -54L85 -38Q0 -54 -90 -33Z','#f38425');
          }else{
            path(c,'M-102 -28C-72 -75 -44 -91 2 -89Q75 -89 98 -39Q99 -34 88 -33C60 -53 -10 -51 -48 -36Q-84 -20 -102 -28Z',linear(c,-75,-73,58,-8,'#ffb049','#ff592f','#be1f35'));
            pen(c,'M-102 -28C-72 -75 -44 -91 2 -89Q75 -89 98 -39Q99 -34 88 -33C60 -53 -10 -51 -48 -36Q-84 -20 -102 -28Z','#6f1c37',2.38);
            path(c,'M-101 -28Q-32 -76 25 -60Q-31 -66 -101 -28Z','#ffca69');
            path(c,'M-102 -28C-69 -83 -8 -111 56 -78Q-22 -102 -82 -42Z','#fff1a8');
            path(c,'M-79 -33Q-50 -78 -9 -88L2 -89Q-43 -70 -79 -33M-43 -39Q-14 -80 18 -87L27 -85Q0 -76 -43 -39M-8 -48Q10 -72 34 -84L42 -79Q21 -73 -8 -48M67 -46Q79 -63 77 -62L81 -57Z','#ffcf8e');
          }
          path(c,'M0 -87Q29 -74 29 -1Q47 1 60 -4Q59 -66 30 -85Z',linear(c,0,-87,60,-13,'#69324a','#251633','#2d1832'));
          path(c,'M30 -77L35 -73 55 -28 51 -34 56 -16 51 -25Q50 -51 30 -77Z','#996273');
          pen(c,'M0 -87Q29 -74 29 -1Q47 1 60 -4Q59 -66 30 -85','#321431',1.9);
          hatch(c,34,-40,.02,5,4,18,'#996775c9');
          hatch(c,73,-58,.53,5,4,10,'#872441be');
        }
        c.restore();
      }
      plate(332,456,.054,1);plate(372,456,.086,0);plate(422,456,.119,2);
      plate(500,456,.174,0);plate(597,455,.235,1);plate(725,454,.33,2);
      plate(891,454,.491,1);plate(1130,454,1.10,0);
    });
    layer(.76,c=>{
      const mass=vert(c,248,805,'#43244a','#512547','#321534');
      silhouette(c,rand,[0,323,115,441,164,427,254,481,312,486,398,554,500,550,578,576,683,660,760,678,842,805,1003,904],920,14,mass);
      for(const [x,y,s] of [[104,444,.84],[192,472,.6],[279,502,.3],[481,556,.4],[550,587,.49],[613,613,.28],[740,720,.53]])parasol(c,rand,x,y,s,mass,'#743046');
      silhouette(c,rand,[972,935,1150,771,1229,723,1360,720,1475,647,1600,595],913,12,vert(c,597,842,'#a14152','#53214a'));
    });
    layer(1,c=>{
      const ink='#271533';
      path(c,'M0 920V120Q31 457 275 515Q560 579 764 783L1087 916Z',vert(c,320,914,'#38163a','#1f1233'));
      path(c,'M0 0H209Q115 37 92 99Q165 67 307 139Q346 143 395 136L431 84L451 81L411 139Q509 145 562 99L636 98Q558 109 530 141Q454 158 324 152Q210 121 165 129Q65 124 58 205Q48 283 148 498L6 588H0Z',ink);
      path(c,'M18 196Q37 221 82 218L78 227Q39 229 18 212Z',ink);
      for(const [x,y,s] of [[510,130,.68],[409,148,.8],[357,146,1.19],[222,119,1.3],[94,123,1.76],[75,229,.72]])parasol(c,rand,x,y,s,ink,'#462140');
      path(c,'M499 129Q513 116 515 104L533 93 521 104 514 121ZM532 125Q556 110 589 110L557 117Z',ink);
      path(c,'M112 108Q143 85 218 117L187 110 204 116Q164 100 112 108ZM256 133L307 144 367 143 308 142Z','#b95256ad');
      path(c,'M64 268Q64 324 117 435L87 389Q127 464 151 483Q77 397 64 268Z','#a14c56a5');
      grass(c,rand,20,586,x=>490+x*.34,53,ink);
      path(c,'M580 686Q893 873 1243 827Q1397 776 1600 671V914H482Z',ink);
      parasol(c,rand,1553,800,1.7,ink,'#702543');
      grass(c,rand,1267,1600,x=>832-(x-1267)*.32,65,ink);
    });
  };
  scenes.milk=({layer,rand,live=()=>{}})=>{
    layer(0,c=>{
      rect(c,0,0,1600,900,vert(c,0,512,'#209fe4',[.40,'#77dcf2'],'#faffea'));
      // Large broken silhouettes around a few clear expanses of blue.
      const white=linear(c,727,122,700,410,'#fffef8','#e0f7ff');
      path(c,'M-8 458V92Q68 63 128 111C182 105 206 125 226 141C252 66 302 58 329 66C373 27 460 79 456 138C481 115 507 141 508 169Q549 153 574 205Q599 206 613 225C682 174 785 223 791 290Q832 286 855 327Q912 318 947 383Q966 366 982 375Q1079 320 1157 337C1152 276 1235 256 1258 272C1282 230 1319 226 1348 239Q1349 198 1401 185Q1428 118 1517 110Q1564 58 1610 76V497Z',white);
      for(const [x,y,r] of [[252,105,20],[310,68,15],[451,101,33],[541,192,16],[693,212,37],[763,232,26],[833,301,15],[984,375,17],[1290,252,21],[1393,185,31],[1435,140,24],[1534,104,46]]){
        for(let i=0;i<12;i++){
          const k=r*(rand()**3*.35+.036);
          oval(c,x+r*(rand()*2-1),y+r*(rand()*2-1),k,k*.85,white);
        }
      }
      path(c,'M213 316Q303 238 448 259Q415 268 403 279Q506 245 541 265L491 274Q575 263 600 287Q645 285 675 324L617 318Q793 343 851 393L831 416H180ZM940 416Q951 377 1132 370L1108 378Q1180 349 1275 329Q1250 322 1213 330Q1384 252 1483 262L1417 273Q1500 247 1606 243V439H970Z','#c5e7f945');
      live(757,59,630,169,(b,t)=>{
        b.translate(42*Math.sin(t*.161),3*Math.sin(t*.152));
        path(b,'M838 203L1148 117 1229 98 1197 115 1269 96 1224 115 1290 106 1207 124Z','#ffffffc0');
        path(b,'M858 207L1161 137L1135 139 1200 126 1112 138ZM1034 135L1118 113 1115 118Z','#fafffda3');
        pen(b,'M1179 112L1196 106M1249 105L1275 96M1284 104L1297 101M1144 137L1169 133','#fefdf2eb',1.75);
      });
      glow(c,110,83,643,'#fffefc','#fffdf7c4','#fff5db00');
      birds(c,988,234,.55,'#60a8bcab');
    });
    layer(.09,c=>{
      silhouette(c,rand,[0,365,116,334,291,367,404,341,516,269,562,249,571,259,580,252,683,302,840,343,948,316,1100,376,1200,345,1286,361,1402,306,1488,337,1600,278],564,14,linear(c,176,372,1580,360,'#e3d7c8','#b4bed5','#7badd2'));
      silhouette(c,rand,[0,366,103,341,172,362,307,345,407,381,511,323,716,401,823,360,1019,381,1083,405,1134,361,1210,395,1295,383,1483,354,1600,336],550,25,linear(c,0,337,1530,380,'#f7dda8','#9fc9ce','#60a3bf'));
      glow(c,129,347,713,'#fffbd674','#ffebc500');
    });
    layer(.19,c=>{
      silhouette(c,rand,[0,335,211,363,413,389,538,362,663,394,754,382,878,393,968,422,1179,395,1311,426,1480,395,1600,378],493,13,linear(c,82,412,1589,436,'#c9c975','#7bb492','#378d99'));
      const hedge=linear(c,5,356,1447,446,'#c0bf48','#84af45','#36956a');
      for(let i=0;i<330;i++){
        const x=rand()*1600,y=413+18*Math.sin(x*.0032)-16*Math.cos(x*.0076);
        const r=4+rand()*26*(.6+.4*Math.sin(x*.006+.5));
        oval(c,x,y+7,r*.65,r,hedge);
      }
      path(c,'M0 400Q336 458 510 415Q740 359 1120 419Q1263 444 1612 375V604H0Z',hedge);
      path(c,'M0 416Q341 409 585 423Q1074 460 1610 398V648H0Z',linear(c,120,407,1600,413,'#efe641','#b5cf3c','#7fc648'));
      path(c,'M0 482Q996 420 1206 439L1436 441 1601 421V536L0 557Z','#60a354');
    });
    layer(.32,c=>{
      rect(c,0,462,1600,439,vert(c,452,855,'#89c548','#d1df40','#4ba330'));
      path(c,'M-8 463Q610 425 1200 458Q946 448 680 465L40 510Z','#ecf67d');
      // Pennants taper off around the far turn.
      const pennants=[[206,478,1.24,'#ff6c2c'],[385,471,.94,'#ffc838'],[521,462,.71,'#ffab25'],[635,456,.55,'#fffce6'],[726,453,.43,'#ff6526'],[793,451,.37,'#fffde8']];
      for(const [x,y,s] of pennants){
        path(c,`M${x-3} ${y}l${45*s} -1.5 -1 ${s*2} ${-42*s} 2Z`,'#61796158');
        at(c,x,y,s,s,-.064);
        path(c,'M-2 2L-1 -173H2V1Z','#678a80');
        c.restore();
      }
      // The poles stay rigid. A traveling fold lifts only the loose ends.
      live(180,228,673,195,(b,t)=>{
        for(const [x,y,s,col] of pennants){
          const phase=t*1.48+x*.021;
          const a=4*Math.sin(phase),h=6*Math.sin(phase-.96)+1.5*Math.cos(1.7*phase);
          at(b,x,y,s,s,-.064);
          b.globalAlpha=.72+x/3100;
          const d=`M0 -170C37 ${a-156} 42 ${a-183} 107 ${h-149}C52 ${a-160} 43 ${a-131} 0 -132Z`;
          path(b,d,col);
          pen(b,d,'#75523181',1.44);
          path(b,`M0 -170Q15 ${a-165} 37 ${a-167}L11 -162Z`,'#fff7bfce');
          path(b,`M0 -132L35 ${a-147} 24 ${a-140} 59 ${a-151} 25 ${a-135}Z`,'#953c301e');
          b.restore();
        }
      });
      glow(c,78,417,415,'#fff88982','#ffeb7900');
      for(let i=0;i<190;i++){
        const x=rand()*1600,y=461+rand()*262;
        oval(c,x,y,rand()*14+1,rand()*1.8+.3,rand()>.54?'#fffd9ba3':'#559e5a57');
      }
    });
    layer(.58,c=>{
      // Blue rubber track curling back towards the camera.
      path(c,'M1214 439C259 425 147 559 718 649Q1120 724 1610 903V473C1108 468 768 462 773 451Q794 439 1214 439Z',linear(c,866,427,913,837,'#90e9e1','#25b9d6','#196db1'));
      path(c,'M799 439C214 450 150 571 750 655C262 573 153 459 799 439M941 438C171 444 325 566 1027 640L1610 738V724L1015 633C323 551 197 450 941 438M855 442C394 474 869 527 1610 566V576C751 522 416 465 855 442M896 445Q450 464 1610 501V512Q449 457 896 445Z','#fffde2');
      path(c,'M1384 488L1522 497 1418 842 1166 760Z','#fff3ce50');
      path(c,'M413 551Q488 599 654 617L573 611 620 619ZM1340 617L1468 608 1427 616 1548 615ZM850 583L996 592 967 592Z','#087baf55');
      pen(c,'M1196 691L1479 741 M443 562Q535 611 734 633','#0e8ba5bc',2.1);
      hatch(c,1384,494,.08,16,7,55,'#fff6d28f');
      glow(c,402,452,574,'#fffeccc4','#ffed7100');
      // Wake and droplets grouped with the cartons on the finish line.
      oval(c,1126,510,243,15,'#08789c8c');
      path(c,'M627 503Q794 528 982 465Q958 480 912 493Q1029 466 1039 449C1104 481 1098 397 1102 405Q1107 459 1149 465Q1250 515 1324 380Q1312 429 1287 444Q1312 433 1332 416Q1324 441 1246 485Q1293 473 1300 471Q1268 521 972 503Q873 525 627 503Z','#fffdf4');
      for(let i=0;i<58;i++){
        const t=rand()*2-1, x=1112+t*182+rand()*114-57,y=493-(t>0?103:69)*rand()**1.5;
        oval(c,x,y,rand()*7+1,rand()*2.8+.7,'#fffffc',-t*.72);
      }
      path(c,'M915 503Q978 493 1040 492L1098 502 1024 510Z M1090 494L1218 477 1298 489 1175 501Z','#3989a593');
      pen(c,'M879 504Q957 493 993 496M1158 478L1216 474','#106d99',3.3);
      function carton(x,y,theta,body,shade,highlight,mark){
        at(c,x,y,1,1,theta);
        path(c,'M-49 -52L-49 -117 -26 -146 47 -146 25 -112V-5L-50 2Z',highlight);
        path(c,'M-49 -112L-26 -146 -29 -117Z',shade);
        path(c,'M-49 -114L26 -117 46 -102 46 -1 25 4 -49 0Z',body);
        path(c,'M25 -117L47 -104V0L25 4Z',shade);
        path(c,'M-49 -102L25 -101V-24L-49 -30Z','#fffff0');
        path(c,'M25 -101L47 -89V-27L25 -24Z','#f1dec0');
        path(c,'M-26 -146L45 -146 25 -116H-49Z',highlight);
        path(c,'M-49 -116L24 -118 46 -146 44 -127 47 -104 25 -115Z',shade);
        path(c,'M-27 -154H46V-145H-27Z','#fffce3');
        path(c,'M-13 -87C-14 -77 -30 -68 -29 -56C-25 -35 8 -41 2 -62Q0 -69 -13 -87Z',mark);
        path(c,'M-24 -64Q-27 -53 -17 -51Q-23 -57 -24 -64','#fff3bb');
        // Broad dark ink on the compressed side and a broken sunlit edge.
        path(c,'M-49 -36L-38 -34 -40 -26 -23 -24 4 -31 11 -26 25 -29 25 -22 -49 -29Z','#cda89666');
        path(c,'M28 -99L45 -92 45 -28 29 -25 36 -60Z','#93463b35');
        pen(c,'M-49 -116L-27 -154H46L45 -130L47 -104V0L25 4L-49 0V-116Z','#233250',3);
        path(c,'M19 -119L45 -149 21 -114L-49 -115ZM21 -114L25 -117 45 -104 26 -112 25 -10 23 -56Z','#1b2852');
        pen(c,'M-46 -101L25 -100 46 -89 M25 -24L46 -27','#221f4db8',1.7);
        pen(c,'M-49 -8L-49 -55M-48 -87L-48 -115 -26 -152H-7 M-3 -153L38 -153','#fffbd6',2.3);
        hatch(c,35,-86,.44,4,3.6,19,'#3d306494');
        hatch(c,30,-23,-.15,6,3,13,'#252756ab');
        hatch(c,-38,-140,-.04,6,4,13,'#fffbdf99');
        pen(c,'M-26 -16L-13 -14 M-12 -14L-1 -14 M20 -118L10 -128 M-28 -37L-19 -36 M-41 -108L-34 -112','#fefceda6',1.3);
        path(c,'M-42 -97L-46 -63 -46 -94Z M-25 -145L2 -144 -30 -140Z M-43 -21L-37 -20 -45 -10Z M-35 -19L-31 -19 -37 -14Z','#fffceb');
        pen(c,'M-13 -87C-14 -77 -30 -68 -29 -56C-25 -35 8 -41 2 -62Q0 -69 -13 -87Z','#213452ac',1.8);
        c.restore();
      }
      carton(1015,492,.335,'#25479e','#172b72','#448fe8','#005cc3');
      carton(1196,478,-.415,'#fb6f11','#ce4330','#ffaf21','#ff7b16');
      path(c,'M841 508Q921 499 934 486Q971 512 1045 502Q1010 494 1006 472Q1036 492 1065 491Q1137 490 1114 445Q1158 494 1228 463Q1198 488 1179 487Q1268 506 1379 489Q1307 512 1223 506L1291 519Q1204 514 1075 517L1114 513Q1013 519 841 508Z','#fffdf4');
      path(c,'M997 500L1081 505 1013 515ZM1160 490L1213 484 1196 489 1255 494 1182 496 1193 500ZM913 508L958 504 951 507 996 512Z','#5fc8e1');
      path(c,'M1313 424L1341 386 1320 423ZM795 485L874 459 848 471Z M1319 473L1343 461 1332 472Z','#fffdf6');
      pen(c,'M1134 494Q1157 505 1192 503M1255 489Q1306 478 1322 451M901 500L936 487M1156 510L1184 511 M1248 520L1283 519','#2287c17d',2.5);
      glints(c,rand,1094,500,382,61,56,41,1.9,'#fffdeaac');
      for(let i=0;i<28;i++){
        const x=rand()*254+973,y=441+rand()*67;
        oval(c,x,y,rand()*4+.6,rand()*3+1,'#fffef4');
      }
    });
    layer(.76,c=>{
      path(c,'M-5 453Q241 558 659 624Q1063 712 1610 852V910H-4Z',vert(c,432,790,'#218679','#08577b'));
      const edge=x=>471+.24*x;
      grass(c,rand,0,1601,edge,21,'#267d64');
      path(c,'M-3 467L1605 853 1604 906H0Z','#186e6c');
    });
    layer(1,c=>{
      const bank=vert(c,521,900,'#074c68','#152e5a');
      const edge=x=>500+.17*x+.000069*x*x+Math.sin(x*.011)*9;
      grass(c,rand,0,1563,edge,57,bank);
      const d=new Path2D();d.moveTo(0,900);
      for(let x=0;x<1608;x+=4)d.lineTo(x,edge(x));
      d.lineTo(1604,911);d.closePath();path(c,d,bank);
      for(let i=0;i<38;i++){
        const x=rand()*1580,y=edge(x),k=.34+rand();
        at(c,x,y+5,k,k,rand()*.62-.26);
        path(c,'M0 6Q2 -23 19 -79Q4 -19 3 6M14 -59Q10 -78 25 -94Q29 -81 14 -59M7 -29Q14 -49 42 -50Q34 -42 7 -29','#164d65');
        if(i%5===1)oval(c,22,-86,3.1,9,'#fcde72',.55);
        c.restore();
      }
      path(c,'M1160 903Q1299 829 1610 800V906Z','#083d60');
      grass(c,rand,1280,1602,x=>848-(x-1280)*.11,64,'#083d60');
    });
  };
})();

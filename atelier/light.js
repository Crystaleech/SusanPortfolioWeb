// Galleries at closing time. All distances (including the opening camera) are
// expressed in the coordinates of the same 1600 × 900 plate.
(()=>{
'use strict';
const tau=Math.PI*2;
const shape=(c,fill,d,stroke,w=1)=>{
  const p=typeof d==='string'?new Path2D(d):d;
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
};
const line=(c,col,w,d)=>shape(c,null,d,col,w);
const box=(c,k,...v)=>{c.fillStyle=k;c.fillRect(...v)};
function oval(c,k,x,y,a,b=a,r=0){
  c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fill();
}
const color=(g,v)=>{v.forEach((s,i)=>Array.isArray(s)?g.addColorStop(...s):g.addColorStop(i/(v.length-1),s));return g};
const wash=(c,x,y,X,Y,...v)=>color(c.createLinearGradient(x,y,X,Y),v);
const glow=(c,x,y,r,...v)=>color(c.createRadialGradient(x,y,0,x,y,r),v);
const pose=(c,x,y,s,fn)=>{c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()};
const sheen=(c,x,y,r,k)=>{c.save();c.translate(x,y);c.scale(r,r);shape(c,k,'M0-1Q.04-.04.66 0Q.05.055 0 1Q-.05.055-.66 0Q-.05-.04 0-1');c.restore()};
const arc=(c,x,y,r,a,b,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()};
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=(x,a,b)=>{const p=clamp((x-a)/(b-a));return p*p*(3-2*p)};
const seed=()=>{let n=213491;return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)};
// The cobalt motif wraps under the glaze. The branches and sprigs follow the belly.
function sprig(c,x,y,k,r,s){
  c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
  shape(c,k,'M-1 1Q-7-14 2-37Q9-20-1 1');c.restore();
}
function vessel(c){
  const dark='#163445',lineblue='#124368',gold='#b5803e',rim='#ffe89f';
  // Porcelain foot and its contact shadow
  oval(c,'#321e29ad',-9,1,86,10);oval(c,'#1c2531',0,0,65,6);
  shape(c,wash(c,-64,0,67,0,'#2c4f63','#628e92','#e1ebd7','#fff1c6'),'M-62-23H59L65-4Q57 5 0 5T-64-4Z',dark,2);
  line(c,gold,2.6,'M-64-4Q-12 7 64-4');
  // Loop handle, with an inner bevel catching the blue of the skylight.
  const loop='M-79-121C-161-181-198-48-87-48L-82-67C-162-62-144-145-91-99Z';
  shape(c,wash(c,-151,-145,-94,-60,'#92cae4','#366678','#14394a','#9cc5bc'),loop,dark,2.6);
  line(c,'#c6e7eb',3,'M-138-87Q-152-132-113-134L-100-132');
  line(c,'#9a944f',2,'M-94-52C-164-53-170-145-103-131');
  line(c,'#ece8bb',2.3,'M-108-120Q-141-120-126-90Q-117-74-93-71');
  // Tapered lip, slightly fluted at its tip.
  shape(c,wash(c,86,-78,156,-126,'#326680','#83a8ae','#f4edce','#fff5d2'),
    'M79-85C121-84 119-125 145-132L173-135Q152-128 146-103C137-71 114-50 92-48Z',dark,2.3);
  shape(c,'#366c84','M87-74Q110-68 136-107Q121-74 92-57Z');
  line(c,'#fffbe3',4,'M108-87C126-98 125-121 148-130');
  oval(c,gold,158,-134,18,4,-.16);oval(c,dark,158,-134,13,2.4,-.15);
  line(c,rim,2.1,'M143-134L166-138L175-136');
  line(c,lineblue,2,'M135-118Q143-113 151-117M133-113Q141-109 149-112');
  const pear='M-58-139C-62-122-113-115-111-68C-109-26-62-11-43-11Q-3-5 44-11C89-19 116-49 107-88C100-118 60-125 57-140Z';
  shape(c,glow(c,60,-118,178,'#fffce0',[.31,'#fff0c2'],[.61,'#c4e4da'],[.81,'#669aab'],'#315272'),pear,dark,2.3);
  c.save();c.clip(new Path2D(pear));
  shape(c,'#27537741','M-111-115Q-86-8 67-23L27 0H-129Z');
  shape(c,'#ffffe9aa','M38-128Q80-123 92-98Q65-117 27-113Z');
  // Blue mountain washes on white clay.
  shape(c,'#568d997e','M-120-55L-86-79L-72-71L-62-77L-27-47L-4-66L17-46L55-81L74-69L90-91L117-65V-15H-120Z');
  shape(c,'#285479b3','M-114-69L-97-70L-79-49L-70-60L-30-33L-3-36L25-29L49-51L62-50L95-81L114-77V0H-115Z');
  shape(c,'#15476d','M-113-52Q-72-39-45-43L-57-38L19-24L70-46L112-50V-19Q0 4-117-22Z');
  for(let i=0;i<12;i++)oval(c,i%2?'#ccdbba':'#6b9ca5',-56+i*10,-37+(i%4)*4,3+i%7,.8);
  // Bamboo, one side only. Keep the right shoulder open to the light.
  line(c,'#235369',2.7,'M-101-27Q-75-71-71-123M-81-67Q-71-86-46-91M-78-79L-93-102M-75-99L-47-117');
  for(const [x,y,r,s] of [[-64,-105,.78,.75],[-52,-91,1.7,.58],[-47,-91,2.5,.65],[-93,-102,-.39,.87],[-92,-99,-.9,.53],[-72,-104,-.37,1],[-79,-63,.98,.64],[-80,-63,1.71,.8],[-75,-81,-.22,.79],[-59,-89,.21,.47]])sprig(c,x,y,lineblue,r,s);
  shape(c,'#245575','M-24-91Q-1-95 13-80Q18-91 48-103Q26-90 17-71Q-1-88-24-91M27-67Q35-69 42-63Q46-70 58-71L43-58Z');
  oval(c,'#e4a445',65,-88,10);oval(c,'#ffd982',67,-90,7);
  // Wheel marks and two broken gold bands
  line(c,'#e3b067',2.5,'M-93-28Q-29-6 91-32M-86-112Q-12-94 88-113');
  line(c,'#3c6573',1.4,'M-82-108Q-8-91 88-110M-67-19Q0-6 77-22');
  shape(c,'#fff1b658','M21-160L60-160L-36-3L-72-2Z');
  line(c,'#fffacd',3,'M93-107Q118-80 96-51M88-42L77-33');
  oval(c,'#fffef1',78,-101,9,3,.38);
  oval(c,'#fffde5',91,-92,2.7);
  c.restore();
  shape(c,wash(c,-65,-135,61,-140,'#134168','#467689','#baccba','#fffada'),'M-59-149L62-149L59-130Q1-116-57-129Z',dark,2);
  line(c,gold,2.4,'M-57-131Q-4-121 59-131');
  shape(c,wash(c,-66,-149,51,-147,'#365976','#7db3be','#e5ecce','#ffedbb'),
    'M-67-142Q-59-152-42-153Q-26-154-11-164L9-164Q28-155 43-154Q61-152 66-142C44-134-39-134-67-142',dark,2.3);
  line(c,rim,3,'M-65-144Q-4-134 64-144M19-159Q28-155 48-154L58-151');
  oval(c,'#224b66',0,-167,13,10);oval(c,'#50788a',2,-170,10,6);oval(c,'#ffefb3',6,-173,5,2.5,.58);
  line(c,gold,2,'M-11-161H11');
}
function gallery({layer,live,rand=seed()}){
  // Distance: a blue hour skyline through the fanlight
  layer(.045,c=>{
    box(c,wash(c,860,0,990,593,'#15264d','#286185','#68bccc','#efdba9'),0,0,1600,900);
    for(let i=0;i<105;i++){
      oval(c,'#c3f6ffaa',rand()*1600,rand()*370,.4+rand()*.95);
    }
    const haze=glow(c,975,304,343,'#b5fdffa4','#88d8ff3e','#82dfff00');
    box(c,haze,588,0,780,600);
    shape(c,'#b4deeb53','M600 360Q787 316 834 326Q890 281 926 307Q978 257 1003 297Q1054 292 1065 302L1133 309L1091 312L940 318L1009 322L937 331Z');
    shape(c,'#587e9b8c','M450 429L669 317L700 320L760 296L809 346L846 355L860 358L919 334L973 357L1065 297L1155 416L1360 313L1428 363L1610 230V671H400Z');
    shape(c,'#355a77ba','M530 490L742 366L767 383L783 381L844 413L913 399L966 423L1027 390L1110 422L1236 385L1316 403L1471 332L1600 370V700H530Z');
    for(const [x,y,w] of [[766,432,124],[941,469,160],[813,421,101],[958,407,88],[1080,386,147],[1215,423,80],[1327,412,111]]){
      box(c,'#2d4b6c',x,y,w,96);
      shape(c,'#253d5b','M'+(x-8)+' '+y+'l'+(w*.48)+' -23  '+(w*.52+16)+' 23Z');
      for(let j=0;j<3;j++)box(c,'#f5c786b5',x+12+j*17,y+7,6,12);
    }
  });
  layer(.13,c=>{
    const window='M760 542V296A270 270 0 0 1 1300 296V542Z';
    const wall=new Path2D('M0 0H1600V900H0Z'+window);
    c.fillStyle=wash(c,0,0,0,630,'#0c182c','#223454','#334667','#14253f');c.fill(wall,'evenodd');
    c.save();c.clip(new Path2D(window));
    for(let i=0;i<13;i++){
      const f=Math.PI*i/12;
      line(c,'#283e58',i%3===0?6:2.6,'M1030 297L'+(1030+275*Math.cos(f))+' '+(297-275*Math.sin(f)));
    }
    for(const r of [88,95,219,229,261])arc(c,1030,296,r,Math.PI,tau,'#253950',r===219?6:3);
    for(let i=0;i<=10;i++){
      const x=760+54*i;
      box(c,'#283d55',x-2,296,i%2===0?6:2,246);
      box(c,'#cce8ca75',x+3,301,1.4,233);
    }
    for(const y of [288,302,433,441,516])box(c,'#253950',745,y,600,y===288?9:4);
    c.restore();
    for(const r of [272,283,303,311])arc(c,1030,296,r,Math.PI,tau,r===303?'#4c6680':'#192e4d',r===283?18:5);
    for(const x of [728,1306]){
      box(c,'#1a2d4a',x,279,25,267);
      box(c,'#62819a',x+11,291,2.5,251);
      box(c,'#314866',x-8,270,41,24);
      box(c,'#526988',x-10,280,45,4);
    }
    box(c,'#0d192f',0,532,1600,87);
    box(c,'#40526a',0,526,1600,7);
    for(let i=0;i<40;i++)box(c,'#152c45',i*47,484,4,44);
    box(c,'#20304b',0,480,1600,5);box(c,'#7d958f',0,479,1600,1.3);
    box(c,wash(c,0,576,0,900,'#496179','#203a59','#17243e','#0c1429'),0,576,1600,345);
    shape(c,'#72d2ef3b','M991 577H1242L1477 900H334Z');
    for(const y of [582,591,607,633,674,749,882])box(c,'#13223980',0,y,1600,2);
    for(let i=-7;i<=7;i++)line(c,'#1b2842a0',2,'M'+(995+i*78)+' 576L'+(963+i*300)+' 900');
  });
  // Receding colonnade, wall paintings, display cases
  layer(.245,c=>{
    function wing(flip){
      c.save();c.translate(1030,0);if(flip)c.scale(-1,1);
      for(const [x,y,s] of [[-364,527,.52],[-528,533,.77],[-773,545,1.14],[-1128,570,1.68]]){
        pose(c,x,y,s,()=>{
          box(c,wash(c,-330,0,0,0,'#111c36','#29405b','#101e38'),-330,-770,310,859);
          box(c,'#0a1730',-274,-453,181,275);
          box(c,'#506175',-274,-454,177,3);
          box(c,wash(c,0,-433,0,-189,'#242d4b','#715672','#182939'),-262,-437,157,246);
          oval(c,'#d9885e',-197,-353,26);
          shape(c,'#17314c','M-262-251L-223-313L-216-305L-184-320L-160-290L-105-361V-189H-262Z');
          shape(c,'#121c36','M-262-209L-155-270L-136-306L-105-284V-189H-262Z');
          box(c,'#08152a',-84,-104,483,20);
          box(c,'#253750',-82,-102,470,6);
          box(c,wash(c,-57,0,36,0,'#101d36','#182f4d','#243654','#446278'),-57,-1012,83,1100);
          box(c,'#7b947d',22,-912,3,940);box(c,'#1c3146',-41,-1000,6,1032);
          for(const [y,w,h,col] of [[-374,105,27,'#263b52'],[-360,120,5,'#607485'],[12,103,17,'#334960'],[27,121,13,'#14223b'],[40,113,43,'#24364b'],[81,135,17,'#111e35']]){
            box(c,col,-17-w/2,y,w,h);box(c,'#829790',w/2-25,y,8,h);
          }
        });
      }
      c.restore();
    }
    wing(false);wing(true);
    const display=(x,y,s)=>{
      pose(c,x,y,s,()=>{
        box(c,'#192b41',-61,-80,122,80);
        box(c,'#354e65',-64,-82,128,6);
        shape(c,'#131f30','M-6-148H6Q0-139 12-126C38-100 9-94 15-83H-14C-10-101-32-100-14-125Q0-138-6-148');
        box(c,'#86c3d714',-59,-168,118,85);
        line(c,'#b8eeff88',1.6,'M-60-84V-169H60V-84M26-169L-20-83');
        line(c,'#9fd5e0',1.3,'M-61-82H18');
      });
    };
    display(684,633,1.25);display(793,591,.66);display(1324,600,.72);display(1515,660,1.36);
    box(c,glow(c,1010,502,548,'#a5edffd1','#66c7ec5c','#6991c800'),450,0,1120,858);
    box(c,wash(c,150,0,830,0,'#090f24ce','#0a1736a5','#16234200'),0,0,966,900);
  });
  // The beam, plinth and vessel share a plane so the foot never slips.
  layer(.48,c=>{
    const beam=wash(c,1228,-5,1045,590,'#ffedb250','#ffe08e5c','#ffd4699e','#ffc269bf');
    shape(c,beam,'M1250-16H1366L1343 627Q1168 686 873 626Z');
    shape(c,wash(c,1051,558,1302,0,'#ffe4b053','#fff6ce18'),'M1306-3H1334L1224 627H1001Z');
    for(let i=0;i<32;i++){
      const x=rand();
      shape(c,'#fff3af0d','M'+(1250+x*113)+' -6L'+(895+x*447)+' 626l'+(5+rand()*19)+' 0Z');
    }
    box(c,glow(c,1112,523,382,'#ffea9cfa','#ffcc7399','#ffbe4834','#ffe24a00'),696,0,840,900);
    // Lacquered plinth, gilt seams and reflected light. Its visible right edge
    // recedes to the same vanishing point as the edge of the gallery floor.
    shape(c,wash(c,860,690,1320,676,'#0e152d','#6a3e3b','#35263a','#172037'),'M852 671L1279 687L1283 900H848Z');
    shape(c,wash(c,1273,716,1407,750,'#1a1930','#372237','#12192e'),'M1277 673L1401 614L1404 900H1277Z');
    shape(c,'#191832','M828 647L1294 663L1414 613V644L1292 701L828 677Z');
    shape(c,'#b97239','M830 663L1291 685L1412 630V635L1294 691L830 671Z');
    line(c,'#fad387',2,'M854 666L1293 686L1413 632M1276 705L1275 898');
    shape(c,wash(c,1044,575,1057,683,'#846146','#ffc978','#d58343','#4d3035'),'M829 647L887 590L1327 593L1414 614L1294 667Z','#422032',3);
    line(c,'#ffedb1',3,'M834 644L1294 663L1411 614M885 590L1327 593');
    shape(c,'#442234','M891 633L922 598L1288 599L1345 619L1256 649Z');
    oval(c,'#cf6b40',1099,621,187,21);
    oval(c,'#f6b262',1099,618,185,20);
    oval(c,'#713239',1099,612,167,23);
    oval(c,'#b75139',1099,608,168,22);
    oval(c,'#dc7043',1099,606,167,21);
    oval(c,'#542539b5',1041,608,106,14);
    line(c,'#d0985d',2,'M875 898L876 706L1252 724L1252 902M881 900L882 713L1245 731L1245 900');
    shape(c,'#1a1d2a','M1001 741L1131 747L1131 800L1000 795Z','#bf8650',2);
    for(const [x,w,y] of [[1028,73,758],[1017,92,770],[1032,63,781]])line(c,'#c09053',2,'M'+x+' '+y+'l'+w+' '+w*.046);
    box(c,wash(c,925,698,1190,888,'#11163770','#14112e00'),885,722,340,178);
    pose(c,1100,608,1.23,()=>vessel(c));
    // Fine scratches in the glass are only visible where it catches the light.
    line(c,'#ecffff91',1.6,'M858 635L865 327L1315 312L1316 656M865 327L928 311L1380 299L1315 312M1380 299L1390 613');
    line(c,'#fdf7d995',2,'M869 331L933 329M1316 314L1317 365M858 631V571M1383 308L1381 398');
    line(c,'#c0f1ff6e',1.2,'M928 311V374M928 484L925 596');
    shape(c,'#fffffb13','M884 327L1010 322L859 541L860 457ZM1030 322L1048 321L859 600L859 573ZM1227 316L1305 313L1151 537Z');
    shape(c,'#e2f8ff12','M1316 316L1380 299L1390 609L1317 643Z');
    shape(c,'#ffe9be3d','M1338 310L1350 306L1316 463L1316 385Z');
    box(c,glow(c,1236,445,156,'#fff1b657','#fff5dd00'),1078,280,319,334);
    const specks=Array.from({length:97},()=>[rand(),rand(),rand(),rand()]);
    live(645,0,853,695,(c,t)=>{
      for(const [a,b,f,d] of specks){
        const y=((b+1-t*(.009+f*.021)%1)%1)*647;
        const x=1262-y*.57+a*(86+y*.53)+Math.sin(t*.72+d*31)*13;
        c.globalAlpha=(.5+.44*Math.sin(t*1.55+f*33))*Math.min(1,y/89,(646-y)/45);
        if(y<390||x<960||x>1251)oval(c,'#fffcd4',x,y,.55+1.6*d);
      }
      c.globalAlpha=1;
      for(const [x,y,r,o] of [[1315,313,14,2],[1107,394,10,0],[864,328,11,4],[1266,441,9,1]]){
        const k=(.5+.5*Math.sin(o*3+t*.97))**4;
        sheen(c,x,y,r*(.2+k),'#fffce7');
        oval(c,glow(c,x,y,29,'#fff8b241','#fff2aa00'),x,y,22*k);
      }
    });
  });
  // Velvet barrier in the foreground; the diagonal keeps the frame open on the left.
  layer(.82,c=>{
    box(c,wash(c,0,642,0,900,'#040c2200','#0c132550','#080e20cc'),0,642,1600,258);
    const post=(x,y,s)=>pose(c,x,y,s,()=>{
      const brass=wash(c,-22,0,22,0,'#4a2b36','#c47644','#482739','#211e30','#fac777');
      shape(c,brass,'M-15 0H15L13 35L19 54L10 117L14 219L36 276H-36L-13 220L-10 117L-20 54L-13 35Z','#111728',3);
      oval(c,'#131830',0,7,27,10);oval(c,'#c5824b',0,1,26,8);
      oval(c,glow(c,14,-42,55,'#fff8b4','#d69952','#643a34','#17192c','#322138'),0,-28,31);
      oval(c,'#ffda8a',13,-44,10,4,.7);oval(c,'#1a1e30',0,-15,24,10);
      oval(c,brass,0,55,23,10);
    });
    for(const d of ['M-74 401Q187 1065 671 724','M677 723Q1039 1118 1530 623']){
      line(c,'#091328',29,d);line(c,'#5c2038',21,d);c.save();c.translate(0,-7);line(c,'#a94443',3,d);c.restore();
    }
    post(679,726,1.06);post(1539,625,1.58);
    shape(c,wash(c,0,0,365,0,'#060d1c','#0e1b36','#10233ccd'),'M0 0H196L163 27L156 70L116 100L117 575L171 606L172 668L205 683L219 900H0Z');
    line(c,'#425775',2,'M114 97L111 572L161 603M0 668L170 667');
    box(c,wash(c,0,0,0,890,'#0a101c8a','#0c123000','#14102c00','#0207135c'),0,0,1600,900);
  });
}
// The record keeps the camera locked. Cache the glass and beam as a small
// repaint area between the gallery and the nearer velvet barrier.
const canvas=document.getElementById('light-cover');
if(canvas){
  canvas.paintVessel=vessel;
  const c=canvas.getContext('2d');
  const sx=canvas.width/1600,sy=canvas.height/900;
  const front=new Path2D('M865 328L1314 313L1315 646L859 632Z');
  const side=new Path2D('M1317 313L1379 300L1388 612L1318 645Z');
  function reflection(t){
    // The glint breaks at the edge of the cabinet. The narrower right
    // pane reflects the same skylight at a different angle.
    const tilt=Math.sin((t-9.6)*.54);
    const x=1198+108*tilt;
    c.save();c.clip(front);
    const light=wash(c,x-65,317,x+49,374,'#fbffff00','#fffac523','#feffd000');
    box(c,light,858,310,460,347);
    line(c,'#fff8d52c',2.7,'M'+(x+19)+' 307l-173 347');
    line(c,'#d9f9ff17',12,'M'+(x+34)+' 307l-173 347');
    c.restore();
    c.save();c.clip(side);
    line(c,'#fff6cb24',15,'M'+(1367-20*tilt)+' 300l-34 333');
    c.restore();
  }
  let redraw,foreground;
  c.scale(sx,sy);
  gallery({
    layer(depth,draw){
      c.save();draw(c);c.restore();
      if(foreground){foreground.save();draw(foreground);foreground.restore()}
    },
    live(x,y,w,h,draw){
      const left=Math.floor(x*sx),top=Math.floor(y*sy);
      const patch=()=>{
        const cell=document.createElement('canvas');
        cell.width=Math.ceil(w*sx);cell.height=Math.ceil(h*sy);
        return cell.getContext('2d');
      };
      const wall=patch();
      wall.drawImage(canvas,-left,-top);
      foreground=patch();foreground.setTransform(sx,0,0,sy,-left,-top);
      redraw=(time,moving)=>{
        c.save();c.resetTransform();c.drawImage(wall.canvas,left,top);
        c.scale(sx,sy);draw(c,time);
        if(moving)reflection(time);
        c.resetTransform();c.drawImage(foreground.canvas,left,top);c.restore();
      };
    }
  });
  const quiet=matchMedia('(prefers-reduced-motion:reduce)');
  let visible=false,request=0,previous=0,time=9.6;
  redraw(time,false);
  function animate(now){
    if(!previous||now-previous>=1000/30-1){
      if(previous)time+=Math.min(.1,(now-previous)/1000);
      previous=now;
      redraw(time,true);
    }
    request=requestAnimationFrame(animate);
  }
  function update(){
    cancelAnimationFrame(request);
    previous=0;
    if(quiet.matches)redraw(9.6,false);
    else if(visible&&!document.hidden)request=requestAnimationFrame(animate);
  }
  new IntersectionObserver(entries=>{
    visible=entries[entries.length-1].isIntersecting;update();
  }).observe(canvas);
  quiet.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
  addEventListener('pagehide',()=>cancelAnimationFrame(request));
  addEventListener('pageshow',update);
}
if(window.PocketScenes)window.PocketScenes.zhuguang=gallery;
if(!window.PocketIntros)return;

// Pass through the actual opening in the ward; the pool of light behind it
// belongs to the gallery from the first frame onward.
window.PocketIntros.zhuguang=({pan})=>{
  const keyhole='M-51 74A124 124 0 1 1 51 74L99 250Q0 264-99 250Z';
  const ward=new Path2D(keyhole);ward.rect(-1350,-1280,2700,2560);
  function escutcheon(c,t){
    const turn=ease(t,.105,.167),pull=ease(t,.152,.359);
    c.save();c.translate(800,423+27*pull);c.scale(1+pull**3*13,1+pull**3*13);
    c.rotate(-.065*(1-pull));
    c.fillStyle=glow(c,0,16,726,'#384452','#22263d','#0a1021','#070e1b');
    c.fill(ward,'evenodd');
    c.clip(ward,'evenodd');
    const brass=wash(c,-280,-235,190,322,'#1e2c43','#976340','#ffda8b','#704032','#182139','#cc8544');
    line(c,brass,17,keyhole);
    line(c,'#ffe7ad',3,keyhole);
    line(c,'#050f20',8,'M-61 83L-110 257Q-18 269 92 261');
    c.rotate(turn*Math.PI*.5);
    for(const [r,w,k] of [[280,22,'#0a1728'],[291,2,'#ffe397'],[266,8,brass],[240,2,'#905239'],[338,3,brass],[342,1,'#edd293']])
      arc(c,0,0,r,0,tau,k,w);
    for(let i=0;i<4;i++){
      c.rotate(tau/4);
      arc(c,0,0,317,.074,1.48,brass,6);
      sheen(c,0,-315,23,brass);
      oval(c,brass,0,-268,11);line(c,'#182139',4,'M-6-264L6-272');
      for(let j=0;j<12;j++){
        c.rotate(Math.PI/24);box(c,'#efae6361',-1,-263,2,j%3?7:15);
      }
      c.rotate(-Math.PI/2);
    }
    c.restore();
  }
  return(c,t)=>{
    const push=ease(t,.059,.366),sway=ease(t,.239,.596),retreat=ease(t,.542,.923);
    const x=818+124*push+169*sway-311*retreat;
    const y=401+62*push+43*sway-56*retreat;
    const zoom=1.63+1.22*push-.61*sway-1.24*retreat;
    pan(c,x,y,zoom,(1-retreat)*(40-62*sway),11*(1-retreat));
    // Shadows moving across the stationary display, projected from two depths.
    const light=ease(t,.395,.606);
    if(t<.64){
      c.save();c.globalAlpha=1-light;
      box(c,'#0316349a',0,0,1600,900);
      c.globalCompositeOperation='color';box(c,'#1b4774be',0,0,1600,900);
      c.restore();
    }
    if(t>.206&&t<.615){
      c.save();c.translate(2230-ease(t,.231,.573)*3200,0);c.transform(1,0,-.21,1,0,0);
      box(c,wash(c,-375,0,140,0,'#06122500','#071327cf','#050f23','#071328cc','#06112700'),-375,-10,515,950);
      box(c,'#dab26932',-35,0,8,940);box(c,'#ffdd9342',-13,0,2,930);
      c.restore();
    }
    if(t<.36)escutcheon(c,t);
    if(t>.41&&t<.68){
      c.save();c.translate(800+208*Math.sin((t-.57)*8),371);
      c.globalAlpha=Math.sin((t-.41)*Math.PI/.27)**2;
      c.globalCompositeOperation='screen';
      oval(c,glow(c,0,0,740,'#fff2be92','#ffba4342','#fcb85200'),0,0,740);
      c.restore();
    }
  };
};
})();

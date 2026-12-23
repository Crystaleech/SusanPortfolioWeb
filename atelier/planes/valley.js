// A summer ridge, cels painted from the horizon out toward the viewer.
// Shapes are handmade in 1600 x 900 paper space. Only the leaves, flag and clouds move.
(() => {
  const scenes=window.PocketScenes ||= {};
  const night='#122e43',cream='#fff4ce';
  const fill=(c,k,d,w=0,o=night)=>{const p=new Path2D(d);c.fillStyle=k;c.fill(p);if(w)line(c,o,w,p)};
  const line=(c,k,w,d)=>{c.strokeStyle=k;c.lineWidth=w;c.stroke(typeof d==='string'?new Path2D(d):d)};
  function oval(c,k,x,y,w,h=w,t=0){c.beginPath();c.ellipse(x,y,w,h,t,0,Math.PI*2);c.fillStyle=k;c.fill()}
  const band=(c,k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
  const at=(c,x,y,s,a,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);f();c.restore()};
  const ramp=(g,k)=>{k.forEach((v,i)=>g.addColorStop(i/(k.length-1),v));return g};
  const wash=(c,y1,y2,...k)=>ramp(c.createLinearGradient(0,y1,0,y2),k);
  const light=(c,x,y,r,...k)=>ramp(c.createRadialGradient(x,y,0,x,y,r),k);
  function brush(c,k,x,y,w,h,angle=0){
    at(c,x,y,1,angle,()=>{c.scale(w/100,h);
      fill(c,k,'M0 0L19 -.35L10 -.49L47 -.52L91 -.29L83 -.21L100 0L69 .25L80 .32L65 .38L43 .2L18 .5L33 .22Z')});
  }
  function bird(c,x,y,s,a,k=night){
    at(c,x,y,s,a,()=>fill(c,k,'M-25 -5Q-11 -9 0 1Q7 -11 26 -10Q10 -7 1 6L-2 5Q-9 -4 -25 -5Z'));
  }
  // Irregular serration sits on the ridge, avoiding a straight cut between fields.
  function ridge(c,r,pts,k,b,h){
    c.beginPath();c.moveTo(pts[0],b);
    for(let j=2;j<pts.length;j+=2){
      const x0=pts[j-2],x1=pts[j],y0=pts[j-1],y1=pts[j+1];
      for(let x=x0;x<x1;x+=1+r()*4)c.lineTo(x,y0+(y1-y0)*(x-x0)/(x1-x0)-h*(.3*r()+.7*r()**2));
    }
    c.lineTo(pts.at(-2),b);c.closePath();c.fillStyle=k;c.fill();
  }
  function bough(c,r,x,y,s,a,k,lit,n=6){
    at(c,x,y,s,a,()=>{
      fill(c,k,'M-13 55Q37 -12 210 -13C113 -7 49 6 -2 60Z');
      for(let i=0;i<n;i++){
        const x=23+163*i/n,y=30-.39*x+.00081*x*x;
        const top=i%3===1?-1:1;
        const q=top*(.5+r()*.86),z=.52+r()*.55;
        at(c,x,y,z,q,()=>{
          fill(c,k,'M0 0Q37 -31 79 -5L69 -4L91 4Q55 7 46 14L49 9Q21 21 0 0');
          fill(c,lit,'M0 0Q30 -16 56 -11L76 -5L45 -6L58 -2L20 -3Z');
        });
      }
    });
  }
  function meadow(c,r,x,y,w,n,k,z){
    for(let i=0;i<n;i++){
      let a=r()*w+x, b=typeof y==='function'?y(a):y;
      let h=(4+r()**3*58)*z;
      at(c,a,b,h*.032,r()*.74-.33,()=>fill(c,k,
        'M-2 3L-15 -17L-4 -8Q-3 -25 -11 -32L-2 -24L3 -3Q4 -24 12 -29L5 -9L18 -19L5 2Z'));
    }
  }
  function flowers(c,r,x,y,w,h,z,k,palette){
    for(let i=0;i<38;i++){
      let a=x+r()*w,b=y+r()*h,d=(r()**2+.2)*z;
      at(c,a,b,d,r()*.9-.67,()=>{
        line(c,k,1.7,'M0 24Q1 11 0 0');
        fill(c,k,'M1 15Q6 4 15 6L1 17 M0 21L-10 14L0 17');
        let paint=palette[i%palette.length];
        fill(c,paint,'M0 4Q-7 4 -7 -2Q-5 -5 -2 -2Q-1 -8 3 -6Q6 -4 4 -1Q9 -4 9 0Q7 4 0 4');
        oval(c,'#ffbf3f',0,1,2.4,1.25);
      });
    }
  }
  function cloud(c,r,x,y,s,k){
    at(c,x,y,s,0,()=>{
      const p='M-331 9L-215 -3Q-200 -36 -163 -31Q-142 -94 -71 -73Q-66 -110 -46 -115Q-60 -147 -12 -165Q31 -178 56 -155Q87 -166 103 -126Q170 -141 183 -89Q209 -89 223 -64Q255 -63 267 -29Q318 -42 331 5L397 20L254 18L182 30L62 24L-51 16L-210 21Z';
      fill(c,k,p);
      for(let i=0;i<47;i++){
        let t=r()*Math.PI*2;
        const u=Math.sin(t),v=Math.cos(t);
        oval(c,k,16+u*80,-116+v*46,r()**2*18+2);
        if(i%4===0)oval(c,k,-104+u*60,-53+v*33,1.5+r()*5);
      }
      brush(c,k,-427,16,211,5,-.035);brush(c,k,-214,37,335,9,.018);
      brush(c,k,221,-8,200,4,.04);
    });
  }
  window.AtelierAir={ridge,bough,bird,meadow,flowers,wash,light,brush,oval,band,fill,line,at,cloud};
  function van(c){
    // Sunlit edge along a little travelling game studio. All wheel contacts are on the same cel.
    const red='#c9412c',gold='#f5a041',shadow='#162d45',glass='#23606a';
    fill(c,'#263e43ad','M-328 -20L132 -34L367 15L205 34L-89 27L-188 21L-289 11Z');
    brush(c,'#19394d',-180,11,472,17);
    for(const x of [-136,131]){
      oval(c,night,x,-30,44,46);oval(c,'#244450',x,-30,35,35);
      oval(c,cream,x,-30,22);oval(c,'#b1bc9a',x,-32,16);oval(c,shadow,x,-30,8);
      line(c,'#51716b',3,`M${x-31} -18q12 27 41 22`);
    }
    fill(c,'#fff2c2','M-252 -62L-252 -120L-224 -143L-201 -211Q-199 -229 -163 -232L135 -234Q203 -235 207 -200L214 -61L180 -44Q173 -97 128 -93Q80 -93 77 -37L-83 -37Q-91 -102 -141 -94Q-187 -91 -188 -40L-232 -43Z',5);
    fill(c,'#efa968','M-244 -99L-174 -110L207 -118L215 -64L178 -45Q164 -103 119 -93L96 -85L78 -40L-80 -40Q-90 -89 -133 -91Q-182 -95 -189 -47H-228Z');
    fill(c,'#eb5030','M-247 -95L-173 -105L211 -112L210 -54L181 -49Q165 -104 122 -96Q85 -88 76 -47L-80 -43Q-96 -109 -151 -94Q-186 -83 -190 -45L-248 -50Z',2.8);
    fill(c,'#b63b34','M181 -209L202 -203L214 -56L181 -46L173 -79L148 -93L153 -113L174 -122Z M-134 -110L34 -164L31 -111Z');
    fill(c,glass,'M-238 -123L-199 -203L-165 -204L-176 -123Z M-162 -117L-148 -205L-72 -206L-71 -120Z M-48 -204L145 -206L148 -129L-48 -124Z',4);
    fill(c,'#0c3e57','M-211 -176L-170 -175L-177 -127L-231 -124Z M-47 -187L144 -187L146 -129L-45 -127Z M-142 -189H-73V-124L-148 -121Z');
    fill(c,'#76cbb8','M-203 -195L-180 -202L-212 -128L-230 -126Z M-145 -197L-101 -202L-151 -157Z M-124 -122L-83 -183L-105 -125Z');
    fill(c,'#ffc760','M-44 -200H139L140 -173L100 -170L74 -158L20 -172L-41 -168Z');
    // Folding awning with a wavy hem, plus a row of little game boxes on the sill.
    for(let i=0;i<6;i++){
      let x=-53+i*37;
      fill(c,i%2?'#f45638':'#fff5d6',`M${x} -210h37l-12 39q-19 15 -37 1Z`,2.1,'#963b30');
    }
    for(let i=0;i<6;i++){
      let h=10+6*(i%3);
      band(c,['#de4736','#ffbf48','#63bdb0'][i%3],-34+i*10,-123-h,8,h);
    }
    line(c,night,4,'M-56 -122L163 -127M-63 -206V-65M-156 -113L-154 -96M-110 -100L-91 -100M190 -183V-150');
    fill(c,'#fff2c1','M-62 -125L161 -132L168 -123L-65 -115Z',2);
    fill(c,'#15384c','M48 -143L63 -143L65 -126H45Z M90 -132Q75 -152 86 -158Q97 -162 98 -133Q104 -169 115 -156L105 -128Z');
    fill(c,'#f9ae63','M84 -137L107 -140L105 -125L87 -125Z');
    fill(c,cream,'M-266 -63L-211 -66L-200 -46L-259 -42Z M187 -65L224 -64L224 -52L182 -46Z M-76 -60L73 -64L72 -45L-77 -45Z',3);
    oval(c,'#ffed9a',-235,-87,9,13);band(c,red,198,-94,9,25);
    line(c,'#bb6e49',2,'M-209 -111L-239 -101M-198 -213L169 -217M-85 -54L72 -59');
    // Small enamel gamepad painted on the door.
    at(c,8,-89,.77,-.12,()=>{
      fill(c,cream,'M-41 -3Q-38 -21 -18 -21H21Q40 -21 41 -1L47 17Q46 35 31 28L17 14H-17L-33 28Q-51 29 -48 14Z',3);
      line(c,night,6,'M-29 -4H-7M-18 -14V7');oval(c,red,16,1,4.5);oval(c,red,28,-7,4.5);
    });
    // Roof rack, valise, antenna and the console cat.
    fill(c,'#f7ba45','M-69 -244L-63 -287L31 -283L32 -242Z',4);
    line(c,night,6,'M-118 -233L-121 -257M82 -234L82 -255M-144 -246H99M-44 -283L-48 -242M12 -283L15 -245 M-31 -287V-294H-7L-4 -285M162 -233L183 -369');
    line(c,'#fcd378',2,'M-60 -280L-50 -281M-39 -280H7');
    fill(c,'#ffc46a','M-162 -233L-166 -261L-158 -278L-148 -265L-124 -264L-114 -278L-110 -254L-117 -233Z',3);
    fill(c,cream,'M-157 -236L-154 -253L-122 -251L-124 -234Z');
    line(c,night,3,'M-150 -255V-250M-130 -255V-250M-144 -244L-140 -241L-135 -245');
    line(c,'#e98736',6,'M-163 -240Q-202 -239 -189 -258Q-181 -265 -180 -251');
    oval(c,cream,183,-369,5.5);
  }
  function mailbox(c){
    fill(c,'#1c333e9c','M-66 23L132 13L270 40L22 40Z');
    fill(c,'#a3623c','M-19 30L-26 -234L36 -240L24 30Z',5);
    fill(c,'#542e36','M-21 -207L28 -209L25 20L6 30L4 -140L-20 -154Z');
    fill(c,'#ffa665','M-22 -157L-18 23L-6 23L-10 -141Z');
    fill(c,'#e95a35','M-165 -196L-156 -329Q-144 -415 -56 -413L102 -388Q165 -384 169 -322L166 -210Z',6);
    fill(c,'#b8332b','M-75 -383L98 -370Q151 -368 165 -328L161 -218L-32 -211Z');
    fill(c,'#ff9251','M-146 -347Q-135 -416 -53 -405L95 -383L-62 -387Z');
    fill(c,'#562037','M-163 -195L-156 -330Q-151 -404 -96 -402Q-40 -407 -33 -338L-27 -199Z',6);
    fill(c,'#231f35','M-152 -208L-146 -317Q-99 -395 -45 -322L-42 -206Z');
    fill(c,'#ee6c3f','M-163 -203L-27 -203L-102 -144L-232 -145Z',5);
    fill(c,'#ffebad','M-135 -225L-216 -161L-112 -158L-44 -221Z',3);
    line(c,'#96563b',3,'M-211 -162L-134 -209L-111 -159');
    fill(c,'#fffcdf','M-140 -210L-209 -152L-108 -148L-50 -205Z',3);
    line(c,'#c79962',2.8,'M-209 -152L-104 -174L-108 -148');
    oval(c,'#ce3a21',-120,-171,13,7);
    line(c,'#592039',7,'M45 -291L44 -446L123 -436L119 -391L48 -400');
    fill(c,'#f89e27','M48 -446L124 -436L118 -394L47 -399Z',3);
    oval(c,'#ffc65c',45,-287,14);
    fill(c,cream,'M79 -273L82 -323L144 -317L144 -271Z',3);
    line(c,'#aa5729',3,'M81 -321L109 -291L144 -315');
    line(c,'#ffd375',3,'M-26 -309L-25 -216L150 -223M-146 -361Q-132 -406 -87 -400');
    line(c,night,11,'M-59 -195L162 -206M111 -209L16 -135');
  }
  function vista({layer,live,rand:r},post=false){
    const air=post?'#e8bd88':'#bdf8ef',lake=post?'#c3b1ac':'#70caba';
    layer(0,c=>{
      band(c,wash(c,0,644,...(post?['#443f77','#c68093','#fbb087','#ffe9af']:['#155783','#2f91b9','#6eced2','#f3f5c0'])),0,0,1600,906);
      oval(c,light(c,1064,365,670,'#fff3b1cd','#f3fac448','#fff8da00'),1064,365,675);
      oval(c,cream,1097,335,post?107:74);
      brush(c,'#fffce499',680,189,308,7,-.31);
      brush(c,'#fffce4bd',748,170,158,2,-.3);
    });
    layer(.075,c=>{
      cloud(c,r,1507,327,1.87,'#fff5db');cloud(c,r,1290,361,.89,'#fffbe1');
      cloud(c,r,873,369,1.06,'#fffce0');cloud(c,r,595,422,.63,'#fff9e8');
      fill(c,post?'#fbca95':'#ceefe5','M589 437Q822 359 902 406L1056 367L970 396Q1067 383 1173 403L1557 306L1610 349V484H575Z');
      live(650,127,530,182,(c,t)=>{
        const v=Math.sin(t*.067)*66;
        brush(c,'#fffadbc9',736+v,291,241,7,-.07);brush(c,'#ffffee85',823+v,274,125,3,-.05);
        for(const [x,y,d] of [[916,219,1],[966,194,.58],[991,239,.78],[1011,202,.32]])
          bird(c,x+v*.75,y+3*Math.cos(t*.78+d*6),d,-.13+.12*Math.sin(t*1.21+8*d),'#275c6e');
      });
    });
    layer(.165,c=>{
      ridge(c,r,[0,338,412,424,634,354,769,420,887,366,1000,318,1050,365,1078,357,1150,412,1292,336,1435,257,1608,385],wash(c,282,517,post?'#a28199':'#6997ac',air),560,4);
      fill(c,'#fff5da98','M947 346L1002 309L1049 362L1005 332L1001 352L993 330Z M1323 326L1436 250L1496 291L1446 277L1451 308L1422 276Z');
      ridge(c,r,[0,390,432,372,679,491,764,450,862,425,949,462,1023,446,1101,475,1268,412,1412,386,1610,339],wash(c,376,547,post?'#825681':'#398397',air),597,10);
      ridge(c,r,[0,352,327,387,583,455,739,489,877,504,1028,489,1169,518,1421,430,1610,401],wash(c,449,594,post?'#9e5c70':'#438889',lake),610,15);
      band(c,wash(c,526,650,air,lake,'#407880'),0,525,1600,280);
      for(let i=0;i<146;i++)brush(c,i%3?'#fffce19b':'#62aaa6ad',r()*1630,526+103*r(),3+65*r(),r()*3);
      oval(c,light(c,1089,425,372,'#fff3a978','#fff2a400'),1089,425,380);
      live(459,534,650,95,(c,t)=>{
        for(let i=0;i<28;i++){
          let x=487+i*19+Math.sin(i*7+t*.82)*15;
          c.globalAlpha=.5+.4*Math.cos(i+t*1.3);
          brush(c,cream,x,537+(i*31)%86,8+21*Math.sin(i),2.8);
        }
      });
    });
    layer(.3,c=>{
      ridge(c,r,[0,328,415,451,535,531,731,564,857,585,752,589,590,640,252,649,0,665],post?'#6c4364':'#17637a',689,9);
      ridge(c,r,[903,593,1004,574,1138,554,1361,510,1510,449,1610,451],post?'#995366':'#2c7673',701,9);
      fill(c,'#ffeda380','M983 583L1157 547L1151 558L1284 534L1148 566Z');
      // Treetops dissolve in the light at the end of the valley.
      for(let i=0;i<83;i++){
        const x=r()*401+1199,y=571-(x-1199)*.25;
        let h=(36+33*r())*(x-1199)/395;
        fill(c,post?'#75456b':'#246365',`M${x} ${y}l${-h*.25} 0l${h*.35} ${-1.4*h}l${h*.36} ${h*1.4}Z`);
      }
      oval(c,light(c,862,476,427,'#f8f4aa55','#efffc600'),862,476,440);
    });
    layer(.49,c=>{
      const y=x=>606+.00014*(x-1170)**2;
      let arr=[];for(let x=0;x<=1640;x+=40)arr.push(x,y(x));
      ridge(c,r,arr,wash(c,595,848,...(post?['#efa864','#a04347','#472846']:['#d4e769','#75ae44','#1d5e54'])),935,9);
      meadow(c,r,436,y,1220,371,post?'#db9460':'#bfda58',.57);
      for(let i=0;i<110;i++){
        let x=500+r()*1170;brush(c,i%2?'#ffef8557':'#3547362d',x,y(x)+93*r(),12+r()*118,2+r()*5,-.044);
      }
      const p=post?['#fc7a41','#ffce64',cream]:['#ff6b32',cream,'#fff260'];
      flowers(c,r,1270,619,334,56,.92,'#649447',p);flowers(c,r,764,642,450,53,.8,'#679642',p);
    });
    layer(.72,c=>{
      if(post){
        at(c,1164,637,.94,0,()=>mailbox(c));
        bough(c,r,1233,639,.67,-1.27,'#395143','#eaa448');
        flowers(c,r,1011,638,352,42,1.24,'#61353e',[cream,'#fb903e']);
        live(814,318,274,204,(c,t)=>{
          at(c,918+18*Math.sin(.56*t),408+8*Math.cos(.69*t),.9,.17+.07*Math.sin(.7*t),()=>{
            fill(c,'#f9ead4','M-78 -36L106 -20L-28 39Z',2);
            fill(c,'#c87f64','M-69 -29L15 8L-28 39Z');line(c,'#aa725a',2,'M-68 -27L2 -8L88 -20');
            oval(c,'#bc4534',3,-8,10);
          });
        });
      }else{
        // String is tied between the aerial and the foreground tree.
        line(c,night,2.6,'M1235 321Q1370 437 1618 138');
        for(let i=1;i<9;i++){
          const t=.092*i,x=1235+270*t+113*t*t,y=321+232*t-415*t*t;
          at(c,x,y,.75+i*.03,-.028*i*i,()=>fill(c,['#f8512e','#fff2bf','#edae32'][i%3],'M-9 0L11 0L2 24Z',1.3));
        }
        at(c,1084,627,.827,0,()=>van(c));
        live(1133,282,135,85,(c,t)=>{
          const q=4*Math.sin(t*1.65);
          fill(c,'#ef4e2f',`M1233 325Q1218 ${326+q} 1164 ${306+q}L1179 ${327+q}L1160 ${342+q}Q1207 350 1232 355Z`,1.6);
          brush(c,'#ffdc77',1183,326+q*.78,42,3,.15);
        });
      }
      flowers(c,r,860,659,674,89,1.1,'#29664e',['#ff6e38',cream,'#fff79b']);
      const base=post?'#352a4c':'#0e4154';
      fill(c,base,'M0 0H131L82 210L255 543L356 720L0 769Z');
      fill(c,'#072b4966','M-5 49Q305 82 497 375L596 539L853 684L0 966Z');
      oval(c,light(c,1202,441,421,'#fffed20e','#fffed200'),1202,441,438);
    });
    layer(1,c=>{
      const high=post?'#392447':'#14364a',lo=post?'#1e1e3b':'#0d253e';
      fill(c,wash(c,560,900,high,lo),'M-6 483Q275 499 677 684Q1104 823 1609 696V930H-6Z');
      fill(c,high,'M-10 -10L192 -10L93 62L183 235L111 202L47 132L129 572L-12 708Z M1608 -8L1603 746L1498 801L1578 337L1540 166L1472 119L1504 187L1416 109L1302 83L1424 53L1378 -8Z');
      for(const [x,y,s,a] of [[0,108,1.27,-.28],[175,49,1,-.34],[368,-5,.82,.13],[1623,125,1.24,2.86],[1586,47,1.32,3.23],[1410,37,.92,2.72],[81,184,.72,.44],[1484,101,.79,2.46],[1522,783,1.4,-1.26],[123,696,1.37,-.88],[84,509,.83,-.48]]){
        bough(c,r,x,y,s,a,high,post?'#80475b':'#1f5961',10);
      }
      meadow(c,r,66,x=>x<700?502+x*.262:727+Math.sin(x*.008)*24,1520,400,high,1.2);
      flowers(c,r,1240,752,378,168,1.95,'#296453',['#ffb32d','#f5683d','#ffda71']);
      flowers(c,r,535,721,392,144,1.11,'#34726a',['#67a98f','#ffe784','#60afb2']);
      for(let i=0;i<32;i++)brush(c,'#3e777686',r()*1580,780+r()*126,1+r()*66,r()*4+2,-.14);
      live(1164,6,406,260,(c,t)=>{
        for(let i=0;i<4;i++)bough(c,()=>.51,1347+i*58,55+i*24,.58+i*.042,2.39+.048*Math.sin(t*.87+i),high,post?'#79364d':'#2f675d',7);
      });
    });
  }
  scenes.arrival=opts=>vista(opts,false);
  scenes.post=opts=>vista(opts,true);
})();

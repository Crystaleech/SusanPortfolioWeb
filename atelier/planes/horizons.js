// Independent cut planes, painted once at the device's backing scale.
(()=>{
  const scenes=window.PocketScenes ||= {};
  function path(c,d,pigment,stroke){
    const p=new Path2D(d);
    if(stroke){c.lineWidth=stroke;c.strokeStyle=pigment;c.stroke(p)}
    else { c.fillStyle=pigment;c.fill(p) }
  }
  function box(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function ramp(brush,colors){
    colors.forEach((v,i)=>brush.addColorStop(i/(colors.length-1),v));return brush;
  }
  function vertical(c,start,end,...colors){return ramp(c.createLinearGradient(0,start,0,end),colors)}
  function circle(c,x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  function glow(c,x,y,r,...colors){circle(c,x,y,r,ramp(c.createRadialGradient(x,y,0,x,y,r),colors))}
  // Chisel the contour at different scales. The interior stays clean.
  function edges(rand,points,strength=1){
    let s='M'+points[0];
    function divide(x,y,X,Y,n,k){
      if(n<=0){s+='L'+X.toFixed(2)+' '+Y.toFixed(2);return}
      const f=.36+.28*rand(), m=x+(X-x)*f+(rand()-.5)*k, q=y+(Y-y)*f+(rand()-.5)*k;
      divide(x,y,m,q,n-1,k*.59);divide(m,q,X,Y,n-1,k*.59)
    }
    for(let j=1;j<points.length;j++){
      const [x,y]=points[j-1],[X,Y]=points[j];
      const l=Math.hypot(x-X,y-Y);
      divide(x,y,X,Y,Math.min(7,Math.ceil(Math.log2(l/3))),strength*Math.sqrt(l));
    }
    return s;
  }
  function stalk(c,rand,x,y,size,color,slope){
    c.save();c.translate(x,y);c.rotate(slope);c.scale(size,size);
    c.lineCap='round';
    path(c,'M0 0Q-3 -68 3 -123',color,2);
    for(let i=0;i<7;i++){
      const u=-(46+i*12), p=i%2?-1:1, X=p*(6+rand()*23),Y=u-17-rand()*15;
      path(c,'M'+(u< -90?2:0)+' '+u+'Q'+(X*.84)+' '+(u-7)+' '+X+' '+Y,color,1.3);
      circle(c,X,Y,2.6+rand()*2.5,color);
      if(rand()<.55) {
        path(c,'M'+(X*.87)+' '+(Y+7)+'l'+(p*10)+' -7',color,1.2);
        circle(c,X*.87+p*10,Y,3+rand(),color);
      }
    }
    c.restore();
  }

  // A few tapering strokes, with the middle split like a pencil turning on its side.
  // This sequence is kept independent of the layout's random stream.
  function pencil(c,seed){
    const noise=()=>{seed=(Math.imul(seed,16807)+17)>>>0;return seed/4294967296};
    function nib(x,y,X,Y,ink,weight=1.6){
      const h=Math.hypot(X-x,Y-y),nx=(y-Y)/h,ny=(X-x)/h;
      const p=(t,d=0)=>[(x+t*(X-x)+d*nx).toFixed(2),(y+t*(Y-y)+d*ny).toFixed(2)];
      const m=(noise()-.5)*Math.min(3,h*.07),q=.4+noise()*.24;
      path(c,'M'+p(0)+' Q'+p(.23,-weight*.4+m)+' '+p(q,-weight*.56+m)+' L'+p(.69,m*.6-weight*.33)+' '+p(1)+' Q'+p(.66,weight*.62+m)+' '+p(.31,weight*.4+m*.55)+' Z',ink);
    }
    function hatch(x,y,n,len,pitch,color,slope=0,w=1.5){
      for(let j=0;j<n;j++){
        const a=x+j*pitch+noise()*2,b=y+slope*(a-x)+3*noise();
        const l=len*(.33+.67*noise())*(.58+.42*Math.sin((j+1)*Math.PI/(n+1)));
        nib(a,b,a+l*.72,b-l,color,(.64+.8*noise())*w);
      }
    }
    return {nib,hatch};
  }
  // A broken window, surrounded by a sea of clouds. The cloud profiles below
  // follow an envelope of lobes, rendered as one contour with a dry edge.
  scenes.vere=({layer,rand,live=()=>{}})=>{
    function cloud(c,x,y,w,h,lit,shadow,base,wind=0){
      const lobes=[[.45,.115,1],[.34,.105,.77],[.54,.092,.86]];
      for(let i=0;i<30;i++){
        const t=rand(),q=Math.sin(t*Math.PI),s=rand()*.13+.032;
        lobes.push([t,s*(.4+.6*q),q*(.2+rand()*.5)+s]);
      }
      let old=0;
      const profile=[],flecks=[];
      for(let i=0;i<=128;i++){
        const t=i/128;
        let z=.1;
        for(const [m,r,H] of lobes){
          const d=(t-m)/r;
          if(Math.abs(d)<1)z=Math.max(z,H-(1-Math.sqrt(1-d*d))*r*2.1)
        }
        old=(old*.57+rand()-.5)*.83;
        const X=x+w*t,Y=y-h*z+old*(3+.011*h);
        if(rand()<.19){
          const k=.8+rand()*Math.sqrt(h)*.35;
          flecks.push([X,Y-k*.5,k],[X+k*1.73,Y-k*1.4,k*.32]);
        }
        profile.push([X,Y])
      }
      const top=edges(rand,profile,.77);
      const shape=new Path2D(top+' V'+(y+h*.4)+' H'+x+'Z');
      function paint(g){
        for(const [X,Y,R] of flecks)circle(g,X,Y,R,lit);
        g.fillStyle=vertical(g,y-h,y+h*.4,lit,lit,shadow,base);
        g.fill(shape);
      }
      if(!wind){paint(c);return}
      const x0=Math.max(0,x-wind-12),x1=Math.min(1600,x+w+wind+12);
      const y0=y-h-30,y1=Math.min(900,y+.4*h+4);
      live(x0,y0,x1-x0,Math.ceil(y1-y0),(g,t)=>{
        g.save();g.translate(wind*Math.sin(t*.108),1.7*Math.sin(.31*t));
        paint(g);g.restore();
      });
    }
    function peak(c,x,y,w,light,dark){
      const points=[[x-w*.65,y+360],[x-w*.4,y+152],[x-w*.29,y+159],[x-w*.08,y+34],[x,y],[x+w*.135,y+29],[x+w*.21,y+104],[x+w*.34,y+125],[x+w*.56,y+368]];
      path(c,edges(rand,points,1.4)+'V1000H'+x+'Z',dark);
      path(c,edges(rand,[[x,y+3],[x-w*.08,y+35],[x-w*.31,y+167],[x-w*.42,y+200],[x-w*.16,y+160],[x-w*.066,y+109],[x-w*.037,y+124]],.68)+'Z',light);
    }
    function meadow(c,x0,x1,level,shades,size,buds){
      c.lineCap='round';
      const n=(x1-x0)*1.04;
      for(let j=0;j<n;j++){
        const x=x0+rand()*(x1-x0),y=level(x), h=(2+rand()**2*14)*(1+.37*Math.cos(x*.043)+.2*Math.cos(x*.167))*size;
        const ox=h*(.18+rand()*.8),t=rand(),color=shades[Math.floor(t*shades.length)];
        path(c,'M'+(x-3)+' '+(y+5)+'q3 '+(-h*.8)+' '+(ox+2)+' '+(-h)+'q-'+(ox*.78)+' '+(h*.7)+' '+(2-ox)+' '+(h+3),color);
        if(rand()<.055){
          const length=(17+rand()*25)*size;
          const tx=x+length*.49,ty=y-length;
          path(c,'M'+x+' '+(y+3)+'q8 '+(-length*.65)+' '+(tx-x)+' '+(-length),color,size*1.1);
          const col=buds[Math.floor(rand()*buds.length)];
          circle(c,tx,ty,(1+rand()*2)*size,col);
          circle(c,tx+3*size,ty-1,(1+rand())*size,col);
        }
      }
    }
    layer(0,c=>{
      box(c,0,0,1600,900,vertical(c,0,680,'#617bd8','#74b6f7','#b9d9f9','#ffccdc'));
      glow(c,261,332,720,'#fffcf9','#fff9deb2','#f8bce044','#edb8e500');
      glow(c,1214,202,480,'#95f4fc9f','#76ddff37','#89ddff00');
      for(let j=0;j<41;j++){
        const x=rand()*1760-160,y=rand()*435;
        c.save();c.translate(x,y);c.rotate(-.285);c.scale(rand()*2.2+.2,.2+rand());
        path(c,'M0 2L64 0 90 -2 108 -1 202 -2 73 2Z','#fff5f833');
        c.restore();
      }
    });
    layer(.09,c=>{
      cloud(c,-239,547,1190,477,'#fffdf3','#ffe9e1','#ffaacf00');
      cloud(c,1123,530,1020,405,'#fff9f1','#ffd5df','#ffaacf00');
      cloud(c,560,534,744,115,'#ffdceb','#ffdef0','#ffdef000',31);
      glow(c,256,278,529,'#fffce199','#fff3d761','#ffe9ee00');
    });
    layer(.17,c=>{
      const shade=vertical(c,282,605,'#ae9dd6','#bbaadd','#fbcfdf');
      peak(c,151,183,445,'#ffe7d6',shade);
      peak(c,485,345,293,'#ffe4cf',shade);
      peak(c,648,421,315,'#fbe2d4',shade);
      peak(c,1420,313,356,'#edd9e1',shade);
      cloud(c,-167,599,914,213,'#fff7ee','#ffe2ea','#ffb8e600');
      cloud(c,452,587,666,105,'#fff1e9','#ffdfd6','#ffb8e600');
      cloud(c,980,613,806,102,'#fff3e8','#ffc8e5','#ffb8e600');
      glow(c,332,501,489,'#ffecdebd','#ffe3df00');
    });

    layer(.27,c=>{
      const peakShade=vertical(c,434,707,'#998acb','#dcb0d8','#f7cee5');
      peak(c,637,490,240,'#ffd2c9',peakShade);
      peak(c,886,533,152,'#ffcfbe',peakShade);
      const trail=[[0,355],[217,349],[255,414],[308,410],[394,471],[498,473],[537,514],[563,514],[590,576],[659,621],[675,688],[721,699],[748,906]];
      path(c,edges(rand,trail,.95)+'H0Z',vertical(c,345,703,'#8a84c1','#b798d0','#e3bddf'));
      path(c,edges(rand,[[212,358],[253,414],[305,410],[392,473],[293,428]],1)+'Z','#ffe4e186');
      cloud(c,-164,789,1139,165,'#fff6ee','#ffdddf','#ffaacf00');
      cloud(c,346,751,870,131,'#ffe5eb','#ffbeeb','#ffaacf00');
    });
    layer(.46,c=>{
      // A thin illuminated strip breaks where the meadow overhangs the void.
      const {nib,hatch}=pencil(c,77),ink='#513567',cream='#fff6cf';
      // A continuous masonry arch carries the treads. Both footings
      // run well into the banks, including at the two ends of camera travel.
      path(c,'M535 576L653 561L902 470L960 464L986 575L930 544Q877 503 755 576Q632 629 575 704L519 700Z',
        vertical(c,466,698,'#78518e','#c180ad','#f6adac'));
      path(c,'M544 580L884 490L954 481L957 548Q887 495 745 580Q622 637 565 704L528 690Z',
        vertical(c,500,674,'#785197','#8866a8','#dda0cc'));
      path(c,'M579 678Q634 610 740 571Q852 501 929 539Q844 508 746 578Q628 628 579 690Z','#fec5bd');
      path(c,'M600 679Q679 598 817 541Q677 602 600 685Z',ink);
      for(const [x,y,w,h] of [[552,577,72,15],[612,561,68,17],[669,544,64,17],[724,527,60,18],[774,509,56,18],[820,491,52,17],[863,474,47,14]]){
        c.save();c.translate(x,y);
        path(c,'M1 -1L'+w+' -2l-2 26L0 25Z','#76589b');
        path(c,'M0 0L12 -6L31 -3L28 26L6 26Z','#f298a7');
        path(c,'M0 0L13 -8H'+(w-5)+'L'+w+' -2L29 2Z','#ffe4b3');
        nib(0,0,31,1,cream,2.2);nib(1,1,3,h+7,'#8f5186',2);
        nib(31,1,w,-2,ink,2.1);nib(29,2,26,h+7,ink,2);
        hatch(32,h+4,4,14,3.3,'#553878bc',-.25,1.4);
        c.restore();
      }
      const cliffTop=[[892,468],[929,458],[1031,458],[1180,460],[1365,442],[1570,444],[1624,437]];
      const cliffSide=[[892,468],[902,478],[899,506],[922,516],[955,519],[940,575],[987,576],[982,639],[1038,652],[1061,791],[1265,946]];
      path(c,edges(rand,cliffTop,1)+'V943L1265 946 '+edges(rand,cliffSide.slice().reverse(),1.2).replace('M','L')+'Z',vertical(c,463,868,'#47396b','#8a71b9','#dca8d9','#f7c9db'));
      path(c,edges(rand,[[887,466],[893,507],[924,518],[946,516],[958,464]],.48)+'Z',vertical(c,461,515,'#fca096','#bf78ae'));
      path(c,edges(rand,[[955,505],[944,575],[982,576],[999,501],[1005,466],[965,469]],.44)+'Z','#fa9e9b');
      path(c,edges(rand,[[1008,466],[982,630],[1015,649],[1016,576],[1027,578],[1046,489]],.58)+'Z',vertical(c,461,650,'#f099a3','#cf8fb7'));
      path(c,edges(rand,[[1095,484],[1088,585],[1055,686],[1117,578],[1151,470]],.65)+'Z','#be88be77');
      path(c,edges(rand,[[1280,479],[1223,697],[1293,623],[1308,624],[1358,444]],.57)+'Z','#a781c64d');
      path(c,edges(rand,cliffTop,1.4)+'L1632 469 1394 472 1333 480 1135 474 1027 490 1001 480 937 475 896 480Z','#fb9c9a');
      meadow(c,902,1600,x=>465-(x-900)*.022,['#ff938e','#fa859b','#ee7b9c','#fd8d88'],.59,['#ffe5ce','#fd456f']);
      path(c,edges(rand,cliffTop,1)+'L1590 445 1269 461 1074 465 963 470 907 470Z','#ffe4ac');
      nib(884,467,999,455,cream,4);
      nib(892,480,1004,482,ink,3);
      nib(943,568,962,474,ink,3);
      nib(986,624,1002,493,'#894e86',3.7);
      nib(1062,483,1130,474,ink,3);
      nib(1435,474,1589,472,'#3b3159',3.6);
      hatch(1026,521,14,34,4,'#442b6790',.07,2);
      hatch(1417,511,24,44,4,'#3a2a6480',-.04,2);
      hatch(1463,520,14,28,4,'#422d6573',-.04,1.5);
      path(c,'M973 459L1011 454L1112 467L1052 472L1013 470Z M1226 455L1271 449L1382 458L1354 468L1260 460Z','#ad6489');
      // A doorway to the sky. Empty panes stay transparent to the distant clouds.
      const shine=ramp(c.createLinearGradient(1025,180,1270,460),['#d584cf','#9457ac','#604680']);
      path(c,'M986 459L999 231L1264 181L1271 454L1251 453L1247 233L1017 269L1008 459Z',shine);
      path(c,'M996 444L1008 244L1020 269L1013 455L1004 458Z','#ffccc2');
      path(c,'M1010 227L1278 178L1284 453L1262 453L1258 223L1028 261L1018 454L999 458Z',vertical(c,195,466,'#ffbac4','#ffdfcc','#ffeacf'));
      path(c,'M1016 233L1272 185L1272 213L1014 259Z','#89599d');
      for(let i=0;i<3;i++){
        const x=1194+26*i,y=207-5*i;
        c.save();c.translate(x,y);c.transform(1,-.174,0,1,0,0);
        box(c,0,0,21,20,i===2?'#f96d8c':'#ffd8cf');
        path(c,['M5 14H15','M5 5H15V15H5Z','M5 5L16 16M16 5L5 16'][i],i===2?'#ffedde':'#844e8a',2.3);c.restore();
      }
      path(c,'M1261 452L1258 222L1239 225L1244 455Z','#69467e');
      path(c,'M1024 261L1260 218L1258 226L1026 266ZM1000 458L1012 225L1016 225L1005 457Z','#fff2db');
      nib(988,458,999,228,ink,4.4);
      nib(997,230,1279,176,ink,4.3);
      nib(1277,179,1285,454,ink,4.8);
      nib(1241,227,1243,454,ink,3.6);
      nib(1027,266,1018,452,'#925d94',3.6);
      nib(1026,265,1243,224,'#935585',2.5);
      nib(1009,234,1000,406,cream,4.9);
      nib(1027,226,1155,202,cream,3.8);
      nib(1257,311,1260,433,cream,3.6);
      nib(1198,188,1269,171,'#895a9d',1.5);
      nib(1284,185,1286,254,'#654087',1.9);
      hatch(1151,255,10,16,4,'#d3659680',-.2,2);
      hatch(985,445,6,27,3,'#9c6593',-.07,2);
      hatch(1244,450,8,26,3,'#513467',-.37,1.9);
      path(c,'M981 458L1015 454L1027 461L997 462ZM1234 454L1288 451L1297 457L1252 458Z',ink+'b3');
      path(c,'M1121 302A29 29 0 1 0 1151 269A25 25 0 1 1 1121 302','#fff6eb');
      glow(c,1086,441,243,'#fff9dea1','#ffedda57','#ffc8ca00');
      for(let i=0;i<23;i++){
        const x=1006-rand()**1.31*155,y=245+rand()*157-(1007-x)*.86,r=(6+i%6)*(1.35-(1006-x)*.006)*(.55+rand());
        c.save();c.translate(x,y);c.rotate(-.15);c.scale(r,r);
        path(c,'M-1 -.9L-.6 -1.16H.92L.45 -.87V.44L-.1 .85H-1Z',i%2?'#ab7abf':'#ffb2cb');
        path(c,'M-.6 -1.16H.92V.5H-.6Z',['#ffc0b6','#ffe5d3','#a391e0','#f5b0ce'][i%4]);
        path(c,'M-.61 -1.12L.92 -1.16L.94 .37L.72 -.92Z','#ffeed7');
        path(c,'M-.91 -.97L-.78 .67L.74 .6L-.87 .9Z','#775e9f');
        c.restore();
      }
    });

    layer(.64,c=>{
      glow(c,685,517,504,'#ffedf781','#ffc8da00');
      cloud(c,536,952,1335,286,'#ffdfda','#efbce1','#d199cd',48);
      const moss=[[0,401],[156,451],[185,498],[266,512],[294,559],[367,555],[548,560],[605,579],[601,588],[579,600],[578,627],[549,643],[552,691],[505,743],[513,851],[456,937]];
      path(c,edges(rand,moss,.86)+'H-10Z',vertical(c,430,855,'#514788','#615693','#a875b8','#e5a7d1'));
      path(c,edges(rand,[[302,559],[373,553],[547,560],[606,579],[569,581],[386,564]],.88)+'Z','#fff2cb');
      path(c,edges(rand,[[602,583],[579,600],[572,628],[549,644],[551,679],[501,739],[526,603],[489,599],[470,585]],.9)+'Z',vertical(c,583,738,'#f6859b','#db7ba4','#ac7bc0'));
      meadow(c,305,573,x=>556+Math.max(0,x-424)*.09,['#763f8a','#ad4388','#d85b98','#ff7e97'],.64,['#fff5b6','#fb6191']);
    });
    layer(1,c=>{
      const field=vertical(c,460,900,'#684785','#412955','#242047');
      path(c,edges(rand,[[0,482],[320,551],[487,590],[568,597],[571,605],[594,650],[611,664],[620,711],[628,722],[643,781],[688,806],[707,860],[749,921]],1.07)+'H0Z',field);
      path(c,edges(rand,[[542,919],[755,855],[957,835],[1156,808],[1282,767],[1420,706],[1500,700],[1600,669]],1.13)+'V923Z',vertical(c,649,905,'#49346f','#2f2752'));
      meadow(c,0,566,x=>490+x*.204,['#4b3459','#56396f','#6f4289','#67457a'],1.04,['#ffafae','#fed6ac','#f6879d']);
      meadow(c,681,1600,x=>Math.min(950-.116*x,819-(x-1156)*.315),['#47325f','#392e5f','#694881'],1.6,['#ffbbcb','#ffb5c4','#e680ad']);
      const {nib,hatch}=pencil(c,125);
      nib(483,591,567,596,'#ffaeaa',3.8);
      nib(569,610,591,647,'#b877ab',4.3);
      hatch(534,669,12,43,4,'#9f7bb14e',.47,1.9);
      hatch(1438,767,19,48,5,'#9c7ec553',-.25,2);
      nib(1295,771,1416,711,'#ec8ead',2);
      for(const [x,y,s] of [[34,515,1.27],[76,513,.8],[186,530,.76],[213,542,.58],[361,577,.55],[1291,771,.81],[1354,754,1.03],[1503,711,1.59],[1571,708,1.12]]){
        const angle=rand()*.7-.21;
        if(x<1290){stalk(c,rand,x,y+9,s,'#3e325e',angle);continue}
        // Keep the buds and their stems together, bending about the root.
        const dots=[];
        for(let j=0;j<7;j++){
          const direction=j%2?-1:1;
          dots.push([j,direction*(8+rand()*22),-58-j*12-rand()*14,3+rand()*2,rand()<.55]);
        }
        const reach=Math.ceil(s*177);
        live(Math.floor(x-105*s),y-reach,Math.ceil(s*210),reach+21,(g,t)=>{
          g.save();g.translate(x,y+9);
          g.rotate(angle+.029*Math.sin(1.53*t+x*.01)+.012*Math.sin(2.68*t+x));
          g.scale(s,s);g.lineCap='round';
          path(g,'M0 1Q-4 -56 2 -128','#36274e',2.2);
          for(const [j,u,v,r,tip] of dots){
            path(g,'M0 '+(-44-j*12)+'Q'+u*.92+' '+(v+21)+' '+u+' '+v,'#36274e',1.45);
            circle(g,u,v,r,'#36274e');
            if(tip)circle(g,u+1,v-1,r*.42,'#db93aa');
          }
          g.restore();
        });
      }
    });
  };
})();

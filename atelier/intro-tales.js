// Wordless transitions. All lenses share the same 1600 × 900 gate as the title.
(() => {
  'use strict';
  const {PI,sin,cos,abs,pow}=Math;
  const clamp=u=>Math.max(0,Math.min(1,u));
  function shot(c,x,y,s=1,r=0){
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
  }
  function lens(c,art,x,y,z){
    c.drawImage(art,800-x*z,450-y*z,1600*z,900*z);
  }
  const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  function plate(w,h,draw){
    const a=document.createElement('canvas');a.width=w;a.height=h;
    const g=a.getContext('2d');draw(g);return a;
  }
  function brush({pick,step,ink,dot}){
    const flecks=Array.from({length:67},()=>[pick(-150,1680),pick(35,850),pick(.6,3.2),pick(0,6.28)]);
    const mottled=plate(288,288,c=>{
      for(let i=0;i<5200;i++) {
        const a=pick(0,288),b=pick(0,288);
        rect(c,a,b,pick(1,2.6),pick(.6,1.4),i%2?'#ffe8b018':'#03223515');
      }
      for(let i=0;i<39;i++){
        const x=pick(0,288),y=pick(0,288);
        ink(c,'M'+x+' '+y+'l'+pick(2,26)+' '+pick(-4,3),'#fff9d417',pick(.34,.86));
      }
    });
    let pattern;
    return {
      ease:(t,a,b)=>step((t-a)/(b-a)),
      // Uneven edges of dried ink. Used on cards, wood and stone.
      shade(c,x,y,w,h,count,color){
        for(let i=0;i<count;i++){
          const u=pick(x,x+w),v=pick(y,y+h);
          ink(c,'M'+u+' '+v+'l'+pick(2,32)+' '+pick(-9,-2)+'l-13 3Z',color);
        }
      },
      air(c,t,tint,amount){
        c.save();c.globalAlpha=amount;
        pattern ||= c.createPattern(mottled,'repeat');
        rect(c,0,0,1600,900,pattern);
        for(const [x,y,r,a] of flecks){
          c.globalAlpha=amount*(.42+.36*sin(a+t*9));
          dot(c,x+65*t+sin(a+t*5)*29,y-50*t+cos(a+t*4)*12,r,tint,r*.63,a+t);
        }
        c.restore();
      }
    };
  }
  function wonder(h){
    const {art,ink,dot,vert,aura,pick}=h,{ease,air,shade}=brush(h);
    const blue='#071e2b',blood='#a42119';
    // A single paper-lit wall. The moon and bare branches are on the other side.
    const wall=plate(2160,960,c=>{
      rect(c,0,0,2160,960,vert(c,0,930,'#162e3e','#537580','#c3d0c2','#6e9096','#17394b'));
      aura(c,1350,402,727,623,'#ffebc4d9');
      dot(c,1350,395,200,'#fff1d462');
      shade(c,0,0,2150,950,1008,'#ecf7de20');
      const reed=(x,y,a,n,r,depth)=>{
        const u=x+n*cos(a),v=y+n*sin(a);
        ink(c,'M'+x+' '+y+'L'+u+' '+v,'#153f4b70',r);
        if(depth){
          reed(u,v,a+pick(-.58,.12),n*.79,r*.73,depth-1);
          reed(u,v,a+pick(.27,1.19),n*.62,r*.49,depth-1);
        }else dot(c,u,v,pick(2,5),'#1934448f');
      };
      reed(1691,913,-2.27,241,19,7);
      reed(130,900,-1.36,262,32,7);
      for(let j=0;j<10;j++){
        const x=24+j*235;
        rect(c,x-17,0,48,960,'#0e2a353c');
        rect(c,x,0,22,960,blue);rect(c,x,0,2.4,960,'#799291');
        for(const y of [32,724]){
          rect(c,x,y,235,15,blue);rect(c,x,y+142,235,12,blue);
          ink(c,'M'+(x+16)+' '+(y+77)+'h84v-59m0 59v65m55 -127v62h83m-83 0v65',blue,10);
        }
      }
      rect(c,0,859,2160,101,blue);
    });
    const knot=plate(164,480,c=>{
      ink(c,'M64 0H92L88 106L105 137L86 171L97 461L71 436L58 474L66 167L42 131L64 102Z',blood);
      ink(c,'M75 25L85 114L63 132L80 158L74 401L65 462L69 166L49 132L72 104Z','#e44729');
      ink(c,'M79 92L112 133L79 178L38 133Z M79 109L98 133L79 158L56 133Z','#662017',5);
      ink(c,'M82 190L96 424L85 395Z M80 2L84 102L77 100Z','#5a131b');
      shade(c,63,194,13,214,50,'#ffcb783c');
    });
    // Unmarked facets tumble without pre-rolling the player's first check.
    function die(c,x,y,r,a,warm){
      shot(c,x,y,r,a);
      const colors=warm?['#6b1a19','#b33622','#f6b46a','#c34725']:['#0b2833','#266268','#b0c7ad','#357675'];
      for(const [i,d] of ['M-83 -1L-9 -104L34 17L-17 36Z','M-9 -104L89 -29L88 13L34 17Z','M-83 -1L-17 36L1 113L-78 59Z','M1 113L-17 36L34 17L88 13Z'].entries()){
        ink(c,d,colors[[3,2,0,1][i]]);ink(c,d,'#f8e3a097',1.8);
      }
      dot(c,-25,-24,12,'#ffd895',14,.14);
      ink(c,'M-76 -1L-12 -98L-64 -8L4 25Z','#f3e6bd8a');
      c.restore();
    }
    return (c,t)=>{
      const push=ease(t,0,.37),low=ease(t,.16,.46),drift=ease(t,.29,.74);
      lens(c,art,800+270*push,450+60*push+93*low,1+2*push+.35*low);
      const x=797-142*drift,y=777-435*low;
      for(let i=0;i<4;i++){
        const q=clamp((t-.152-i*.036)/.32);
        if(!q||q>=1)continue;
        shot(c,x,y);c.scale(1,.24);
        c.beginPath();c.arc(0,0,q*1220,0,PI*2);
        c.lineWidth=6*(1-q);c.strokeStyle='#fbf6d9b3';c.stroke();c.restore();
      }
      // The edge of the black lacquered sedan advances from the right as the camera pans.
      const v=1930-2220*ease(t,.28,.61);
      if(v<1880){
        c.save();c.beginPath();c.rect(v-66,0,2600,900);c.clip();
        c.drawImage(wall,-490*drift,-30);c.restore();
        shot(c,v,0);rect(c,-83,-45,143,1000,blue);
        rect(c,-77,0,9,960,'#698183');rect(c,-52,0,4,960,'#254251');
        ink(c,'M-383 0H63V136L-37 129L-47 105Q-166 97 -383 0',blue);
        ink(c,'M-325 21Q-180 85 33 91L32 94Q-198 91 -325 21','#d4161266');
        c.rotate(.09+.39*sin(t*10));c.drawImage(knot,-243,24);c.restore();
      }
      const beat=ease(t,.53,.94);
      if(beat>0){
        // A pair of muffled knocks. Only the paper and its pools of light respond.
        for(let i=0;i<2;i++){
          const q=clamp((t-.53-i*.113)/.26);
          if(q>0&&q<1)aura(c,841,397,125+477*q,117+385*q,'#ffe9be'+Math.floor(130*sin(PI*q)).toString(16).padStart(2,'0'));
        }
        const g=1220*(1-ease(t,.595,.886));shot(c,0,g);
        ink(c,'M-20 571L1610 496V965H-20Z',vert(c,532,880,'#265062','#051827'));
        ink(c,'M-60 604L1211 527L1542 779L264 981Z','#101923c7');
        ink(c,'M-75 602L1207 524L1522 742L272 947Z',vert(c,538,887,'#fceabb','#ccac7b','#93704a'));
        ink(c,'M192 655L1020 584L1255 699L453 822Z M165 644L1034 580L1273 705L443 827Z','#84582b85',2);
        ink(c,'M-6 689L1221 545','#8b2318',5);
        for(let j=0;j<8;j++)dot(c,116+j*129,675-j*15.15,7,'#371c1a',3.2);
        c.restore();
        for(let i=0;i<2;i++){
          const q=ease(t,.665+i*.049,.966+i*.024),dx=726+163*i;
          shot(c,dx+(1-q)*613,670+12*i);
          c.globalAlpha=q*.83;dot(c,2,3,89*pow(q,.55),'#37262280',14);dot(c,0,0,41*q,'#37262260',7);
          c.restore();
          die(c,dx+630*(1-q),591+6*i-717*(1-q)-abs(sin(q*PI*2))*90,.78+.09*i,(-5+1.77*i)*(1-q)+.34-i*.64,i===1);
        }
      }
      air(c,t,'#fff6cc',ease(t,.17,.5));
    };
  }

  function court(h){
    const {art,ink,dot,vert,aura,pick}=h,{ease,shade,air}=brush(h);
    const night='#231220',gold='#fdd995',ruby='#a71b28';
    const cards=[0,1,2].map(j=>plate(328,472,c=>{
      rect(c,0,0,328,472,vert(c,0,472,'#f9df95','#a85c2e','#d39250'));
      rect(c,4,4,320,464,vert(c,0,472,'#601727','#471326','#230e1c'));
      rect(c,14,15,300,445,j===2?'#981f25':night);
      for(const i of [-1,1]){
        shot(c,164,235,i);
        ink(c,'M-138 -210H-35L0 -183L35 -210H138V-103L124 -62V-182H55L0 -143L-55 -182H-124V-62L-138 -103Z','#c68b4b');
        ink(c,'M-145 -219H145V-13 M0 -203L8 -193L0 -185L-8 -193Z',gold,2);
        c.restore();
      }
      c.translate(164,232);
      dot(c,0,0,105,j===2?night:ruby);
      for(let k=0;k<24;k++){
        c.rotate(PI/12);ink(c,'M-2 -109L0 -124L2 -110Z',gold);
      }
      if(!j){
        ink(c,'M-103 -57L-13 -117L104 -62V69H-102Z','#b56b49');
        ink(c,'M-82 -99L88 -88L80 32L-84 31Z','#ffedbd');
        ink(c,'M-65 -76L35 -69L-66 -70ZM-66 -62L73 -50L-65 -57Z',night);
        ink(c,'M-104 -54L0 9L106 -56V65L-104 68Z','#dbc799');
        ink(c,'M-101 -49L0 5L111 -57L-2 14Z M-98 69L-35 3L-26 5Z M101 66L32 1L25 6Z','#855433');
        rect(c,-107,-1,214,10,ruby);dot(c,0,9,27,'#71141d');dot(c,0,5,25,'#be241e');
        dot(c,0,-1,7,gold);ink(c,'M0 -4L-6 21L7 21Z',gold);
      }else if(j===1){
        ink(c,'M-101 88Q-57 54 -60 -9L-84 12L-64 -36L-74 -24Q-28 -104 29 -56L51 -23Q100 -27 111 7L58 -7L91 15L40 1Q0 22 50 72L28 63L45 92L-32 79L-66 104L-63 76Z',night);
        ink(c,'M39 -24Q89 -32 113 7L67 -12L35 -15M54 -5L103 12L46 1M-37 -46L11 -39L2 -28Z',gold);
        dot(c,-2,-36,4,night);ink(c,'M101 9Q127 45 107 48Q92 43 101 9Z','#ff7243');
      }else{
        ink(c,'M-114 2Q-9 -116 116 -3Q0 119 -114 2','#ffeccb');
        dot(c,0,0,50,ruby);ink(c,'M-1 -42Q-41 -6 1 43Q32 -1 -1 -42',night);
        dot(c,11,-22,8,gold);
        ink(c,'M-62 -53L-92 -101L-34 -65L-36 -115L0 -79L45 -115L37 -64L94 -94L68 -53Q0 -82 -62 -53 M1 65Q28 100 1 106Q-28 99 1 65',gold);
      }
      shade(c,-156,-228,299,455,510,'#d69e5524');
    }));
    const wing=plate(2670,1200,c=>{
      ink(c,'M0 1103Q476 517 544 203L399 150L650 166L570 12L2458 0L2251 257L2680 276L2028 575L2251 625L2099 702L2460 921L1796 970L2055 1207H430L600 832Z',night);
      for(let i=0;i<11;i++){
        shot(c,849,839,1,-.55+i*.083);
        ink(c,'M48 -350Q677 -570 1504 -306Q906 -236 48 -350','#371927');
        ink(c,'M106 -357Q687 -464 1394 -321Q676 -450 106 -357','#682737');
        c.restore();
      }
      shade(c,580,124,1290,933,900,'#cd3e2417');
    });
    return (c,t)=>{
      const push=ease(t,.02,.56),w=ease(t,.26,.68);
      lens(c,art,800+281*push,450-92*push,1+1.57*push);
      const curtain=ease(t,.26,.5);
      rect(c,0,0,1600,900,'rgba(42,9,22,'+(.71*curtain)+')');
      if(t>.47){
        aura(c,800,326,917,603,'#e256265c');
        ink(c,'M-72 570L1646 538L1695 947H-19Z',vert(c,548,935,'#681329','#260d19'));
        ink(c,'M-48 574L1650 537','#ee9958',3);
        for(let i=0;i<3;i++){
          const reveal=ease(t,.394+i*.086,.706+i*.118);
          const d=i-1, x=800+d*386*reveal,y=388+abs(d)*27-54*sin(reveal*PI);
          shot(c,x,y,1+(1-reveal)*.21+.04*sin(t*4+i),d*reveal*.084-.4*(1-reveal));
          c.scale(Math.abs(cos(reveal*PI)),1);
          rect(c,-151,-196,329,465,'#1a0c1a86');
          if(reveal<.5){
            c.drawImage(cards[0],-164,-236);
            rect(c,-120,-133,240,271,night);dot(c,0,0,83,ruby);
            ink(c,'M-59 -41L-25 -8L0 -61L28 -8L61 -41L42 44H-44Z',gold);
          }else c.drawImage(cards[i],-164,-236);
          c.restore();
        }
      }else{
        const u=ease(t,.088,.38);
        shot(c,1600-928*u,1240-969*u,1.6*u,.43-u*.81);
        c.drawImage(cards[0],-164,-236);c.restore();
      }
      c.drawImage(wing,1740-5140*w,-153,3140,1200);
      air(c,t,'#ffcf7d',ease(t,.03,.36));
    };
  }

  function five(h){
    const {art,ink,dot,vert,aura,pick}=h,{ease,shade,air}=brush(h);
    // A high pass cut from the same celadon as the tiles on the cover.
    const stone=plate(380,910,g=>{
      ink(g,'M8 123L194 166L370 118L368 911H13Z',vert(g,124,793,'#173553','#386579','#abcfc6'));
      ink(g,'M194 166L370 118L368 911H174Z',vert(g,147,653,'#2e6070','#94beb7'));
      ink(g,'M10 134L43 166L61 466L51 195L168 202L186 745L195 171Z','#09273e59');
      for(let j=0;j<32;j++){
        const x=pick(13,350);
        ink(g,'M'+x+' 151l'+pick(-12,5)+' '+pick(38,372)+'l'+pick(-7,7)+' -161Z','#d6fded12');
      }
      ink(g,'M8 127L11 51L188 9L370 46L370 126L193 179Z','#133943');
      ink(g,'M11 119L15 54L187 13L366 50L367 121L194 172Z',vert(g,24,160,'#fffce7','#aad2c9'));
      ink(g,'M12 110L47 119L105 115L137 130L188 128L263 113L367 109L365 121L193 171L62 135Z','#93b9b5');
      ink(g,'M17 56L184 15L89 44L24 69L19 108Z M16 118L187 166L365 117L191 174Z','#fffde7');
      shade(g,67,62,207,50,68,'#476c732e');
    });
    const forest=plate(340,280,g=>{
      for(let i=0;i<26;i++){
        const x=pick(52,286),r=pick(34,112)+70*sin(x/340*PI);
        const y=203+i*1.37;
        dot(g,x,y,r*.28,'#14385456',5,-.15);
        shot(g,x,y,r*.008);
        ink(g,'M-2 0L-2 -18L-27 -15L-9 -54L-16 -50L-7 -83L-10 -80L0 -121L10 -84L6 -86L15 -57L10 -58L25 -24L15 -31L22 -13L2 -16V0Z',i<12?'#357978':'#103d43');
        ink(g,'M0 -121L-10 -78L-6 -87L-15 -56L-8 -60L-24 -23L-11 -31Z','#96b48b');g.restore();
      }
    });
    const pass=plate(340,246,g=>{
      ink(g,'M4 183L51 129L81 112L125 35L160 89L200 15L236 74L252 92L290 159L334 191L192 222Z',vert(g,22,205,'#3d6574','#7aaba8','#305969'));
      ink(g,'M4 183L84 108L125 35L116 94L88 127L70 172L96 157L57 189Z M73 193L169 73L199 15L198 85L160 158L168 132L127 202Z','#c3d6c6');
      ink(g,'M208 119L201 16L229 70L223 69L267 163L330 188L285 194Z M140 188L202 129L190 200L252 210L184 214Z','#163e54');
      shade(g,92,97,110,60,65,'#d9e4c842');
    });
    const fog=plate(1940,940,g=>{
      for(let j=0;j<56;j++){
        const x=pick(42,1870),y=pick(468,825);
        aura(g,x,y,pick(185,511),pick(142,275),'#fcffe99f');
      }
      rect(g,0,584,1940,356,vert(g,585,934,'#d2eddb00','#ebf3dc','#fff7d9'));
    });
    return (c,t)=>{
      const push=ease(t,0,.44),sweep=ease(t,.32,.92);
      lens(c,art,800+push*222,450+push*39,1+1.94*push);
      if(t>.285){
        const rise=ease(t,.285,.548);
        c.save();c.globalAlpha=ease(t,.326,.404);
        c.drawImage(art,444+125*sweep,79,862,373,-3,-4,1606,913);
        rect(c,0,0,1600,900,vert(c,0,893,'#faffee0e','#b7ddd28c','#083749'));
        c.restore();
        const center=1073-675*sweep;
        shot(c,center,494+770*(1-rise)+29*sin(sweep*PI),.98+.045*sweep);
        for(let row=-1;row<=1;row++){
          for(let col=-4;col<=5;col++){
            const x=col*354+(row?177:0),y=row*143;
            if(x+center>1920||x+center<-456)continue;
            const shift=480*(1-ease(t,.31+.023*col+.013*row,.51+.048*col+.026*row));
            const path=col===1&&row===0||col===2&&row===0||col===0&&row===-1;
            shot(c,x,y+shift);
            c.drawImage(stone,-190,-89);
            if(col===1&&row===0||col===2&&row===0)c.drawImage(pass,-170,-204);
            else if(col===0&&row===-1)c.drawImage(forest,-170,-234);
            if(path){
              c.globalAlpha=ease(t,.59,.94)*(.86+.11*sin(35*t+col));
              ink(c,'M-178 32L3 84L171 31L173 -40L-2 -76L-175 -37Z','#ffe5a0',4);
            }
            c.restore();
          }
        }
        const bounce=ease(t,.485,.74);
        dot(c,16,21,88,'#09293469',25,.074);
        shot(c,0,-9-248*(1-bounce)-abs(sin(PI*bounce*2))*57,1,(-.7)*(1-bounce));
        ink(c,'M-75 12C-76 -72 63 -88 76 5Q71 38 -22 32Q-70 27 -75 12','#621822');
        ink(c,'M-72 5C-56 -76 61 -77 74 4Q54 34 -11 24Q-69 23 -72 5',vert(c,-52,34,'#fba95d','#e43c22','#9d1e26'));
        ink(c,'M-65 -11Q-49 -57 22 -49Q-33 -43 -65 -11','#ffdd9a');
        c.restore();c.restore();
        c.drawImage(fog,-160*sweep,284);
      }
      const v=991-1634*ease(t,.155,.451);
      c.save();c.globalAlpha=1-ease(t,.406,.54);c.drawImage(fog,-230*push,v,1940,1610);c.restore();
      air(c,t,'#fffadb',ease(t,.2,.44));
    };
  }

  Object.assign(window.PocketIntros||={}, {wonder,court,five});
})();


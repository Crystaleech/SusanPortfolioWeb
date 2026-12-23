/* Follow a prop from the cover into the first action. Positions in the three
   opening paintings are shared with the corresponding PocketScenes plates. */
(()=>{
  const pi=Math.PI, sin=Math.sin, cos=Math.cos;
  const paths=new Map();
  function tools({art,ink,dot,vert,aura,pick,step}){
    const ease=(t,a,b)=>step((t-a)/(b-a));
    const paint=(c,d,col,edge,w=2)=>{
      if(!paths.has(d))paths.set(d,new Path2D(d));
      const p=paths.get(d);
      if(col)ink(c,p,col);if(edge)ink(c,p,edge,w);
    };
    const place=(c,x,y,s=1,r=0)=>{
      c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
      c.lineJoin=c.lineCap='round';
    };
    const plate=(w,h,draw)=>{
      const node=document.createElement('canvas');node.width=w;node.height=h;
      const c=node.getContext('2d');c.lineJoin=c.lineCap='round';draw(c);return node;
    };
    const cover=(c,x,y,s)=>{
      place(c,800,450,s);
      c.translate(-Math.min(1600-800/s,Math.max(800/s,x)),-Math.min(900-450/s,Math.max(450/s,y)));
      c.drawImage(art,0,0,1600,900);
    };
    const flare=(c,x,y,s,color)=>{
      place(c,x,y,s);
      paint(c,'M-1 0Q-.12 -.08 0 -1.53Q.08 -.1 1 0Q.09 .07 0 1.4Q-.09 .06 -1 0',color);
      c.restore();
    };
    const grain=plate(420,420,g=>{
      const m=g.createImageData(420,420),d=m.data;
      for(let i=0;i<d.length;i+=4){
        const w=pick(0,1)>.5;
        d[i]=w?255:21;d[i+1]=w?242:27;d[i+2]=w?216:60;d[i+3]=pick(0,26);
      }
      g.putImageData(m,0,0);
    });
    const finish=(c,v=1)=>{
      c.save();c.globalAlpha*=v;
      c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,1600,900);c.restore();
    };
    return {ease,place,paint,cover,flare,plate,finish,pick,vert,ink,aura,dot};
  }
  function magnets(env){
    const {ease,place,paint,cover,flare,finish,pick,vert,ink,aura,dot}=tools(env);
    const navy='#163456',cream='#fffddf';
    const petals=Array.from({length:38},()=>[pick(0,1),pick(0,6),pick(0,24),pick(0,1)]);
    function magnet(c,x,y,angle,red,press){
      place(c,x,y,1.52,angle);c.scale(red?1:-1,1);c.scale(1+press*.17,1-press*.14);
      const enamel='M17 -16L-1 -16Q-17 -16 -17 0Q-17 17 -1 16L17 16V6H0Q-7 6 -7 0Q-7 -6 0 -6H17Z';
      paint(c,enamel,vert(c,-16,16,red?'#ff945b':'#69deff',red?'#f45c4e':'#3796dc',red?'#d92b49':'#2256b1'),navy,1.8);
      paint(c,'M-13 -6Q-8 -16 4 -13Q-5 -12 -13 -6Z M-5 1Q-4 4 4 4L-4 4Z',cream);
      paint(c,'M8 -16H17V-6H8Z M8 6H17V16H8Z',cream,navy,1.4);
      paint(c,'M-15 1Q-13 12 0 12H16V15H-3Q-15 14 -15 1M-6 -2Q-5 -9 1 -9H16V-7H0Q-4 -7 -6 -2','#11275054');
      paint(c,'M-12 6l-2 2M-11 8l-2 2M-9 9l-2 2',null,navy,.7);
      c.restore();
    }
    return (c,t)=>{
      const intro=ease(t,0,.32),lean=ease(t,.13,.42),flight=ease(t,.44,.81),open=ease(t,.79,1);
      const zoom=1+2.17*intro+.42*ease(t,.29,.43)-.52*flight-.78*open;
      const x=800-69*intro+399*flight-159*open;
      const arc=sin(flight*pi);
      cover(c,x,450+206*intro-100*arc-27*open,zoom);
      const red=542+204*lean-51*ease(t,.44,.60),blue=811+369*flight,squish=sin(pi*ease(t,.37,.5));
      const py=684-Math.abs(sin(lean*4*pi))*14-30*sin(ease(t,.44,.59)*pi);
      const by=691-170*arc+5*flight-12*sin(ease(t,.81,.91)*pi);
      c.save();c.globalAlpha=ease(t,.045,.20);
      dot(c,red+1,710,34,'#123c4775',5);
      if(blue<862||blue>1092)dot(c,blue,719,31*Math.max(.01,1-arc),'#123c4770',5);
      // Shadow disappears over the water and returns only once the bank is beneath it.
      if(blue>862&&blue<1092){
        dot(c,blue,718+7*sin(flight*13),17,'#42878363',2);
      }
      if(arc>0){
        const trace=new Path2D();
        for(let i=0;i<=18;i++){
          const f=Math.max(0,flight-.29+.29*i/18);
          trace.lineTo(798+369*f,688-170*sin(f*pi)+5*f);
        }
        c.save();c.globalAlpha=.85*arc;c.setLineDash([10,6,2,6]);ink(c,trace,cream,1.75);c.restore();
      }
      const heart=ease(t,.23,.35)*(1-ease(t,.42,.51));
      if(heart>0){
        place(c,(red+blue)*.5,618+3*sin(t*29)-11*ease(t,.39,.5),heart);
        paint(c,'M0 10Q-20 -3 -10 -10Q-5 -14 0 -8Q8 -15 12 -8Q16 -2 0 10Z','#ff6675',navy,1.5);
        dot(c,-6,-6,2,cream);c.restore();
      }
      magnet(c,red,py,.02+sin(lean*13)*.10-.22*squish,true,squish);
      magnet(c,blue,by,-.06+sin(flight*2*pi)*.48,false,squish+sin(ease(t,.78,.86)*pi));
      const pop=sin(ease(t,.42,.56)*pi);
      if(pop>.01){
        aura(c,778,690,140*pop,91*pop,'#fffee5c4');
        flare(c,777,683,31*pop,'#fffdd5');
        for(let j=0;j<8;j++)dot(c,779+cos(j*.8)*44,681+sin(j*.8)*41,pop*6,cream,1.25,j*.8);
      }
      c.restore();c.restore();
      for(const [a,b,size,q] of petals){
        const age=ease(t,.33+.21*a,.93+.1*q);
        if(age===0||age===1)continue;
        const dx=752+135*sin(b)+age*811-1191*flight+720*open;
        const dy=544+189*cos(b)-264*age+94*sin(b+age*4);
        const radius=sin(age*pi)*size*(q>.85?1.5:.41);
        dot(c,dx,dy,radius,q>.73?'#fffae3':'#dfed67',radius*.31,b+age*8);
      }
      finish(c,.34*intro);
    };
  }

  function milk(env){
    const {ease,place,paint,cover,flare,finish,pick,vert,ink,aura,dot,plate}=tools(env);
    const dark='#173451',cream='#fffce2';
    const tile=plate(2060,1350,g=>{
      g.fillStyle=vert(g,0,1350,'#358ab0','#8adde1','#a2eae8','#479abb');
      g.fillRect(0,0,2060,1350);
      for(let j=0;j<12;j++)for(let i=0;i<18;i++){
        g.fillStyle=pick(0,1)>.47?'#14669314':'#ffffdc12';g.fillRect(120*i,120*j,119,118);
        ink(g,'M'+(i*120+1)+' '+(j*120+118)+'v-116h118','#cefdf9a6',3);
      }
      for(let i=0;i<124;i++){
        const x=pick(0,2160),y=pick(0,1330),w=pick(4,145);
        ink(g,'M'+x+' '+y+'l'+w+' '+(-.51*w),'#fffdda34',pick(.7,6.2));
      }
      paint(g,'M240 -12H614L-109 1353H-256ZM672 -5H706L-46 1329H-89ZM1583 0H1783L983 1351H787Z','#faffcf47');
      dot(g,1030,675,580,'#fffdfcab');dot(g,1030,675,573,'#1396b7b0');
      dot(g,1030,675,562,'#ffffff14');
      ink(g,'M0 675H2060','#f2ffe89c',3);
      aura(g,1142,415,980,596,'#ffffff4f');
    });
    const droplets=Array.from({length:37},()=>[pick(0,pi*2),pick(18,91),pick(506,1180)]);
    function cow(c,x,y,a){
      place(c,x,y,2.43,a);
      dot(c,3,21,29,'#10446759',11);
      paint(c,'M-17 -14Q-57 -22 -46 -7Q-37 0 -17 -5M19 -13Q57 -22 46 -7Q39 1 19 -5',dark);
      paint(c,'M-13 -17Q-25 -30 -22 -37Q-40 -20 -23 -9M13 -17Q25 -30 22 -37Q40 -20 23 -9','#ffbd52',dark,2.6);
      paint(c,'M-27 1Q-30 -26 -2 -25Q30 -28 27 1L23 16H-22Z',cream,dark,2.7);
      paint(c,'M-2 -24Q28 -27 27 -3Q21 11 8 4Q-3 -1 6 -12Z',dark);
      dot(c,-14,-6,2.6,dark);dot(c,15,-6,2.6,cream);
      paint(c,'M-22 22Q-30 3 -2 4Q31 2 25 20Q22 31 -1 28Q-19 28 -22 22','#ffac8f',dark,2.7);
      for(const j of [-1,1])dot(c,10*j,15,2.1,dark,3.5,-j*.4);
      c.restore();
    }
    function carton(c,x,y,rot,col,stunned){
      place(c,x,y,2.18,rot);
      dot(c,5,22,24,'#1343715c',7);
      paint(c,'M-18 -12L-10 -23H12L19 -13V17L9 22H-18Z',cream,dark);
      paint(c,'M-18 -12L-11 -21H11L19 -13L9 -10Z M-18 7L9 10L19 5V17L9 22H-18Z M-11 -26H11V-21H-11Z',col,dark);
      paint(c,'M10 -10V19M-9 3Q-6 6 -2 3',null,dark);
      paint(c,'M10 -10L19 -13V17L10 21Z','#27354847');
      paint(c,stunned?'M-12 -5l4 5m0 -5l-4 5M0 -5l4 5m0 -5l-4 5':'M-10 -4V0M2 -4V0',null,dark,2.1);
      if(stunned)for(let j=0;j<3;j++){
        const theta=stunned*14+j*2.09;flare(c,25*cos(theta),-25+sin(theta)*10,5.5,'#fff140');
      }
      c.restore();
    }
    return (c,t)=>{
      const start=ease(t,.005,.25),fall=ease(t,.16,.34),splash=ease(t,.318,.503);
      if(splash<1){
        cover(c,800+107*start,450+45*start+58*fall,1+2.7*start+.9*fall);
        const h=fall*fall;dot(c,910-4*fall,500+48*h,2+5*fall,'#287c9c',6+8*fall);
        dot(c,910-4*fall,499+48*h,1.7+4.5*fall,cream,5+7*fall);
        c.restore();
      }
      if(splash>0){
        // Liquid edge moves in uneven lobes, then leaves a thin ceramic rim.
        const splashEdge=new Path2D();
        for(let j=0;j<=240;j++){
          const a=j*pi/120,r=(1015+91*sin(4*a)+91*cos(7*a)+27*sin(15*a)+40*cos(11*a))*splash;
          splashEdge.lineTo(800+cos(a)*r,455+sin(a)*r*.87);
        }
        splashEdge.closePath();ink(c,splashEdge,cream);
        dot(c,800,456,860*splash,cream,797*splash);
        for(const [a,r,d] of droplets){
          const b=(.56*splash+.44*Math.sqrt(splash))*d*1.23;
          dot(c,800+b*cos(a),458+b*.9*sin(a),r*splash,cream,r*.53*splash,a);
        }
      }
      if(t<=.36)return;
      const ring=ease(t,.36,.56),chase=ease(t,.434,.79),hit=ease(t,.741,.823),kick=ease(t,.8,.91);
      c.save();c.beginPath();c.arc(800,450,ring*989,0,2*pi);c.clip();
      place(c,800,450,2.34-1.34*ease(t,.36,.7),.42*(1-ease(t,.36,.75)));
      c.drawImage(tile,-1030,-675);
      const y=110-255*ease(t,.51,.85);
      dot(c,0,y,166,'#fffde342');
      c.save();c.translate(0,y);c.rotate(t*1.9);c.setLineDash([14,11]);c.beginPath();c.arc(0,0,164,0,pi*2);c.strokeStyle=cream;c.lineWidth=5;c.stroke();c.restore();
      for(let j=0;j<3;j++){
        const k=(t*4+j/3)%1;
        c.save();c.globalAlpha=1-k;
        const p=new Path2D();p.ellipse(0,0,430*k+20,430*k+20,0,0,2*pi);ink(c,p,'#fefff77d',4-k*3);
        c.restore();
      }
      cow(c,0,y,.09*sin(t*27));
      for(const side of [-1,1]){
        const right=side>0;
        const k=right?kick:0;
        const xx=side*(582-474*chase+241*k),yy=218-285*chase+163*k;
        c.save();c.translate(xx,yy);c.scale(side,1);
        paint(c,'M12 26Q167 121 388 161Q148 130 12 36M57 87Q153 132 285 153Q128 140 57 87','#fbfcdfb3');
        c.restore();
        carton(c,xx,yy,-side*.35*(1-chase)+k*3.34+.08*sin(33*t),right?'#6e6cc7':'#ff704b',k&&t<.973?k:0);
      }
      if(hit>0&&hit<1)dot(c,-95+hit*207,-72-39*sin(pi*hit),25,cream,16,-.2);
      c.restore();c.restore();finish(c,ring*.87);
    };
  }

  function sushi(env){
    const {ease,place,paint,cover,finish,pick,vert,ink,aura,dot,plate,flare}=tools(env);
    const board=plate(2600,1560,g=>{
      g.fillStyle=vert(g,0,1560,'#983e31','#f3ac64','#ebae72','#ad5636');g.fillRect(0,0,2600,1560);
      for(let i=0;i<1420;i++){
        const x=pick(-288,2600),y=pick(0,1560);
        ink(g,'M'+x+' '+y+'q'+pick(6,240)+' '+pick(-19,17)+' '+pick(45,588)+' '+pick(-9,13),i%5?'#982b1c1e':'#fff3bc40',pick(.6,3.2));
      }
      for(let i=0;i<6;i++)ink(g,'M0 '+(127+i*294)+'l2600 -9','#6e282872',3);
      paint(g,'M96 0L-82 600L-50 980L477 0ZM2255 0L1650 1560H2600V0ZM1708 0L1090 1560H1211L1803 0Z','#4d213c43');
      aura(g,780,570,1073,621,'#ffde8c6f');
    });
    const rice=plate(380,216,g=>{
      g.translate(190,101);dot(g,1,14,164,'#c4845d',76);dot(g,0,6,162,'#fff0c8',78);
      for(let i=0;i<264;i++){
        const a=pick(0,2*pi),b=Math.sqrt(pick(0,1));
        dot(g,159*b*cos(a),79*b*sin(a),12,i%3?'#fffbe3':'#ffe1ad',6,pick(-2,2));
      }
    });
    const fish=plate(552,296,g=>{
      const outline='M32 49Q202 13 454 34Q540 46 521 230Q415 272 53 247Q14 226 32 49Z';
      paint(g,outline,vert(g,23,245,'#ffbf68','#ff6c42','#db422a','#b3322b'),'#792436',6);
      g.save();g.clip(new Path2D(outline));
      for(let j=0;j<7;j++){
        place(g,29+j*85,-4,1,-.06);
        paint(g,'M-25 0Q68 56 15 132Q-22 185 43 301L58 312Q-2 183 38 134Q80 67 2 0','#ffdb9a');
        paint(g,'M-18 0Q76 55 14 126M-1 4Q88 47 61 95',null,'#ffefd3',3.4);
        g.restore();
      }
      paint(g,'M2 226Q322 253 554 177L576 258L0 271Z','#8e183d4d');
      for(let j=0;j<135;j++)dot(g,pick(30,519),pick(40,221),pick(3,19),'#fffcd13b',pick(.9,3),pick(-1,1));
      g.restore();paint(g,'M41 50Q164 33 218 39M281 29L368 33M467 43L484 55',null,'#fffcdd',4);
    });
    return (c,t)=>{
      const pan=ease(t,.01,.29),fall=ease(t,.202,.49),slice=ease(t,.437,.624),serve=ease(t,.578,.926);
      if(fall<1){
        cover(c,800+251*pan,450+129*pan+271*fall,1+1.21*pan);
        c.restore();
      }
      if(fall>0){
        place(c,800,450+1360*(1-fall),1.08-.08*serve,-.048+.11*(1-fall));
        // Camera descends past the lacquered edge and then follows the cut.
        c.translate(-1260+412*(1-serve)-302*serve,-620-208*serve);
        c.drawImage(board,0,0);
        paint(c,'M0 -94H2600V15H0Z','#552139');
        paint(c,'M0 -52L2600 -68V-45L0 -31Z','#ae4c29');
        paint(c,'M0 -87H2600V-77L0 -80Z','#ffcc82');
        for(const [w,h,col,y] of [[368,275,'#54203266',32],[346,264,'#5f1731',0],[335,253,'#d4492c',0],[321,239,'#42182e',0],[308,228,'#20213a',0],[271,193,'#32344a',0]]){
          dot(c,1600,848+y,w,col,h);
        }
        paint(c,'M1280 789Q1365 602 1629 607M1887 962Q1825 1053 1681 1081',null,'#ffc87a',5);
        place(c,1606,863,1.31,-.153);c.drawImage(rice,-190,-108);c.restore();
        place(c,787,582,1.32,.04);
        c.save();c.beginPath();c.rect(-280,-112,559-192*ease(t,.57,.605),290);c.clip();
        dot(c,0,29,274,'#6120333e',121);c.restore();
        c.save();c.beginPath();c.rect(-276,-152,359,304);c.clip();c.drawImage(fish,-276,-148);c.restore();
        c.save();c.translate(6*slice,0);c.beginPath();c.rect(83,-152,193,304);c.clip();
        c.globalAlpha=1-ease(t,.574,.593);c.drawImage(fish,-276,-148);c.restore();c.restore();
        if(slice>0&&slice<1){
          const y=172+1038*slice;
          place(c,891,y,1,.022);
          paint(c,'M-9 -242L4 -242Q30 -34 13 210L-9 286Z',vert(c,-240,280,'#ecf8ff','#a7c2d2','#ffeed9'),'#5e4450',2);
          paint(c,'M-9 -208Q-24 -42 -4 279L0 279L2 -208Z','#faffef');
          flare(c,1,103,63*sin(pi*slice),'#fffbd7');c.restore();
        }
        if(serve>0){
          const h=sin(serve*pi);
          place(c,1010+590*serve,584+249*serve-162*h,1.31+.14*serve+.24*h,-1.73*serve);
          c.save();c.globalAlpha=.23*serve;
          dot(c,-17-28*h,0,86,'#49112b',129);c.restore();
          c.drawImage(fish,359,0,193,296,-96,-148,193,296);
          c.restore();
          const k=sin(ease(t,.872,1)*pi);
          if(k>0)for(let j=0;j<3;j++)flare(c,1443+j*144,709+34*cos(j*3),k*(j===0?29:14),'#fffed9');
        }
        c.restore();
      }
      finish(c,.85*fall);
    };
  }
  Object.assign(window.PocketIntros,{magnets,milk,sushi});
})();

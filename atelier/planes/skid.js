// The white negative space is both spilled milk and a trace of the last lap.
window.PocketScenes.milk=({layer,rand,live})=>{
  const {pick,ink,dot,vert,aura,field,veil,dust,star,step}=Silhouette(rand);
  const dark='#102838',chalk='#fff7d9',milk='#fffdf3';
  function line(c,p,col,w){ink(c,p,col,w)}
  function rounded(c,x,y,w,h,r,col){const p=new Path2D();p.roundRect(x,y,w,h,r);ink(c,p,col)}
  const tau=Math.PI*2,angle=-.59,cs=Math.cos(angle),sn=Math.sin(angle);
  // A loose, asymmetric crossover. Keep the track and the moving pieces registered.
  function track(a,offset=0){
    const u=398*Math.sin(a),v=-181*Math.sin(2*a)*(1-.125*Math.sin(a)),x=521+u*cs-v*sn,y=446+u*sn+v*cs;
    const heading=angle+Math.atan2(-362*Math.cos(a*2)*(1-.125*Math.sin(a))+22.625*Math.sin(2*a)*Math.cos(a),398*Math.cos(a));
    return [x-Math.sin(heading)*offset,y+Math.cos(heading)*offset,heading];
  }
  layer(.03,c=>{
    veil(c,['c74326','ed5723','fa8a2f','ffad42','ffd772','ffde86'],(x,y,f)=>{
      const a=(x-299)/991,b=(y-259)/668;
      return .87-.70*Math.exp(-a*a-b*b)+.11*f;
    });
    // Boundary paint in two corners. No HUD, net, or horizon.
    c.save();c.translate(532,445);c.rotate(angle);
    for(const i of [-1,1]){
      c.save();c.scale(i,i);
      ink(c,'M-428 -119A176 176 0 1 0 -428 119L-426 101A161 161 0 1 1 -426 -101Z','#fffdb634');
      ink(c,'M-725 -389V-259L-724 357Q-721 421 -657 423H474L517 410L-651 410Q-712 408 -712 351V-407Z','#fff2ae33');
      c.restore();
    }
    c.restore();
    dust(c,45,11,987,866,'#fff6d445',724,1.04);
  });
  function trail(g,from,to,width,color,offset=0,swell=0) {
    const path=new Path2D();
    for(let j=0;j<2;j++)for(let i=0;i<=780;i++){
      const f=j?1-i/780:i/780,a=from+(to-from)*f;
      let w=width*(.81+.13*Math.cos(3*a)+.12*Math.cos(5*a)+.09*field(17*a,11+j)+.033*field(139*a,17+j));
      if(swell)w*=Math.pow(Math.sin(f*Math.PI),swell);
      const [x,y]=track(a,offset+(j-.5)*w);
      path.lineTo(x,y);
    }
    path.closePath();ink(g,path,color);
  }
  const fit=c=>{c.translate(517,454);c.scale(.885,.885);c.translate(-517,-454)};
  layer(.35,c=>{
    fit(c);
    // Broken arcs, drawn from inside the milk, not a closed racecourse.
    const spill=(width,color,offset=0)=>{
      trail(c,1.68,4.37,width,color,offset,.48);
      trail(c,4.74,tau+1.04,width*1.24,color,offset,.68);
    };
    c.save();c.translate(1,7);
    spill(87,'#ba2a253c');c.restore();
    spill(89,'#ffeab9');
    spill(76,milk,1);
    for(const [a,b,w,d] of [[-.08,.79,7,-51],[1.72,2.1,4,-41],[1.8,2.95,6,43],[3.33,4.22,8,48],[4.97,5.56,4,47],[5.45,6.33,9,-47],[2.26,3.02,4,-58]]){
      trail(c,a,b,w,milk,d,.67);
    }
    // Holes of dry floor break the flat band into a splash, concentrated on bends.
    for(let i=0;i<243;i++){
      const a=pick(0,tau),f=Math.abs(Math.sin(a)),q=rand(),s=pick(1,10.5)*(.41+.59*f)*(1.11-q*.57);
      if((a>1.13&&a<1.78)||(a>4.22&&a<4.85))continue;
      const [x,y,h]=track(a,(rand()>.5?1:-1)*(32+q*q*65)*(.8+.26*f));
      dot(c,x,y,s,milk,s*pick(.24,.85),h+pick(-.21,.21));
    }
    for(let i=0;i<75;i++){
      const [x,y,h]=track(pick(0,tau),pick(-26,26)),r=pick(1,9);
      dot(c,x,y,r,'#f2ad4e90',r*.29,h);
    }
    // The leading edge breaks into long, tapering streaks along the slide.
    function spray(x,y,a,s){
      c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
      ink(c,'M-131 -3Q-62 -8 -14 -19Q29 -26 15 1Q7 13 -24 6Q-39 0 -131 -3',milk);
      ink(c,'M-74 21Q-55 17 4 25Q19 35 -7 30Z',milk);
      for(let i=0;i<29;i++){
        const r=pick(.8,6.9),k=pick(-.34,.34),q=pick(14,135);
        dot(c,q,Math.sin(k)*q*1.25+pick(-21,21),r,milk,.55*r,k);
      }
      c.restore();
    }
    spray(707,152,-.15,.94);spray(173,535,1.04,1.01);
  });
  // Running legs are painted below the black-and-white mass, with daylight between.
  function runner(c,t,shadow){
    const base=shadow?'#693c1e':dark,light=shadow?base:chalk;
    const wave=Math.sin(t*2.45);
    for(const i of [-1,1]){
      c.save();c.translate(30,i*43);c.rotate(i*.83+.14*wave);
      rounded(c,-13,-16,104,30,14,base);rounded(c,1,-12,65,21,10,light);c.restore();
      c.save();c.translate(-70,i*40);c.rotate(-i*.66-.15*wave);
      rounded(c,-111,-16,121,30,12,base);rounded(c,-87,-11,78,20,10,light);c.restore();
    }
    const tail=new Path2D();tail.moveTo(-122,3);
    tail.bezierCurveTo(-192,20,-175,-48+wave*14,-225,-28+wave*24);
    line(c,tail,base,8);dot(c,-222,-30+wave*24,21,base,9,-.32);
    const body='M-135 48 C-180 -17 -139 -78 -67 -80 C-27 -79 4 -68 61 -70 Q112 -66 124 -14 Q129 45 76 65 C42 75 -16 70 -57 79 Q-114 88 -135 48Z';
    ink(c,body,light);line(c,body,base,6);
    if(!shadow){
      c.save();c.clip(new Path2D(body));
      ink(c,'M-157 -57 Q-137 1 -94 -24 C-58 -37 -72 30 -33 11 C11 -13 -39 -46 4 -80 L-47 -134 H-158Z M21 90 Q-12 62 18 34 C58 6 26 -18 73 -42 L154 29 L121 85Z M-164 -11 Q-152 26 -118 22 C-78 18 -95 87 -70 103 H-155Z',dark);
      dot(c,-37,35,14,dark,9,.37);dot(c,18,-47,15,dark,11,-.42);
      ink(c,'M-143 23 Q-72 82 65 39 L102 110 L-140 119Z','#237b8159');
      c.restore();
    }
    c.save();c.translate(105,-6);c.rotate(-.16+wave*.025);
    for(const j of [1,-1]){
      c.save();c.scale(1,j);
      ink(c,'M-14 -37 Q-57 -90 -78 -61 Q-87 -27 -16 -16Z',base);
      const horn='M-27 -43 Q-15 -98 24 -99 Q-1 -81 8 -36Z';
      ink(c,horn,shadow?base:'#ffe496');line(c,horn,base,6);
      if(!shadow)ink(c,'M-13 -49 L-24 -59 L-12 -69','#ce873a');
      c.restore();
    }
    const skull='M-39 -30 C-28 -76 34 -71 58 -41 L100 -32 L99 31 L45 41 C22 67 -31 54 -39 18Z';
    ink(c,skull,base);
    if(!shadow){
      ink(c,'M-30 -13 Q-50 2 -34 22 Q-4 -8 17 2 L68 22 L77 -12 Q37 -5 20 -15 Q-1 -26 -8 -12Z',chalk);
      dot(c,24,-38,6,light);dot(c,24,29,6,light);
    }
    dot(c,83,-1,34,base,46);dot(c,85,-1,28,shadow?base:'#f48a6a',39);
    dot(c,95,-20,5.4,base,7);dot(c,95,14,5.4,base,7);
    c.restore();
  }
  layer(.35,c=>{
    function skid(g,x,y,angle,s,col,top,hit,t){
      g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
      rounded(g,-33,-28,87,76,15,'#673d2661');
      for(const d of [-1,1]){
        dot(g,19,d*39,14,dark);dot(g,17,d*38,9,chalk);
      }
      rounded(g,-44,-40,86,81,13,dark);
      rounded(g,-39,-35,75,66,9,col);
      ink(g,'M-32 -34H25L6 -25H-34Z',top);
      ink(g,'M-37 26L37 13L36 29L-27 31Z','#00173238');
      if(hit){
        for(const n of [-16,10]){
          line(g,'M11 '+n+'l12 12m0 -12l-12 12',dark,5);
        }
        for(let i=0;i<3;i++){
          const a=i*2.094+.73*t;
          star(g,Math.cos(a)*56,Math.sin(a)*56,11,hit);
        }
      }else{
        rounded(g,1,-25,26,50,11,dark);
        dot(g,17,11,4.5,chalk);dot(g,17,-10,4.5,chalk);
      }
      g.restore();
    }
    // The cow at the crossing knocks the third contender off the race line.
    // One second of stun. Everyone remains in play.
    live(43,65,993,789,(g,t,px,py,paused)=>{
      fit(g);
      const u=Math.sin(t*1.04),v=Math.cos(t*.98),cycle=paused?4.75:(t+5.6)%9;
      const skidPad=(phase,drift,col,top,rot=0,stun=null)=>{
        const [x,y,h]=track(phase,drift);
        skid(g,x,y,h+rot,.99,col,top,stun,t);
      };
      skid(g,786+19*u,147+14*v,2.31+.09*v,1.02,'#9a7cd7','#e4d6ff',false,t);
      skid(g,203-13*v,660+22*u,-.53-.13*u,1.06,'#10b4c1','#85ebda',false,t);
      const daze=cycle<1;
      const back=step(cycle/.42)-step((cycle-1.3)/4.2);
      const approach=step((cycle-5.5)/3.5);
      const position=2.929-.514*back-.35*(1-approach)*step((cycle-1.3)/4.2);
      skidPad(position,-130*back,'#ff5437','#ffcc81',back*2.63,daze?'#fffeec':null);
      g.save();g.translate(521+6*u+6*px,448-9*u-4*py);
      g.rotate(-1.04+.075*v+.19*Math.sin(Math.PI*step(cycle/.84)));g.scale(.68,.68);
      g.save();g.translate(-24,22);g.globalAlpha=.21;runner(g,t,true);g.restore();
      runner(g,t,false);g.restore();
      if(cycle<.45){
        const k=cycle/.45;
        g.save();g.globalAlpha=1-k;
        for(let i=0;i<8;i++)dot(g,597+Math.sin(i)*(29+44*k),449+Math.cos(i)*(27+42*k),4+i*.74,milk,3,1.57-i);
        g.restore();
      }
    });
  });
};


// A match in plan view. Slippery floor, no elimination: the collision changes a route.
window.PocketScenes.milk=({layer,rand,live})=>{
  const {pick,ink,dot,vert,aura,field,veil,dust,star,step}=Silhouette(rand);
  const dark='#102838',chalk='#fff7d9',milk='#fffdf3',ice='#9cc9c3';
  function line(c,p,col,w){ink(c,p,col,w)}
  function rounded(c,x,y,w,h,r,col){const p=new Path2D();p.roundRect(x,y,w,h,r);ink(c,p,col)}
  // A single diagonal rink, cropped far past the edge of the print.
  layer(.03,c=>{
    veil(c,['a54c2f','dd7a31','efa13b','ffc250','ffda74','ffe9a3'],(x,y,f)=>{
      const u=(x-1090)/1033,v=(y-270)/917;
      return .8-.31*u*u-.26*v*v+.086*f;
    });
    c.save();c.translate(764,427);c.rotate(-.29);
    const path=new Path2D();path.roundRect(-835,-537,1930,1085,356);
    line(c,path,'#b55f30',94);line(c,path,'#0b4750',64);line(c,path,'#2e6964',35);
    line(c,path,'#c3e3b3',5);
    const inside=new Path2D();inside.roundRect(-745,-443,1751,898,272);
    line(c,inside,'#fff0adba',6);
    line(c,'M-165 -460V451','#fff3bb7a',6);
    const ring=new Path2D();ring.arc(-165,-3,267,0,Math.PI*2);
    line(c,ring,'#fff4c193',6.4);dot(c,-165,-3,24,'#fff1b55c');
    c.restore();
    // Carried weight. The longest shadow belongs to the rail above the court.
    ink(c,'M-4 83L307 -12H747L-5 207Z','#80372817');
    for(let i=0;i<415;i++){
      const x=pick(0,1530),y=pick(5,930),w=pick(2,59);
      ink(c,'M'+x+' '+y+'l'+w+' '+(-w*.3),'#fffce837',pick(.24,1.7));
    }
    for(let i=0;i<15;i++){
      const x=pick(35,1214),y=pick(22,857);aura(c,x,y,114,34,'#fffabc0f');
    }
  });
  layer(.19,c=>{
    // A missed turn in milk; the inside of the curve becomes the clear title field.
    const spill='M-82 859 C414 932 1024 748 799 357 C716 212 478 151 351 250 Q248 328 352 388 Q254 297 427 260 C558 231 695 336 705 466 C730 733 253 729 45 607 L-82 529Z';
    ink(c,spill,vert(c,202,862,'#fff6c8','#fffbe3',milk));
    ink(c,'M-72 590 C248 776 674 726 698 512 C657 755 180 755 -72 590 M617 248 Q774 317 750 517 Q756 333 617 248','#e9ae38');
    ink(c,'M42 644 C195 728 456 760 613 654 Q385 818 42 644Z','#a1cfca75');
    ink(c,'M165 900 Q992 765 777 344 Q1068 776 165 900 M343 172Q620 80 764 304 Q618 97 343 172','#fff6d7');
    ink(c,'M-74 887C404 993 962 707 833 442Q960 762 231 930Z',chalk);
    ink(c,'M409 601 Q169 570 217 393 Q140 536 205 572 Q273 623 409 601',milk);
    ink(c,'M216 517 Q235 576 316 585 C248 587 220 578 216 517',chalk);
    ink(c,'M823 387 Q915 462 1017 524 Q923 475 837 422Z',milk);
    for(let i=0;i<74;i++){
      const a=pick(-1.52,1.37),r=pick(396,494),x=419+r*Math.cos(a),y=480+r*.82*Math.sin(a);
      const v=pick(.5,5.7);if(x>865&&y<385)continue;
      dot(c,x,y,v,milk,v*pick(1,2.1),a);
    }
    for(let i=0;i<29;i++){
      const x=pick(66,445),v=pick(.8,7);
      dot(c,x,562+Math.sin(x*.006)*68+pick(-12,39),v*1.6,milk,v,.42);
    }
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
    live(93,90,960,733,(g,t)=>{
      const u=Math.sin(t*1.22),v=Math.cos(t*.98);
      // Three rivals overshoot on separate tangents. Only the struck player is stunned.
      skid(g,217+7*u,435+12*v,-1.85+.07*v,1.12,'#19b5c3','#85ebda',false,t);
      skid(g,717+6*v,634+7*u,-.73+v*.08,1.17,'#fc5c36','#ffc57a',false,t);
      // One second of stun, followed by a turn back toward the moving target.
      const beat=(t+6.6)%8,stunned=beat<1;
      const lag=step((beat-1)/1.41)*(1-step((beat-6.4)/1.6));
      skid(g,895-51*lag+3*u,461-3*v+39*lag,.49+lag*2.36+u*.135,.94,
        '#9a7acb','#dccbff',stunned?'#fffde6':null,t);
      g.save();g.translate(494,447-3*u);g.rotate(-.57);
      g.save();g.translate(-9,28);g.globalAlpha=.17;runner(g,t,true);g.restore();
      runner(g,t,false);
      g.restore();
      g.save();g.globalAlpha=.52+.46*v;
      for(let i=0;i<6;i++)dot(g,621+Math.sin(i)*55+9*u,643+Math.cos(i)*48-v*8,3+i*.67,milk,2,-.63);
      g.restore();
    });
  });
  layer(.58,c=>{
    // A short wake, two glints, then a large unprinted area to the right.
    ink(c,'M719 287 Q785 278 824 310 Q770 288 732 296Z M721 300 L782 316 L738 310Z',chalk);
    star(c,340,303,18,chalk);star(c,367,285,7,chalk);star(c,693,529,10,chalk);
    dust(c,13,85,871,728,'#84380e37',178,.92);
  });
};

// A new moderator's night shift. The four switches match the order in the Unity build.
window.PocketScenes.moderator=({layer,rand,live})=>{
  const {pick,ink,dot,vert,aura,field,veil,dust,step}=Silhouette(rand);
  const dark='#051214',caseInk='#102223',paper='#bdd2b8',mint='#aefcda',hot='#fa5b4d';
  function rounded(c,x,y,w,h,r,color,line){
    const p=new Path2D();p.roundRect(x,y,w,h,r);ink(c,p,color,line);
  }
  const put=(g,x,y,s=1)=>{g.save();g.translate(x,y);g.transform(s,-.066*s,.064*s,s,0,0)};
  function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
  layer(0,c=>{
    veil(c,['02080a','081817','102d29','23534a','568579'],(x,y,f)=>{
      const u=(x-447)/590,v=(y-430)/470;return .13+.62*Math.exp(-u*u-v*v)+.11*f;
    });
    // Slanted light from the last desk lamp in the office.
    ink(c,'M-20 231 L425 -16H667L-20 400Z','#a4d3a310');
    ink(c,'M-20 169L310 -15H355L-20 204Z','#a4d3a30b');
    rect(c,0,556,1600,350,vert(c,551,939,'#011112','#0e2824','#041111'));
    aura(c,515,681,691,216,'#78c69c91');
    for(let i=0;i<93;i++){
      const x=pick(0,888),y=pick(578,898);
      rect(c,x,y,pick(1,118),pick(.2,.8),'#90ceba16');
    }
    dust(c,47,56,1021,774,'#c8ecce56',131,1.25);
    aura(c,1178,392,565,650,'#03070be9');
  });
  layer(.16,c=>{
    ink(c,'M747 535 C1062 533 1077 698 805 643S1077 505 997 678 Q958 799 538 785','#030a0be8',12);
    ink(c,'M747 531 C1062 529 1077 694 805 639S1077 501 997 674 Q958 795 538 781','#87ad9782',1.82);
    dot(c,527,604,464,'#031011d3',48,-.035);
    // A queue of outstanding slips recedes off the left edge of the table.
    function bundle(x,y,w,h,count,a){
      c.save();c.translate(x,y);c.transform(.99,a,-.46,.48,0,0);
      for(let i=0;i<count;i++){
        c.save();c.translate(pick(-5,6),-i*4);c.rotate(pick(-.048,.056));
        rect(c,0,0,w,h,dark);rect(c,0,-1,w,h,i===count-1?'#9cb6a4':i%5?'#59766a':'#304b46');
        if(i===count-1){
          dot(c,26,25,11,'#274a45');
          for(let j=0;j<3;j++)rect(c,48,21+j*17,w-(j===2?119:71),7,'#37544d');
        }
        c.restore();
      }
      c.restore();
    }
    bundle(-34,538,263,145,87,.14);bundle(11,575,275,171,41,.03);
    aura(c,149,494,239,190,'#041113a7');
  });
  // The monitor and phosphor animations share a single physical plane.
  layer(.41,c=>{
    put(c,198,144);
    ink(c,'M30 377 L494 378 L619 455 L562 520 L32 508Z','#061514');
    ink(c,'M47 369L514 404 L541 482 L31 467Z','#2f5145');
    ink(c,'M526 15 L723 77 L725 383 L546 470Z',vert(c,45,434,'#24443d','#0a2020','#071312'));
    ink(c,'M9 2 L171 -41 L589 -20 L716 76 L545 16Z',vert(c,-56,32,'#172d2a','#688a72','#375449'));
    for(let i=0;i<17;i++){
      const x=229+i*16;
      ink(c,'M'+x+' -27l44 18l9 1l-44 -18Z','#19352f');
    }
    for(let i=0;i<13;i++){
      const x=602+i*8.3;ink(c,'M'+x+' '+(91+2.4*i)+'v65l4 -1v-61Z','#031918');
    }
    ink(c,'M-10 15Q-9 -12 21 -12L535 -4 Q582 -3 586 32L583 436 Q583 475 544 478L20 484Q-16 482 -15 448Z',vert(c,-13,494,'#789782','#345a50','#142b29','#071416'));
    ink(c,'M-10 81L-10 18 Q-10 -11 21 -11L506 -5','#acb9a07d',3.6);
    rounded(c,5,6,557,456,21,'#142927',2.3);
    rounded(c,18,21,531,375,29,vert(c,26,398,'#111f1b','#030b0e','#78967b'));
    rounded(c,25,27,519,357,25,'#030d11');
    const glass='M53 82 Q56 53 90 50 Q292 34 476 48 Q506 50 514 79 Q527 203 512 331 Q511 352 481 355 Q273 368 82 351 Q53 346 52 319 Q41 193 53 82Z';
    ink(c,glass,vert(c,46,363,'#0b3431','#185148','#0c3332'));
    c.save();c.clip(new Path2D(glass));
    aura(c,276,213,257,174,'#66cda490');
    for(let i=0;i<3;i++)rounded(c,113+i*4,120-i*6,345,190,6,i===2?'#d4e5c7':'#789986');
    // The coral post and paired binding rings are drawn from the prototype.
    rounded(c,117,102,341,190,6,vert(c,104,301,'#fa695c','#d74741'));
    rect(c,117,245,341,46,'#eff3d8');
    for(const x of [149,165,407,423]){
      dot(c,x,119,6,'#802e26');rounded(c,x-3,86,7,36,4,'#acd4c8');
      rect(c,x-2,89,2,29,'#efffec');
    }
    dot(c,163,158,18,'#f6ebcd');
    dot(c,163,154,6,'#bb3733');
    dot(c,163,168,10,'#bb3733',5);
    for(const [j,w] of [160,224,184,121].entries()){
      rect(c,201,143+21*j,w,8,j?'#f8ceb4':'#672f2c');
    }
    // Heart, comment, share.
    ink(c,'M152 278C122 258 146 252 152 263C162 251 178 261 152 278','#e05650');
    rounded(c,176,260,22,13,4,'#194139',2);ink(c,'M180 273v5l7 -5','#194139');
    ink(c,'M209 268L231 257L216 277L216 268Z','#194139');
    for(let i=0;i<3;i++)dot(c,409+i*11,266,2.6,'#34544a');
    ink(c,'M369 214L380 269L391 255L406 276L415 268L400 247L418 244Z',dark,5.5);
    ink(c,'M369 214L380 269L391 255L406 276L415 268L400 247L418 244Z',mint);
    // Paired status lamps. They never act as a score outside the game.
    ink(c,'M80 75L91 71L102 75L101 88L91 96L81 88Z','#ff7762');
    dot(c,91,113,11,mint);dot(c,87,110,1.5,dark);dot(c,95,110,1.5,dark);
    ink(c,'M86 115Q91 121 96 115',dark,1.55);
    ink(c,'M38 14L198 24L79 262L8 316Z M210 20L237 19L158 170Z','#c0ffdf10');
    for(let y=41;y<389;y+=3.2)rect(c,19,y,539,1,'#02141f52');
    c.restore();ink(c,glass,'#71ebc460',1.9);
    rounded(c,43,414,290,24,9,'#091919');
    rect(c,50,418,272,4,'#000c0b');
    for(let i=0;i<8;i++)rect(c,373+i*9,415,4,19,'#061111');
    dot(c,506,422,14,'#000e12');dot(c,506,422,11,'#47665a');
    dot(c,476,423,4.5,'#70f7b8');
    aura(c,476,423,18,18,'#8affbf88');
    c.restore();
    live(218,123,568,406,(g,t)=>{
      put(g,198,144);g.clip(new Path2D(glass));
      const f=(t*.16+.35)%1,y=29+343*f;
      rect(g,40,y,501,1.4,'#adffe653');
      aura(g,284,y,347,24,'#d1fff512');
      // The two measures move in opposite directions as a post is reviewed.
      const shift=step((t%12-2.4)/1.27)-step((t%12-8.4)/1.45);
      for(let i=0;i<2;i++){
        const k=i?1-shift:shift;
        rect(g,61,137+i*13,43,4,'#011516');
        rect(g,61,137+i*13,18+k*24,4,i?mint:'#f27760');
      }
      g.globalAlpha=.46+.225*Math.sin(t*1.14);
      aura(g,310,147,184,147,'#eebf6a22');g.restore();
    });
  });
  layer(.72,c=>{
    // Foreshortened action deck. The original four pictograms are physical keycaps.
    c.save();c.translate(495,734);c.transform(1.03,-.069,.3,.7,0,0);
    rounded(c,-277,-88,554,231,24,'#020c0e');
    rounded(c,-277,-116,554,225,19,vert(c,-112,118,'#5c8071','#26483f','#193832'));
    rounded(c,-265,-100,530,197,14,'#071918');
    for(let i=0;i<4;i++){
      c.save();c.translate(i*129-193,0);
      const color=['#215e4c','#445247','#314c49','#752821'][i];
      rounded(c,-61,-76,122,154,11,vert(c,-66,77,color,'#071819'));
      rounded(c,-56,-89,112,128,10,['#b0e6b4','#efd891','#9ab2a6','#ed6753'][i]);
      rounded(c,-54,-87,108,126,9,'#fcf9d06a',1.7);
      c.translate(0,-27);c.scale(.95,1.08);
      if(i===0||i===2){
        if(i)c.rotate(Math.PI);
        ink(c,'M-35 0H-23V29H-35Z M-18 -1L-6 -11L2 -34Q16 -37 14 -22L11 -11H29 Q38 -10 35 0L28 24Q27 29 19 29H-18Z','#163e35');
      }
      if(i===1)ink(c,'M-33 -3 L0 -36L33 -3H12V30H-11V-3Z','#664024');
      if(i===3){const p=new Path2D();p.arc(0,0,29,0,Math.PI*2);ink(c,p,'#511e23',8);ink(c,'M-21 -22L21 22','#511e23',7.4)}
      c.restore();
    }
    c.restore();
    live(180,603,612,224,(g,t)=>{
      const k=Number(document.getElementById('game-menu').dataset.choice||0);
      g.save();g.translate(495,734);g.transform(1.03,-.069,.3,.7,0,0);
      g.translate(k*129-193,0);
      g.globalAlpha=.66+.13*Math.sin(2*t);
      const glow=['#aeffaf','#fff3a8','#d1eaff','#ff8679'][k];
      aura(g,0,-29,90,106,glow+'6e');
      rounded(g,-56,-89,112,128,10,glow,3);
      g.restore();
    });
    aura(c,475,495,510,211,'#6effd00b');
    // The head of the queue is lit. The rest recedes off the desk.
    c.save();c.translate(-167,695);c.rotate(.27);
    for(let i=0;i<9;i++){
      c.save();c.translate(i*3,-i*4);c.rotate(-.016*i);
      rect(c,0,0,308,183,dark);rect(c,0,-3,308,183,i===8?'#70877a':'#31463c');
      if(i===8){
        dot(c,92,40,16,'#233f38');rect(c,118,29,101,8,'#233f38');
        for(let j=0;j<5;j++)rect(c,78,75+j*11,pick(126,201),5,'#31453b');
      }
      c.restore();
    }
    c.restore();
    aura(c,0,843,460,440,'#01060cdb');
    aura(c,512,947,606,145,'#01060bd2');
  });
};

/* The forest is one hex on the board. A throw of eight brings it into play.
   The two players see very different costs for crossing that single hex. */
window.PocketScenes.five=({layer,rand,live})=>{
  const {pick,ink,dot,vert,veil,aura,bloom,dust,field,step}=Silhouette(rand);
  const pale='#fff3c8',pine='#082e33',red='#ad411e';
  const poly=(c,points,color,w)=>ink(c,'M'+points.map(a=>a.join(' ')).join('L')+'Z',color,w);
  const tile='M1030 93L1337 270L1337 624L1030 801L723 624L723 270Z';
  layer(.02,c=>{
    veil(c,['d8cdb2','f2ecd8','fffcf0'],(x,y,f)=>.64+.12*f-.24*(y/900)**2-.12*Math.sin(x/257));
    for(let i=0;i<1770;i++){
      const x=pick(0,1600),y=pick(0,900);
      ink(c,'M'+x+' '+y+'l'+pick(2,15)+' '+pick(-8,8),'#9a6c3024',pick(.34,.95));
    }
    // Almost blind emboss. Only the ends of the six neighbouring tiles are visible.
    c.save();c.translate(1030,447);
    for(let i=0;i<6;i++){
      ink(c,'M0 -349V-556',vert(c,-556,-331,'#a6814900','#a681497c'),1.25);c.rotate(Math.PI/3);
    }
    c.restore();
  });
  function ridge(c,points,base,top,foot,grain,woods){
    const curve=new Path2D(),val=pick(20,145);
    let seg=1;
    const rows=[];
    for(let x=points[0][0];x<=points.at(-1)[0];x+=1.6){
      if(x>points[seg][0])seg++;
      const [a,b]=points[seg-1],[h,k]=points[seg],t=(x-a)/(h-a);
      let y=b+(k-b)*t+grain*(field(x/31,val)*.61+field(x/11,val)*.35+field(x/3,val)*.18+pick(-.09,.09));
      if(!rows.length)curve.moveTo(x,y);else curve.lineTo(x,y);
      rows.push([x,y]);
    }
    curve.lineTo(points.at(-1)[0],base);curve.lineTo(points[0][0],base);curve.closePath();
    let high=Math.min(...points.map(v=>v[1]));
    ink(c,curve,vert(c,high,base,top,foot));
    c.save();c.clip(curve);
    for(const [x,y] of rows){
      if(rand()<.33)ink(c,'M'+x+' '+y+'l'+pick(-18,3)+' '+pick(6,79),rand()<.5?'#f5ffd516':'#0928240e',pick(.62,3.5));
      if(rand()<.33)bloom(c,x,y+pick(0,70),pick(2,14),'#e5f5c810',9);
    }
    c.restore();
    if(woods)for(const [x,y] of rows)if(rand()>.45){
      const r=pick(2,woods)*(1+.47*field(x/19,val));c.save();c.translate(x,y+4);c.scale(r/16,r/16);
      ink(c,'M-.4 -19L-1 -14L-2 -10L-.8 -11L-3 -6L-2 -6L-3 -3L-4 0L-2 .1L1 1L3 0L1 -4L3 -4L1 -9L2 -9L.8 -14Z',top);c.restore();
    }
  }
  // Twisted trunk with flattened groups of needles. Retain the paper between boughs.
  function tree(c,x,y,s,color){
    c.save();c.translate(x,y);c.scale(s,Math.abs(s));
    ink(c,'M-14 3Q-9 -11 -2 -24L-3 -61L20 -87L28 -110L51 -124L59 -153L75 -160L62 -149L57 -122L36 -105L29 -83L10 -59L12 -19L19 1Z',color);
    ink(c,'M2 -54L-25 -82L-62 -85L-92 -106L-60 -91L-32 -92L-43 -120L-29 -95L-18 -89L6 -72M19 -81L44 -85L61 -100L88 -103L103 -116L91 -98L64 -94L49 -80L20 -75M50 -119L24 -137L-12 -141L24 -141L31 -155L29 -138L55 -129M54 -127L86 -135L124 -128L86 -131L52 -121',color);
    for(const [u,v,r] of [[-71,-109,47],[-29,-121,30],[15,-151,34],[67,-164,49],[103,-139,33],[107,-114,42],[62,-106,29],[-18,-92,19],[-92,-100,33],[126,-135,15]]){
      for(let i=0;i<82;i++){
        const k=pick(-1,1),p=u+k*r,q=v+Math.abs(k)*r*.22+pick(-.18,.19)*r;
        dot(c,p,q,pick(.4,.14*r),color,pick(.8,.091*r),pick(-.7,.7));
        if(rand()<.2)ink(c,'M'+p+' '+q+'l'+pick(-4,6)+' '+pick(-7,-1),color,1);
      }
    }
    c.restore();
  }
  function cube(c,x,y,r,red){
    c.save();c.translate(x,y);c.scale(r/42,r/42);
    const a=red?'#f45c32':'#99ebcf',b=red?'#a52013':'#157974',d=red?'#641a10':'#06484d';
    poly(c,[[-25,2],[8,15],[74,0],[33,-15]],'#09273084');
    poly(c,[[-25,-41],[6,-31],[7,15],[-25,3]],vert(c,-41,15,b,a));
    poly(c,[[6,-31],[27,-47],[27,-2],[7,15]],vert(c,-47,15,b,d));
    poly(c,[[-25,-41],[-4,-56],[27,-47],[6,-31]],a);
    ink(c,'M-24 1L-25 -41L6 -31L27 -47L-4 -56L-25 -41 M6 -31L6 13',pale,1.3);
    ink(c,'M-21 -34L-15 -32L-20 -10Z',pale);
    c.restore();
  }
  function dice(c,x,y,r){
    c.save();c.translate(x,y);c.rotate(-.19);c.scale(r/90,r/90);
    const P=[[0,-94],[86,-47],[84,49],[0,96],[-87,49],[-84,-49],[0,-58],[53,33],[-54,32]];
    const facets=[[0,1,6],[0,6,5],[5,6,8],[6,1,7],[6,7,8],[5,8,4],[1,2,7],[4,8,3],[7,2,3],[8,7,3]];
    const colors=['#adc5b0','#638c84','#22534f','#487c6b','#103e3c','#103330','#16372d','#062329','#142628','#184444'];
    dot(c,47,78,111,'#24220c45',18,.16);
    facets.forEach((ids,i)=>{
      const v=ids.map(k=>P[k]);poly(c,v,colors[i]);poly(c,v,'#f9d88ec4',1.45);
    });
    c.fillStyle='#ffe2a0';c.textAlign='center';c.textBaseline='middle';
    for(const [s,u,v,size,angle] of [['8',0,5,43,0],['20',-45,-25,23,-1.08],['14',45,-27,24,1.06],['2',-1,55,24,Math.PI],['12',-45,53,14,-2.67],['4',49,53,14,2.53]]){
      c.save();c.translate(u,v);c.rotate(angle);c.font='600 '+size+'px Georgia,serif';c.fillText(s,0,0);c.restore();
    }
    c.restore();
  }

  layer(.36,c=>{
    ink(c,'M723 624L1030 801L1337 624V630L1030 808L723 630Z','#b09b66');
    c.save();c.clip(new Path2D(tile));
    veil(c,['85aba3','b9cec0','fdf4d6','fffcec'],(x,y,f)=>.26+.49*step((y-90)/305)+f*.13);
    dot(c,1075,228,41,'#fff7d9');
    ridge(c,[[670,248],[786,316],[832,324],[918,252],[964,281],[991,299],[1022,340],[1088,356],[1160,303],[1210,313],[1272,230],[1360,224]],434,'#82aba1','#f9f5da',21,0);
    ridge(c,[[680,299],[807,376],[888,329],[931,339],[974,397],[1078,391],[1146,350],[1182,351],[1265,270],[1370,217]],490,'#528b83','#f7f8db',15,0);
    aura(c,957,388,246,46,'#fffdeba5');
    ridge(c,[[699,266],[766,319],[795,315],[843,372],[911,384],[949,409],[1001,425],[1046,435]],454,'#176461','#a5c6ad',12,10);
    aura(c,985,455,312,67,'#fffadcfe');
    ridge(c,[[990,459],[1086,421],[1138,412],[1186,371],[1221,376],[1294,323],[1365,299]],517,'#1b6861','#a1be9f',11,19);
    aura(c,1077,518,328,53,'#fffae6e8');
    ridge(c,[[678,337],[763,375],[813,394],[851,442],[941,471],[997,500],[1051,516],[1114,558]],578,'#104448','#70aa91',18,18);
    ridge(c,[[960,603],[1020,569],[1147,517],[1198,458],[1243,438],[1318,418],[1366,390]],619,'#0b4249','#589c80',18,28);
    aura(c,1119,614,213,68,'#fffcd5d9');
    // The green player has the direct approach. A long rust-coloured trail
    // skirts the outside of the forest and rejoins it at the pass.
    ridge(c,[[723,466],[834,516],[921,562],[1009,611],[1078,632],[1173,726],[1338,783]],855,'#134b48',pine,13,29);
    ridge(c,[[928,753],[984,695],[1106,634],[1151,593],[1211,571],[1312,507],[1377,447]],836,pine,'#071e28',19,24);
    tree(c,920,611,.32,'#124542');tree(c,1191,633,.56,pine);
    dust(c,700,250,652,522,'#fffbd546',620,1.25);
    c.restore();
    ink(c,tile,'#72592a55',1.1);
    tree(c,767,558,.94,pine);tree(c,1313,553,-1.16,pine);

    // A path picked out in pale gold is visible against the deep foliage.
    c.lineCap='round';c.setLineDash([3,9]);
    ink(c,'M807 611L1032 483L1271 626','#ffcd72',3.2);
    ink(c,'M762 650L1030 821L1295 660','#ad411ec7',2.8);
    c.setLineDash([]);
    cube(c,804,609,33,false);cube(c,765,654,35,true);
    dot(c,1032,483,5,'#ffdf8f');dot(c,1030,821,3.6,red);
    // A flock drifts across the mist and vanishes at the edge of the cut paper.
    live(765,124,454,157,(g,t)=>{
      g.clip(new Path2D(tile));
      const phase=(t/36+.34)%1;
      g.globalAlpha=.9*step(phase*7)*step((1-phase)*7);
      for(const [x,y,r] of [[927,222,6],[944,212,11],[955,235,9],[978,224,4]]){
        g.save();g.translate(x+343*(phase-.34),y+5*Math.sin(.51*t+r)-28*(phase-.34));g.scale(r,r);
        const tip=-.32+.21*Math.sin(t*2.74+x);
        ink(g,'M-1 '+tip+'Q-.29 -.5 0 -.05Q.38 -.4 1 '+(tip+.16)+'Q.18 -.15 0 .23Q-.31 -.29 -1 '+tip,pine);
        g.restore();
      }
    });
    const leaves=Array.from({length:11},()=>[rand(),pick(0,6.28),pick(1.1,3.9)]);
    live(696,307,704,411,(g,t)=>{
      for(const [f,v,s] of leaves){
        const a=(t*.047+f)%1,x=1285-495*a+38*Math.cos(7*a+v),y=381+225*a+52*Math.sin(6*a+v);
        g.globalAlpha=Math.sin(Math.PI*a);
        dot(g,x,y,s,v<2?'#ed6430':'#ffe3aa',s*.45,Math.sin(v+t*1.48)); 
      }
      g.globalAlpha=1;
    });
  });
  layer(.56,c=>{
    aura(c,1283,721,135,25,'#50412754');
    dice(c,1246,670,66);
  });
};

